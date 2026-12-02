//! JSX reader: lowered `jsx`/`jsxs` calls back into template nodes.
use brust_compiler::analyze::component::debug_template;
use brust_compiler::ir::expr::*;
use brust_compiler::ir::template::*;
use brust_compiler::ir::{DiagClass, Diagnostic};
use brust_compiler::parse::{parse_tsx, run_on_compiler_thread};

fn tpl(src: &str) -> (Node, Vec<Diagnostic>) {
    let s = src.to_string();
    run_on_compiler_thread(move || {
        let p = parse_tsx("T.tsx", s.into_bytes()).unwrap();
        debug_template(&p)
    })
}

#[test]
fn element_attrs_text_and_slot() {
    let (n, d) = tpl(
        "export default function T({ name }: any) { return <a href=\"/docs\" className={`x ${name}`} data-n={3} aria-label=\"d\">Hi, {name}!</a> }",
    );
    assert!(d.is_empty(), "{d:?}");
    let Node::Element {
        tag,
        attrs,
        children,
        host,
        ..
    } = n
    else {
        panic!("{n:?}")
    };
    assert_eq!(tag, "a");
    assert!(host);
    assert!(
        matches!(&attrs[0], Attr::Static { name, value } if name == "href" && value == "/docs")
    );
    assert!(matches!(&attrs[1], Attr::Dynamic { name, .. } if name == "className"));
    assert!(matches!(&attrs[2], Attr::Dynamic { name, .. } if name == "data-n"));
    assert!(
        matches!(&attrs[3], Attr::Static { name, value } if name == "aria-label" && value == "d")
    );
    assert_eq!(children.len(), 3);
    assert!(matches!(&children[0], Node::Text(t) if t == "Hi, "));
    assert!(matches!(&children[1], Node::Slot(_)));
    assert!(matches!(&children[2], Node::Text(t) if t == "!"));
}

#[test]
fn whitespace_rules_and_entities() {
    let (n, _) =
        tpl("export default function T() { return <p>\n    a&nbsp;b{' '}\n    <b>c</b>\n  </p> }");
    let Node::Element { children, .. } = n else {
        panic!()
    };
    assert!(matches!(&children[0], Node::Text(t) if t == "a\u{a0}b"));
    assert!(matches!(&children[1], Node::Text(t) if t == " "));
    assert!(matches!(&children[2], Node::Element { tag, .. } if tag == "b"));
    assert_eq!(children.len(), 3);
}

#[test]
fn multiline_text_collapses_like_react() {
    let (n, _) =
        tpl("export default function T() { return <p>\n  one\n    two   three\n\n  four\n</p> }");
    let Node::Element { children, .. } = n else {
        panic!()
    };
    assert_eq!(children, [Node::Text("one two   three four".into())]);
}

#[test]
fn null_false_undefined_children_are_dropped() {
    let (n, _) = tpl(
        "export default function T({ x }: any) { return <p>{x}{null}{false}{undefined}{true}</p> }",
    );
    let Node::Element { children, .. } = n else {
        panic!()
    };
    assert_eq!(children.len(), 1);
    assert!(matches!(&children[0], Node::Slot(_)));
}

#[test]
fn conditionals_lists_and_keys() {
    let (n, d) = tpl(
        "export default function T({ items, show }: any) { return <ul>{show && <li>s</li>}{show ? <li>a</li> : <li>b</li>}{items.map((it: any, i: number) => <li key={it.id}>{it.name}</li>)}</ul> }",
    );
    assert!(d.is_empty(), "{d:?}");
    let Node::Element { children, .. } = n else {
        panic!()
    };
    // F388: `show && <li/>` prints a falsy `show` in its else branch (React renders a falsy number there).
    assert!(
        matches!(&children[0], Node::If { else_, and: true, .. } if matches!(else_.as_slice(), [Node::Slot(_)]))
    );
    assert!(matches!(&children[1], Node::If { else_, .. } if !else_.is_empty()));
    let Node::For {
        item,
        index,
        key,
        body,
        ..
    } = &children[2]
    else {
        panic!("{:?}", children[2])
    };
    assert_eq!(item, "it");
    assert_eq!(index.as_deref(), Some("i"));
    assert!(
        matches!(key, Expr::Raw(RawExpr { kind: RawKind::Member { name, .. }, .. }) if name == "id")
    );
    assert!(matches!(&body[0], Node::Element { tag, .. } if tag == "li"));
    // The item binding reads as a loop binding inside the body only.
    let Node::Element { children: li, .. } = &body[0] else {
        panic!()
    };
    let Node::Slot(Expr::Raw(RawExpr {
        kind: RawKind::Member { target, .. },
        ..
    })) = &li[0]
    else {
        panic!("{li:?}")
    };
    assert!(matches!(
        &target.kind,
        RawKind::Ident {
            kind: IdentKind::LoopBinding,
            ..
        }
    ));
}

#[test]
fn ternary_with_one_text_arm_keeps_both_arms() {
    let (n, _) = tpl("export default function T({ x }: any) { return <p>{x ? <i/> : 'none'}</p> }");
    let Node::Element { children, .. } = n else {
        panic!()
    };
    assert!(
        matches!(&children[0], Node::If { then, else_, .. } if matches!(&then[0], Node::Element { .. }) && matches!(&else_[0], Node::Text(t) if t == "none"))
    );
}

#[test]
fn missing_key_is_an_error() {
    let (_, d) = tpl(
        "export default function T({ items }: any) { return <ul>{items.map((it: any) => <li>{it}</li>)}</ul> }",
    );
    assert!(
        d.iter()
            .any(|x| x.rule == "list-key" && matches!(x.class, DiagClass::Error))
    );
}

#[test]
fn components_fragments_events_refs_spread() {
    let (n, d) = tpl(
        "import Child from './Child'\nimport { useRef } from 'react'\nexport default function T({ rest }: any) { const r = useRef(null); return <><Child n={1} onPick={() => 0}>x</Child><input ref={r} onChange={(e: any) => 0} {...rest} /></> }",
    );
    let Node::Fragment(kids) = n else {
        panic!("{n:?}")
    };
    assert!(
        matches!(&kids[0], Node::Component { name, source, props, children, .. } if name == "Child" && source.as_deref() == Some("./Child") && props.len() == 2 && children.len() == 1)
    );
    let Node::Element {
        attrs, ref_name, ..
    } = &kids[1]
    else {
        panic!()
    };
    assert_eq!(ref_name.as_deref(), Some("r"));
    assert!(
        attrs
            .iter()
            .any(|a| matches!(a, Attr::Event { event, .. } if event == "change"))
    );
    // A spread of a props path is kept as that read (shadcn S1.2); no fallback.
    assert!(attrs.iter().any(|a| matches!(
        a,
        Attr::Spread(Expr::Raw(RawExpr {
            kind: RawKind::Ident { name, kind: IdentKind::Prop },
            ..
        })) if name == "rest"
    )));
    assert!(!d.iter().any(|x| x.rule == "spread-props"), "{d:?}");
    // Anything else spread (a local object) is still a fallback, kept opaque.
    let (n, d) = tpl(
        "export default function T({ a }: any) { const o = { id: a }; return <input {...o} /> }",
    );
    let Node::Element { attrs, .. } = n else {
        panic!("{n:?}")
    };
    assert!(attrs.iter().any(|a| matches!(
        a,
        Attr::Spread(Expr::Raw(RawExpr {
            kind: RawKind::Opaque { .. },
            ..
        }))
    )));
    assert!(d.iter().any(|x| x.rule == "spread-props"));
}

#[test]
fn explicit_children_prop_is_diagnosed_not_dropped() {
    let (n, d) = tpl("export default function T({ x }: any) { return <div children={x} /> }");
    assert!(d.iter().any(|x| x.rule == "children-prop"), "{d:?}");
    let Node::Element { attrs, .. } = n else {
        panic!()
    };
    assert!(matches!(&attrs[0], Attr::Dynamic { name, .. } if name == "children"));
}

#[test]
fn user_written_x_attributes_are_reserved_and_dropped() {
    let (n, d) = tpl(
        "export default function T({ t }: any) { return <div x-on-click=\"_h1\" x-data=\"victim\" x-text={t} data-x-ok=\"1\" /> }",
    );
    let reserved: Vec<_> = d.iter().filter(|x| x.rule == "reserved-attr").collect();
    assert_eq!(reserved.len(), 3, "{d:?}");
    assert!(
        reserved
            .iter()
            .all(|x| matches!(x.class, DiagClass::Warning))
    );
    let Node::Element { attrs, .. } = n else {
        panic!()
    };
    assert_eq!(attrs.len(), 1, "{attrs:?}");
    assert!(matches!(&attrs[0], Attr::Static { name, .. } if name == "data-x-ok"));
}

#[test]
fn member_tags_are_a_fallback() {
    let (_, d) =
        tpl("import * as M from './m'\nexport default function T() { return <div><M.X/></div> }");
    assert!(
        d.iter()
            .any(|x| x.rule == "member-tag" && matches!(x.class, DiagClass::Fallback))
    );
}

fn inner_html_attr(n: Node) -> Expr {
    let Node::Element {
        attrs, children, ..
    } = n
    else {
        panic!("{n:?}")
    };
    assert!(children.is_empty(), "{children:?}");
    assert_eq!(attrs.len(), 1, "{attrs:?}");
    let Attr::InnerHtml { value } = attrs.into_iter().next().unwrap() else {
        panic!("not an InnerHtml attr")
    };
    value
}

#[test]
fn inner_html_literal_shape_unwraps_to_the_html_value() {
    let (n, d) = tpl(
        "export default function T() { return <div dangerouslySetInnerHTML={{ __html: '<b>x</b>' }} /> }",
    );
    assert!(d.is_empty(), "{d:?}");
    let Expr::Raw(RawExpr { kind, .. }) = inner_html_attr(n) else {
        panic!()
    };
    assert!(matches!(kind, RawKind::Lit(Literal::Str(s)) if s == "<b>x</b>"));
}

#[test]
fn inner_html_identifier_shape_reads_dunder_html_null_safe() {
    let (n, d) =
        tpl("export default function T({ h }: any) { return <div dangerouslySetInnerHTML={h} /> }");
    assert!(d.is_empty(), "{d:?}");
    let Expr::Raw(RawExpr { kind, .. }) = inner_html_attr(n) else {
        panic!()
    };
    let RawKind::Member {
        target,
        name,
        optional,
    } = kind
    else {
        panic!("{kind:?}")
    };
    assert_eq!(name, "__html");
    assert!(optional);
    assert!(matches!(target.kind, RawKind::Ident { ref name, .. } if name == "h"));
}

fn errors(d: &[Diagnostic]) -> Vec<&str> {
    d.iter()
        .filter(|x| matches!(x.class, DiagClass::Error))
        .map(|x| x.rule.as_str())
        .collect()
}

#[test]
fn inner_html_with_children_is_an_error() {
    let (_, d) = tpl(
        "export default function T({ h }: any) { return <div dangerouslySetInnerHTML={h}><b>x</b></div> }",
    );
    assert_eq!(errors(&d), ["innerhtml-children"], "{d:?}");
    let (_, d) = tpl(
        "export default function T({ h, c }: any) { return <div dangerouslySetInnerHTML={h} children={c} /> }",
    );
    assert!(errors(&d).contains(&"innerhtml-children"), "{d:?}");
}

#[test]
fn inner_html_on_a_void_element_is_an_error() {
    let (_, d) =
        tpl("export default function T({ h }: any) { return <img dangerouslySetInnerHTML={h} /> }");
    assert_eq!(errors(&d), ["innerhtml-void"], "{d:?}");
}

#[test]
fn inner_html_literal_without_dunder_html_is_an_error() {
    let (_, d) = tpl(
        "export default function T() { return <div dangerouslySetInnerHTML={{ html: 'x' }} /> }",
    );
    assert_eq!(errors(&d), ["innerhtml-shape"], "{d:?}");
}

#[test]
fn inner_html_on_a_component_passes_through_as_a_prop() {
    let (n, d) = tpl(
        "import { Box } from './box'\nexport default function T({ h }: any) { return <Box dangerouslySetInnerHTML={h} /> }",
    );
    assert!(errors(&d).is_empty(), "{d:?}");
    let Node::Component { props, .. } = n else {
        panic!("{n:?}")
    };
    assert_eq!(props.len(), 1);
    assert_eq!(props[0].0, "dangerouslySetInnerHTML");
}

#[test]
fn imported_fragment_and_boolean_attr() {
    let (n, _) = tpl(
        "import { Fragment } from 'react'\nexport default function T() { return <Fragment><input disabled /></Fragment> }",
    );
    let Node::Fragment(kids) = n else {
        panic!("{n:?}")
    };
    assert!(
        matches!(&kids[0], Node::Element { attrs, .. } if matches!(&attrs[0], Attr::Static { name, value } if name == "disabled" && value.is_empty()))
    );
}

/// F15: a keyed `.map` body is a list body in any position, not only as a
/// direct child.
#[test]
fn keyed_map_body_outside_children_does_not_warn() {
    for src in [
        "export default function T({ xs }: any) { return <ul>{wrap(xs.map((x: any) => <li key={x}>{x}</li>))}</ul> }",
        "export default function T({ xs }: any) { return <C items={xs.map((x: any) => <li key={x}/>)} /> }",
    ] {
        let (_, d) = tpl(src);
        assert!(
            d.iter().all(|d| d.rule != "key-outside-list"),
            "{src}: {d:?}"
        );
    }
    let (_, d) = tpl("export default function T() { return <ul><li key=\"a\"/></ul> }");
    assert!(d.iter().any(|d| d.rule == "key-outside-list"), "{d:?}");
}

/// F16: React's synthetic events that differ from the DOM name.
#[test]
fn react_event_names_map_to_dom_events() {
    let (n, d) = tpl(
        "export default function T({ f }: any) { return <div onDoubleClick={f} onFocus={f} onBlur={f} onMouseEnter={f} onChange={f} /> }",
    );
    assert!(d.is_empty(), "{d:?}");
    let Node::Element { attrs, .. } = n else {
        panic!()
    };
    let events: Vec<_> = attrs
        .iter()
        .filter_map(|a| match a {
            Attr::Event { event, .. } => Some(event.as_str()),
            _ => None,
        })
        .collect();
    assert_eq!(
        events,
        ["dblclick", "focusin", "focusout", "mouseenter", "change"]
    );
    let (_, d) = tpl("export default function T({ f }: any) { return <div onClickCapture={f} /> }");
    assert!(
        d.iter()
            .any(|d| d.rule == "event-capture" && d.class == DiagClass::Fallback)
    );
}

/// F40: `Array.from(src, fn)` is a keyed list like `.map`.
#[test]
fn array_from_with_callback_is_a_keyed_list() {
    let (n, d) = tpl(
        "export default function L(props: { xs: {id: string}[] }) { return <ul>{Array.from(props.xs, (x, i) => <li key={x.id}>{i}</li>)}</ul> }",
    );
    assert!(d.is_empty(), "{d:?}");
    let Node::Element { children, .. } = n else {
        panic!("{n:?}")
    };
    let [Node::For { item, index, .. }] = children.as_slice() else {
        panic!("a For node is expected: {children:?}")
    };
    assert_eq!((item.as_str(), index.as_deref()), ("x", Some("i")));
}

#[test]
fn array_from_length_range_with_callback_is_a_list_over_the_range() {
    let (n, d) = tpl(
        "export default function L({ n }: any) { return <ul>{Array.from({ length: n }, (_, i) => <li key={i}>{i}</li>)}</ul> }",
    );
    assert!(d.is_empty(), "{d:?}");
    let Node::Element { children, .. } = n else {
        panic!("{n:?}")
    };
    let [Node::For { source, .. }] = children.as_slice() else {
        panic!("{children:?}")
    };
    let Expr::Raw(RawExpr {
        kind: RawKind::Call { args, .. },
        ..
    }) = source
    else {
        panic!("{source:?}")
    };
    assert!(matches!(args[0].kind, RawKind::Object(_)));
}

#[test]
fn array_from_without_key_is_the_list_key_error() {
    let (_, d) = tpl(
        "export default function L(props: { xs: {id: string}[] }) { return <ul>{Array.from(props.xs, (x) => <li>{x.id}</li>)}</ul> }",
    );
    assert!(
        d.iter()
            .any(|x| x.class == DiagClass::Error && x.rule == "list-key"),
        "{d:?}"
    );
}

// L6 (G6): a `.map` body that is a conditional element.

fn list_of(n: &Node) -> (&Expr, &Vec<Node>) {
    fn find(n: &Node) -> Option<(&Expr, &Vec<Node>)> {
        match n {
            Node::For { key, body, .. } => Some((key, body)),
            Node::Element { children, .. } | Node::Fragment(children) => {
                children.iter().find_map(find)
            }
            _ => None,
        }
    }
    find(n).unwrap_or_else(|| panic!("no list in {n:?}"))
}

fn key_text(e: &Expr) -> String {
    format!("{e:?}")
}

#[test]
fn a_ternary_body_is_a_for_with_an_if_and_no_stray_diagnostics() {
    let (n, d) = tpl(
        "export default function T({ xs }: any) { return <ul>{xs.map((x: any) => x.href ? <a key={x.id} href={x.href}>l</a> : <h4 key={x.id}>h</h4>)}</ul> }",
    );
    assert!(d.is_empty(), "{d:?}");
    let (key, body) = list_of(&n);
    assert!(
        matches!(body.as_slice(), [Node::If { then, else_, .. }] if then.len() == 1 && else_.len() == 1)
    );
    // The same key in both arms is that key (R6.1), not a conditional.
    assert!(!key_text(key).contains("Cond"), "{key:?}");
}

#[test]
fn different_arm_keys_become_a_conditional_key() {
    let (n, d) = tpl(
        "export default function T({ xs }: any) { return <ul>{xs.map((x: any) => x.href ? <a key={x.id}>l</a> : <h4 key={'h' + x.id}>h</h4>)}</ul> }",
    );
    assert!(d.is_empty(), "{d:?}");
    assert!(key_text(list_of(&n).0).contains("Cond"));
}

#[test]
fn a_keyed_arm_next_to_a_null_arm_has_a_guarded_key() {
    // R6.1: the client evaluates the key for every row, so `it.link.id` must not run for a null link.
    for body in [
        "x.ok && <i key={x.id}>y</i>",
        "x.ok ? <i key={x.id}>y</i> : null",
        "x.ok ? null : <i key={x.id}>y</i>",
        "x.a && (x.b ? <i key={x.id}>y</i> : null)",
    ] {
        let (n, d) = tpl(&format!(
            "export default function T({{ xs }}: any) {{ return <ul>{{xs.map((x: any) => {body})}}</ul> }}"
        ));
        assert!(d.is_empty(), "{body}: {d:?}");
        let (key, b) = list_of(&n);
        let k = key_text(key);
        assert!(k.contains("Cond") && k.contains("Undefined"), "{body}: {k}");
        assert!(matches!(b.as_slice(), [Node::If { .. }]));
    }
}

#[test]
fn an_element_arm_without_a_key_is_a_list_key_error_at_that_arm() {
    let (_, d) = tpl(
        "export default function T({ xs }: any) { return <ul>{xs.map((x: any) => x.href ? <a key={x.id}>l</a> : <h4>h</h4>)}</ul> }",
    );
    let errs: Vec<_> = d.iter().filter(|d| d.rule == "list-key").collect();
    assert_eq!(errs.len(), 1, "{d:?}");
    assert!(d.iter().all(|d| d.rule != "key-outside-list"), "{d:?}");
}

#[test]
fn unsupported_list_shapes_say_why() {
    for (src, why) in [
        (
            // F562: a block of `const` / `if (…) return null` before one `return <jsx>` is a list now; `let` is not
            "xs.map((x: any) => { let y = x.id; return <i key={y}>y</i> })",
            "`let`",
        ),
        // F562: a flat item pattern is a list now; a default in it is not
        ("xs.map(({ id = 1 }: any) => <i key={id}>y</i>)", "default"),
        // F623: `path?.map(…)` is a list now; a longer optional chain is not
        (
            "xs?.ys.map((x: any) => <i key={x.id}>y</i>)",
            "an optional `.map`",
        ),
        (
            "Array.from(new Set(xs), (x: any) => <i key={x}>y</i>)",
            "Array.from",
        ),
    ] {
        let (_, d) = tpl(&format!(
            "export default function T({{ xs }}: any) {{ return <ul>{{{src}}}</ul> }}"
        ));
        let hit: Vec<_> = d.iter().filter(|d| d.rule == "list-shape").collect();
        assert_eq!(hit.len(), 1, "{src}: {d:?}");
        assert_eq!(hit[0].class, DiagClass::Fallback);
        assert!(hit[0].message.contains(why), "{src}: {}", hit[0].message);
    }
    // A `.map` over data (no JSX) is an ordinary expression.
    let (_, d) = tpl(
        "export default function T({ xs }: any) { return <p>{xs.map((x: any) => { const y = x * 2; return y }).join(',')}</p> }",
    );
    assert!(d.iter().all(|d| d.rule != "list-shape"), "{d:?}");
}

/// F308: a `key` that can change on an element outside a list makes React remount it (state and effects reset); brust
/// keeps the instance, so it is a named refusal. A literal key never changes and only warns.
#[test]
fn a_live_key_outside_a_list_is_refused_and_a_literal_one_only_warns() {
    for src in [
        "export default function T({ id }: any) { return <ul><li key={id}/></ul> }",
        "export default function T({ id }: any) { return <ul><li key={`a${id}`}/></ul> }",
        "export default function T({ id }: any) { return <ul><li key={id}>x</li></ul> }",
    ] {
        let (_, d) = tpl(src);
        let hit = d.iter().find(|d| d.rule == "key-outside-list");
        assert!(
            hit.is_some_and(|d| matches!(d.class, DiagClass::Fallback)),
            "{src}: {d:?}"
        );
    }
    for src in [
        "export default function T() { return <ul><li key=\"a\"/></ul> }",
        "export default function T() { return <ul><li key={1}/></ul> }",
    ] {
        let (_, d) = tpl(src);
        let hit = d.iter().find(|d| d.rule == "key-outside-list");
        assert!(
            hit.is_some_and(|d| matches!(d.class, DiagClass::Warning)),
            "{src}: {d:?}"
        );
    }
}

/// F334: a `key` that reaches the element through a spread is React's key like the `key` argument: a changing one is the
/// same named refusal as F308's, a literal one is silent as before.
#[test]
fn a_live_key_through_a_spread_is_refused() {
    for src in [
        "export default function T({ id }: any) { return <ul><li {...{ key: id }}/></ul> }",
        "export default function T({ id }: any) { return <ul><li {...{ key: id, className: 'a' }}>x</li></ul> }",
        "export default function T({ id, on }: any) { return <ul><li {...(on ? { key: id } : { title: 'a' })}>x</li></ul> }",
    ] {
        let (_, d) = tpl(src);
        assert!(
            d.iter()
                .any(|d| d.rule == "key-outside-list" && matches!(d.class, DiagClass::Fallback)),
            "{src}: {d:?}"
        );
    }
    let (_, d) =
        tpl("export default function T() { return <ul><li {...{ key: 'a' }}>x</li></ul> }");
    assert!(d.iter().all(|d| d.rule != "key-outside-list"), "{d:?}");
}

#[test]
fn a_live_key_through_a_spread_on_a_component_is_refused() {
    let (_, d) = tpl(
        "import C from './c'\nexport default function T({ id }: any) { return <ul><C {...{ key: id }}/></ul> }",
    );
    assert!(
        d.iter()
            .any(|d| d.rule == "key-outside-list" && matches!(d.class, DiagClass::Fallback)),
        "{d:?}"
    );
}

/// F335: a props path spread on a component (`<C {...cfg}/>`) may carry a `key` React would use as the element key, so it is
/// refused; whole props and `...rest` never carry one, and on a host element (a known limit) it stays native.
#[test]
fn a_props_path_spread_on_a_component_may_carry_a_key_and_is_refused() {
    let (_, d) = tpl(
        "import C from './c'\nexport default function T({ cfg }: any) { return <ul><C {...cfg}/></ul> }",
    );
    assert!(
        d.iter()
            .any(|d| d.rule == "key-outside-list" && matches!(d.class, DiagClass::Fallback)),
        "{d:?}"
    );
    for src in [
        "import C from './c'\nexport default function T(props: any) { return <ul><C {...props}/></ul> }",
        "import C from './c'\nexport default function T({ a, ...rest }: any) { return <ul><C {...rest}>{a}</C></ul> }",
        "export default function T({ cfg }: any) { return <ul><li {...cfg}>x</li></ul> }",
    ] {
        let (_, d) = tpl(src);
        assert!(
            d.iter().all(|d| d.rule != "key-outside-list"),
            "{src}: {d:?}"
        );
    }
}
