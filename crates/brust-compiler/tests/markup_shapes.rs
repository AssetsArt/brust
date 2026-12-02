//! F623: four child forms the reader refused (a static component went React on an ordinary React edit):
//! S1 a condition whose arm is itself markup (`icon ?? (c ? <a/> : <b/>)`, `a ? a : c ? <x/> : <y/>`, `xs && xs.map(…)`),
//! S2 a body `const content = <jsx>` read as `{content}` (read in place; any other read keeps the const a value),
//! S3 `.map` rows returned early (`if (c) return <A key/>; … return null`), S4 `xs?.map(…)` over a plain path.
use brust_compiler::analyze::component::AnalyzeOptions;
use brust_compiler::ir::Tier;
use brust_compiler::lower::DEFAULT_RUNTIME_IMPORT;
use brust_compiler::parse::run_on_compiler_thread;
use brust_compiler::pipeline::compile_tree;
use std::path::PathBuf;

/// (tier, diagnostic rules, first paint with `props`) of `src` compiled as a page.
fn page(src: &str, props: serde_json::Value) -> (Tier, Vec<String>, String) {
    let s = src.to_string();
    run_on_compiler_thread(move || {
        let tree = compile_tree(
            "crates/brust-compiler/tests/fixtures/F.tsx",
            Some(s.into_bytes()),
            &AnalyzeOptions {
                root: PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../.."),
                ..Default::default()
            },
            DEFAULT_RUNTIME_IMPORT,
        )
        .unwrap();
        let rules = tree[0]
            .ir
            .diagnostics
            .iter()
            .chain(&tree[0].artifacts.diagnostics)
            .map(|d| d.rule.clone())
            .collect();
        let mut env = minijinja::Environment::new();
        brust_jinja::register(&mut env);
        let mut ctx = props;
        ctx["_props"] = serde_json::json!({});
        let html = env
            .render_str(&tree[0].artifacts.jinja, brust_jinja::value_of(ctx))
            .unwrap();
        (tree[0].ir.tier.clone(), rules, html)
    })
}

/// The first paint of a component that must be static.
fn paint(src: &str, props: serde_json::Value) -> String {
    let (tier, rules, html) = page(src, props);
    assert_eq!(tier, Tier::Static, "{rules:?}\n{html}");
    html
}

#[test]
fn a_nullish_arm_that_is_a_condition_is_markup() {
    let src = "export default function F({ list, icon }: any) { return <p>{list.map((s: any) => <a key={s.id}>{icon ?? (s.has ? <img src={s.logo} /> : <b>none</b>)}</a>)}</p> }";
    let list = serde_json::json!([{ "id": "1", "has": true, "logo": "/l.png" }, { "id": "2", "has": false, "logo": "" }]);
    let html = paint(src, serde_json::json!({ "list": list }));
    assert!(
        html.contains("<a><img src=\"/l.png\"></a><a><b>none</b></a>"),
        "{html}"
    );
    let html = paint(src, serde_json::json!({ "list": list, "icon": "I" }));
    assert!(html.contains("<a>I</a><a>I</a>"), "{html}");
}

#[test]
fn a_ternary_arm_that_is_a_ternary_is_markup() {
    let src = "export default function F({ a, c }: any) { return <p>{a ? a : c ? <i>x</i> : <b>y</b>}</p> }";
    assert!(paint(src, serde_json::json!({ "a": "A" })).contains("<p>A</p>"));
    assert!(paint(src, serde_json::json!({ "c": true })).contains("<p><i>x</i></p>"));
    assert!(paint(src, serde_json::json!({})).contains("<p><b>y</b></p>"));
}

#[test]
fn a_list_under_a_condition_is_a_list() {
    for src in [
        "export default function F({ bar }: any) { return <ul>{bar.groups && bar.groups.map((g: any) => <li key={g.key}>{g.key}</li>)}</ul> }",
        "export default function F({ bar }: any) { return <ul>{bar.groups?.map((g: any) => <li key={g.key}>{g.key}</li>)}</ul> }",
        "export default function F({ bar }: any) { return <ul>{bar.on ? bar.groups.map((g: any) => <li key={g.key}>{g.key}</li>) : null}</ul> }",
    ] {
        let html = paint(src, serde_json::json!({ "bar": {} }));
        assert!(html.contains("<ul></ul>"), "{src}\n{html}");
        let html = paint(
            src,
            serde_json::json!({ "bar": { "on": true, "groups": [{ "key": "a" }, { "key": "b" }] } }),
        );
        assert!(
            html.contains("<ul><li>a</li><li>b</li></ul>"),
            "{src}\n{html}"
        );
    }
}

#[test]
fn an_optional_map_past_an_earlier_optional_link_is_refused() {
    let src = "export default function F({ bar }: any) { return <ul>{bar?.groups.map((g: any) => <li key={g.key}>{g.key}</li>)}</ul> }";
    let (tier, rules, _) = page(src, serde_json::json!({ "bar": {} }));
    assert!(matches!(tier, Tier::React { .. }), "{rules:?}");
    assert!(rules.iter().any(|r| r == "list-shape"), "{rules:?}");
}

#[test]
fn rows_returned_early_are_the_arms_of_one_condition() {
    let src =
        "export default function F({ order, lang }: any) { return <p>{order.map((tool: string) => {
        if (tool === 'lang' && lang) return <i key={tool}>{lang}</i>
        if (tool === 'social') { return <b key={tool}>s</b> }
        if (tool === 'skip') return null
        return <u key={tool}>{tool}</u>
    })}</p> }";
    let html = paint(
        src,
        serde_json::json!({ "order": ["social", "lang", "skip", "x"], "lang": "th" }),
    );
    assert!(html.contains("<p><b>s</b><i>th</i><u>x</u></p>"), "{html}");
    let html = paint(src, serde_json::json!({ "order": ["lang"] }));
    assert!(html.contains("<p><u>lang</u></p>"), "{html}");
}

#[test]
fn rows_returned_early_may_end_with_nothing() {
    let src = "export default function F({ order }: any) { return <p>{order.map((tool: string) => {
        const up = tool.toUpperCase()
        if (tool === 'a') return <i key={tool}>{up}</i>
        if (tool === 'b') return <b key={tool}>{up}</b>
        return null
    })}</p> }";
    let html = paint(src, serde_json::json!({ "order": ["b", "z", "a"] }));
    assert!(html.contains("<p><b>B</b><i>A</i></p>"), "{html}");
}

#[test]
fn an_early_return_with_an_else_is_still_refused() {
    let src = "export default function F({ order }: any) { return <p>{order.map((tool: string) => {
        if (tool === 'a') return <i key={tool}>a</i>; else if (tool === 'b') return <b key={tool}>b</b>
        return null
    })}</p> }";
    let (tier, rules, _) = page(src, serde_json::json!({ "order": [] }));
    assert!(matches!(tier, Tier::React { .. }), "{rules:?}");
    assert!(rules.iter().any(|r| r == "list-shape"), "{rules:?}");
}

#[test]
fn a_markup_const_is_read_where_it_is_a_child() {
    let src = "export default function F({ l }: any) {
        const content = <><b>{l.label}</b>{l.n > 1 && <i>many</i>}</>
        if (l.n === 1) return <span>{content}</span>
        return <details><summary>{content}</summary><div>{content}</div></details>
    }";
    let html = paint(src, serde_json::json!({ "l": { "n": 1, "label": "x" } }));
    assert!(html.contains("<span><b>x</b></span>"), "{html}");
    let html = paint(src, serde_json::json!({ "l": { "n": 2, "label": "y" } }));
    assert!(
        html.contains("<details><summary><b>y</b><i>many</i></summary><div><b>y</b><i>many</i></div></details>"),
        "{html}"
    );
}

#[test]
fn a_markup_const_may_be_a_condition_a_list_or_an_arm() {
    let src = "export default function F({ l, xs, icon }: any) {
        const shown = l.flag ? icon : undefined
        const mark = l.n === 1 ? <b>one</b> : null
        const rows = xs.map((x: any) => <li key={x.id}>{x.id}</li>)
        const both = <em>{mark}</em>
        return <main>{shown}{!shown && <s>none</s>}{mark}<ul>{rows}</ul>{l.flag && both}{l.flag ? both : mark}</main>
    }";
    let html = paint(
        src,
        serde_json::json!({ "l": { "n": 1, "flag": true }, "xs": [{ "id": "a" }], "icon": "I" }),
    );
    assert!(
        html.contains(
            "<main>I<b>one</b><ul><li>a</li></ul><em><b>one</b></em><em><b>one</b></em></main>"
        ),
        "{html}"
    );
    let html = paint(
        src,
        serde_json::json!({ "l": { "n": 2, "flag": false }, "xs": [] }),
    );
    assert!(html.contains("<main><s>none</s><ul></ul></main>"), "{html}");
}

#[test]
fn a_markup_const_read_as_a_value_stays_what_it_was() {
    // a prop of a component, a test, an array: React, as before
    for src in [
        "function Box({ icon }: any) { return <i>{icon}</i> }
         export default function F({ l }: any) { const content = <b>{l.label}</b>; return <span><Box icon={content} /></span> }",
        "export default function F({ l }: any) { const content = <b>{l.label}</b>; return <span>{content && <i>x</i>}{content}</span> }",
        "export default function F({ l }: any) { const content = <b>{l.label}</b>; return <span>{[content, content]}</span> }",
    ] {
        let (tier, rules, _) = page(src, serde_json::json!({ "l": { "label": "x" } }));
        assert!(matches!(tier, Tier::React { .. }), "{src}");
        assert!(rules.iter().any(|r| r == "jsx-const-child"), "{src}\n{rules:?}");
    }
    // read only by a handler: the const is a value of the chunk, as before
    let src = "import { useState } from 'react'
        export default function F({ l }: any) {
            const [n, setN] = useState(0)
            const content = <b>{l.label}</b>
            return <button onClick={() => { console.log(content); setN(n + 1) }}>{n}</button>
        }";
    let (tier, rules, _) = page(src, serde_json::json!({ "l": { "label": "x" } }));
    assert_eq!(tier, Tier::Native, "{rules:?}");
}

#[test]
fn a_markup_const_read_under_a_list_that_hides_one_of_its_names_is_refused() {
    let src = "export default function F({ l, xs }: any) {
        const content = <b>{l.label}</b>
        return <ul>{xs.map((l: any) => <li key={l.id}>{content}</li>)}</ul>
    }";
    let (tier, rules, _) = page(src, serde_json::json!({ "l": { "label": "x" }, "xs": [] }));
    assert!(matches!(tier, Tier::React { .. }), "{rules:?}");
    assert!(rules.iter().any(|r| r == "jsx-const-child"), "{rules:?}");
    // a list that hides none of them reads the const in every row
    let src = "export default function F({ l, xs }: any) {
        const content = <b>{l.label}</b>
        return <ul>{xs.map((x: any) => <li key={x.id}>{content}</li>)}</ul>
    }";
    let html = paint(
        src,
        serde_json::json!({ "l": { "label": "x" }, "xs": [{ "id": 1 }, { "id": 2 }] }),
    );
    assert!(
        html.contains("<ul><li><b>x</b></li><li><b>x</b></li></ul>"),
        "{html}"
    );
}

#[test]
fn a_markup_const_in_an_interactive_component_is_native() {
    let src = "import { useState } from 'react'
        export default function F({ l }: any) {
            const [n, setN] = useState(0)
            const content = <b>{l.label}{n}</b>
            return <button onClick={() => setN(n + 1)}>{content}<i>{content}</i></button>
        }";
    let (tier, rules, html) = page(src, serde_json::json!({ "l": { "label": "x" } }));
    assert_eq!(tier, Tier::Native, "{rules:?}");
    assert_eq!(html.matches("<b>").count(), 2, "{html}");
}

/// F624: an object key that is not ASCII is a UTF-16 string in the AST; reading it as bytes was a debug assertion (a
/// crash of a debug build) and a wrong comparison in a release one.
#[test]
fn a_non_ascii_object_key_is_read_as_a_string() {
    let src = "const LABELS = { 'ชื่อ': 'name', plain: 'p' }
        export default function F({ k }: any) { return <p data-a={LABELS.plain}>{k}</p> }";
    let (_, _, html) = page(src, serde_json::json!({ "k": "v" }));
    assert!(html.contains("data-a=\"p\""), "{html}");
}

/// Review F1: a render prop whose body is not used as a template (it needs a handler) stays the arrow as written, which
/// reads the const as a value: the reads its dropped body noted must not count as read in place.
#[test]
fn a_markup_const_read_by_a_render_prop_that_stays_code_is_refused() {
    for body in [
        "<Comp render={() => <i onClick={() => setN(1)}>{content}</i>} />",
        "<Comp>{() => <i onClick={() => setN(1)}>{content}</i>}</Comp>",
    ] {
        let src = format!(
            "import {{ useState }} from 'react'
            function Comp({{ render, children }}: any) {{ return <p>{{render ? render() : children()}}</p> }}
            export default function F({{ title }}: any) {{
                const [n, setN] = useState(0)
                const content = <b>{{title}}{{n}}</b>
                return {body}
            }}"
        );
        let (tier, rules, _) = page(&src, serde_json::json!({ "title": "t" }));
        assert!(
            matches!(tier, Tier::React { .. }),
            "{body}: {tier:?} {rules:?}"
        );
        // JSX in an arrow that stays code is already a refusal of its own; the const must never be the reason it is not.
        assert!(
            rules
                .iter()
                .any(|r| r == "jsx-outside-render" || r == "jsx-const-child"),
            "{body}: {rules:?}"
        );
    }
}

#[test]
fn an_early_row_that_reads_a_const_declared_after_it_is_refused() {
    let src = "export default function F({ order }: any) { return <p>{order.map((tool: string) => {
        if (tool === 'a') return <i key={tool}>{up}</i>
        const up = tool.toUpperCase()
        return <b key={tool}>{up}</b>
    })}</p> }";
    let (tier, rules, _) = page(src, serde_json::json!({ "order": [] }));
    assert!(matches!(tier, Tier::React { .. }), "{rules:?}");
    assert!(rules.iter().any(|r| r == "list-shape"), "{rules:?}");
}
