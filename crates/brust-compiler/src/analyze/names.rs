//! What each identifier in a component refers to, decided from Bun's symbol
//! table and import records, never from the spelling (plan Review Focus 4).
use crate::ir::{IdentKind, PolyTag};
use bun_ast as js_ast;
use js_ast::b::B;
use js_ast::expr::Data as E;
use std::collections::{HashMap, HashSet};

/// A member of an imported binding (shadcn S1.4, R34.35): `<DialogPrimitive.Root>` with
/// `import { Dialog as DialogPrimitive } from "radix-ui"` is `radix-ui` / `Dialog` / `["Root"]`; the same holds
/// for a module-level `const Root = DialogPrimitive.Root` alias. `imported` is `default`, `*` or a name.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct MemberRef {
    pub source: String,
    pub imported: String,
    pub member: Vec<String>,
}

/// Sources a member tag may resolve into: packages. A relative module (its members are components the
/// compiler could compile, a later lane) and React itself (`React.Fragment`) are not.
pub fn is_package_source(source: &str) -> bool {
    !(source.starts_with('.')
        || source.starts_with('/')
        || source == "react"
        || source.starts_with("react/"))
}

/// `BASE.MEMBER` where `BASE` is an import from a package (single level, no optional chain).
pub fn member_of(
    e: &js_ast::Expr,
    import_of: impl Fn(js_ast::Ref) -> Option<(String, String)>,
) -> Option<MemberRef> {
    use js_ast::expr::Data as E;
    let E::EDot(d) = &e.data else { return None };
    if d.optional_chain.is_some() {
        return None;
    }
    let r = match &d.target.data {
        E::EIdentifier(id) => id.ref_,
        E::EImportIdentifier(id) => id.ref_,
        _ => return None,
    };
    let (source, imported) = import_of(r)?;
    is_package_source(&source).then(|| MemberRef {
        source,
        imported,
        member: vec![String::from_utf8_lossy(d.name.slice()).into_owned()],
    })
}

/// What the printer prints a renamed symbol as, by symbol index (custom hooks, G3).
pub type Aliases = HashMap<u32, String>;

/// A symbol renamed while a custom hook is inlined (G3): what it prints as, and what it
/// reads as when that is not its own classification (an argument bound to the caller's
/// value reads as the caller's identifier).
#[derive(Clone, Debug)]
pub struct Alias {
    pub print: String,
    pub kind: Option<(String, IdentKind)>,
}

/// Symbol-indexed facts about one component. Keys are `Ref::inner_index` of the
/// symbol after following links.
pub struct NameTable<'a> {
    symbols: &'a [js_ast::Symbol],
    /// Local import binding → (module path, imported name; `default` or `*` for
    /// default and namespace imports).
    imports: HashMap<u32, (String, String)>,
    /// Local binding → the prop it reads (`heading` → `title`).
    props: HashMap<u32, String>,
    /// The component's parameter when it is not destructured (`props`).
    props_ident: Option<u32>,
    /// `...rest` of a destructured props pattern (shadcn S1.2, R34.14): `rest.k` reads prop `k`
    /// (`undefined` for a named key), `{...rest}` spreads the props minus the named keys.
    rest: Option<u32>,
    /// F327: body `const`s that hold an object literal spreading the rest and are used ONLY as JSX spreads,
    /// by symbol key: they are never values, so the rest inside is never read as one.
    spread_only: HashSet<u32>,
    /// W1d PR 3: locals that are the `...rest` object itself (`const singleProps = rest`), by symbol key.
    rest_aliases: std::cell::RefCell<HashSet<u32>>,
    /// The keys the props pattern names (what `rest` leaves out).
    named_props: Vec<String>,
    /// Where `rest` is read in a way brust cannot narrow to the props minus the named keys:
    /// the bare object as a value, or inside code printed as written (R34.14: fail closed).
    pub rest_escape: std::cell::Cell<Option<u32>>,
    /// F328b: the component writes `typeof children === 'function' ? children(…) : children` (Radix RovingFocusGroupItem): read as
    /// plain `{children}`; a call site that passes a function as children refuses.
    pub children_called: std::cell::Cell<bool>,
    /// The forwarded ref was read as the value `null` (`expr::Walk::arg`).
    pub forwarded_ref_nulled: std::cell::Cell<bool>,
    /// F162: where a body pattern's name is used by a statement BEFORE the pattern (a TDZ error in React).
    pub use_before_pattern: std::cell::Cell<Option<u32>>,
    /// A prop READ as a member (`props.loop`, `rest.range`) whose name the template cannot carry (first one: location, name, code, what).
    pub prop_read_problem: std::cell::RefCell<Option<(u32, String, &'static str, &'static str)>>,
    /// Binding locations of the body statements `const { a, b = 1, ...rest } = props` that are read as the props
    /// pattern (R34.66): the same reads as a parameter pattern, so the statement itself is skipped.
    absorbed: HashSet<i32>,
    /// The forwarded ref of a `forwardRef(function (props, ref) {…})` component (R34.63): the symbol of `ref`.
    forwarded_ref: Option<u32>,
    /// Where the reads of it that were dropped as `ref={ref}` on a host element are (any other read fails closed).
    forwarded_ref_dropped: std::cell::RefCell<HashSet<i32>>,
    /// Module-level `const X = BASE.MEMBER` (never reassigned) with `BASE` imported from a package.
    member_aliases: HashMap<u32, MemberRef>,
    /// Module `const`s that are a DOM-presence test (`const canUseDOM = typeof window !== 'undefined'`), and what a truthy
    /// value means (`browser_test`).
    dom_consts: HashMap<u32, bool>,
    /// `const x = c ? {…} : {…}` at module level or at the top of the component body: the initialiser, for
    /// a union spread `{...x}` (R34.66). Only a conditional is kept; a `const` is never reassigned.
    cond_consts: HashMap<u32, js_ast::Expr>,
    /// `const x = { … }` at module level or at the top of the component body: the object literal, for a spread
    /// `{...x}` or an argument `f(x)` (F266). A `const` is never reassigned.
    object_consts: HashMap<u32, js_ast::Expr>,
    /// Bindings some use of which is not a spread, a member read or an argument of a given function (F266).
    object_unsafe: HashSet<u32>,
    /// F280: module functions `plain_fn` proves primitive-valued and effect-free (by binding key).
    plain_fn_keys: HashSet<u32>,
    /// Module-level `const NAME = <literal-shaped initialiser>` with no use that could write it, by name: the
    /// folder reads them for a prop default (`orientation = DEFAULT_ORIENTATION`, F153b).
    module_inits: HashMap<String, js_ast::Expr>,
    /// The component's polymorphic tag local (`Comp` of `const Comp = asChild ? Slot.Root : "a"`, R34.28).
    poly: HashMap<u32, PolyTag>,
    state: HashSet<u32>,
    /// B4: `const x = useRef(init)` whose `.current` is only ever read in the render (never written, never bound to an
    /// element, never read inside a function): held as a state cell (`state` holds it too).
    snapshot_refs: HashSet<u32>,
    /// F329: `const x = useRef()` whose every use is the `ref` prop of a component element: handed on, never read, never written.
    sink_refs: HashSet<u32>,
    /// B4: the first verbatim code that reads such a ref (the component keeps the `ref-in-render` fallback).
    pub snapshot_escape: std::cell::Cell<Option<u32>>,
    setters: HashSet<u32>,
    loop_bindings: HashSet<u32>,
    /// `useStore` bindings (M3-F D7) → (handle as written, key): the view `s` has key `None`,
    /// a destructured `{ count }` has `Some("count")`.
    stores: HashMap<u32, (String, Option<String>)>,
    /// The exact symbols the parser generated for the JSX runtime: callees of
    /// lowered JSX calls and the generated `Fragment` tag (never by spelling).
    jsx_runtime: HashSet<u32>,
    /// Renamed symbols (G3), and the same map as print names for the printer.
    aliases: HashMap<u32, Alias>,
    printed: Aliases,
    /// The context declarations of the module (S2): Providers, hooks, React contexts.
    pub contexts: crate::analyze::context::Contexts,
    /// R34.140: the module's `createCollection` declarations, honoured only once the build vouched for the package.
    collections: crate::analyze::collection::Collections,
    collections_recognised: bool,
    /// Scalar contexts adopted from the hooks this module inlined (`adopt_scalar`).
    scalars_adopted: std::cell::RefCell<Vec<(String, crate::ir::Literal)>>,
    /// F431: object-default contexts adopted from the hooks this module inlined (`adopt_object`).
    objects_adopted: std::cell::RefCell<Vec<crate::ir::ObjectDefault>>,
    /// `const context = useXContext(…)` locals (symbol key → context name): `context.field` reads a hidden prop.
    ctx_locals: HashMap<u32, String>,
    /// The fields read per context by this component (first-use order).
    ctx_fields: std::cell::RefCell<Vec<(String, String)>>,
    /// Where a context local is used as a bare value (not `context.field`): brust cannot narrow it (fail closed).
    pub ctx_escape: std::cell::Cell<Option<u32>>,
    /// F437: `useContext(X)` of an imported `X` (import source, imported name), see `ComponentIR::foreign_ctx_reads`.
    pub foreign_ctx_reads: std::cell::RefCell<Vec<(String, String)>>,
    /// F289: `const t = useHook()` where the hook returns an object literal: symbol key → its members, read one by one
    /// (`t.key`), like a destructuring. The object itself is not a value in the chunk.
    hook_objects: HashMap<u32, Vec<(String, crate::ir::RawExpr)>>,
    /// Where a hook object is used as a bare value (not `t.key`): the members cannot be named in a job (fail closed).
    pub hook_object_escape: std::cell::Cell<Option<u32>>,
    /// W1d PR 2: contexts a hook was called for with a scope argument.
    ctx_scoped: std::cell::RefCell<Vec<String>>,
    /// W1d PR 2: locals bound to a Radix scope hook's result (a scope token), by symbol key.
    scope_tokens: std::cell::RefCell<HashSet<u32>>,
    /// W1d PR 2: where a scope token was used other than as a `{...token}` JSX spread or a scope argument.
    pub scope_token_escape: std::cell::Cell<Option<u32>>,
    /// F562 D1: list-row names bound to an expression (a destructured item field, a row `const`), by symbol key.
    bound: HashMap<u32, Bound>,
    /// F562 D4: the first read of a bound name that would change meaning once the expression stands in for it
    /// (location, message, `Bound::depth` of the name): the list that bound it refuses (`list-shape`).
    pub bound_problem: std::cell::RefCell<Option<(u32, String, usize)>>,
    /// F623: body consts that hold markup and are read only as children (`jsx::markup_const`), by symbol key.
    markup_consts: HashMap<u32, MarkupConst>,
    /// F623: the reads of markup consts read in place so far (symbol key, where), in reading order: a reader that
    /// drops what it read (a render prop whose body is not clean) drops its tail (`markup_mark` / `markup_rollback`).
    markup_inlined: std::cell::RefCell<Vec<(u32, i32)>>,
    /// F623: code printed as written reads a markup const, which is not a value of the chunk (location).
    pub markup_escape: std::cell::Cell<Option<u32>>,
}

/// F623: `const name = <markup>` of a component body, read where it is a child as the initializer itself.
pub struct MarkupConst {
    pub name: String,
    pub init: js_ast::Expr,
    pub loc: u32,
    /// Where the body reads the name (the start of each identifier): every one must be read in place.
    pub reads: Vec<i32>,
    /// Every name the initializer reads, as printed: a list that declares one of them around a read hides it.
    pub names: Vec<String>,
}

/// F562 D1: what a list-row name stands for. A read of the symbol IS `expr` (resolved by symbol, not by spelling);
/// code printed as written prints the symbol as `text`.
#[derive(Clone, Debug)]
pub struct Bound {
    /// The name as written (for messages).
    pub name: String,
    pub expr: crate::ir::RawExpr,
    pub text: String,
    /// What a function or opaque code that reads the name captures instead of it.
    pub captures: Vec<(String, IdentKind)>,
    /// Every name the expression reads, in the IR and in `text`: a scope that declares one of them around a read of the
    /// bound name would change what it reads (D4 (c) / (d)).
    pub reads: Vec<String>,
    /// `Reader::loop_scope` length when bound: entries above it are lists nested in the row.
    pub depth: usize,
}

/// Every `import` binding of the module: local symbol (`Ref::inner_index`) → (module path,
/// imported name; `default` or `*` for default and namespace imports). `import` statements are
/// the source of truth: `ast.named_imports` is a bundler table and leaves out default and
/// namespace imports.
pub fn module_imports(ast: &js_ast::Ast<'_>) -> HashMap<u32, (String, String)> {
    let records = ast.import_records.as_slice();
    let path_of = |i: u32| {
        records
            .get(i as usize)
            .map(|r| String::from_utf8_lossy(r.path.text).into_owned())
    };
    let mut imports = HashMap::new();
    for part in ast.parts.iter() {
        for stmt in part.stmts.slice() {
            let js_ast::stmt::Data::SImport(imp) = &stmt.data else {
                continue;
            };
            let Some(path) = path_of(imp.import_record_index) else {
                continue;
            };
            if let Some(d) = &imp.default_name {
                imports.insert(d.ref_.inner_index(), (path.clone(), "default".into()));
            }
            for item in imp.items.slice() {
                let imported = String::from_utf8_lossy(item.alias.slice()).into_owned();
                imports.insert(item.name.ref_.inner_index(), (path.clone(), imported));
            }
            if imp.star_name_loc.start >= 0 {
                imports.insert(imp.namespace_ref.inner_index(), (path, "*".into()));
            }
        }
    }
    imports
}

/// The hooks React 19 exports from `react`: functions, so truthy, and hooks by their name.
pub(crate) const REACT_HOOKS: &[&str] = &[
    "useActionState",
    "useCallback",
    "useContext",
    "useDebugValue",
    "useDeferredValue",
    "useEffect",
    "useId",
    "useImperativeHandle",
    "useInsertionEffect",
    "useLayoutEffect",
    "useMemo",
    "useOptimistic",
    "useReducer",
    "useRef",
    "useState",
    "useSyncExternalStore",
    "useTransition",
];

/// The React hooks that return nothing: a no-op function stands in for them without changing any value.
const EFFECT_HOOKS: &[&str] = &["useEffect", "useInsertionEffect", "useLayoutEffect"];

/// `() => {}` / `function () {}`: a function whose body does nothing.
pub(crate) fn is_noop_fn(e: &js_ast::Expr) -> bool {
    match &e.data {
        E::EArrow(a) => a.body.stmts.is_empty(),
        E::EFunction(f) => f.func.body.stmts.is_empty(),
        _ => false,
    }
}

/// A string a key expression always evaluates to: a literal, or `.trim()` / `.toString()` of one (the same pure
/// string methods the constant folder knows).
fn const_string(e: &js_ast::Expr) -> Option<String> {
    match &e.data {
        E::EString(s) => Some(crate::analyze::expr::estring(s)),
        E::ECall(c) if c.args.is_empty() => {
            let E::EDot(d) = &c.target.data else {
                return None;
            };
            let inner = const_string(&d.target)?;
            match d.name.slice() {
                b"trim" => Some(inner.trim_matches(crate::ir::is_js_space).to_string()),
                b"toString" => Some(inner),
                _ => None,
            }
        }
        _ => None,
    }
}

impl<'a> NameTable<'a> {
    pub fn new(ast: &'a js_ast::Ast<'_>, component: &js_ast::G::Fn) -> Self {
        let mut table = Self::for_hook(ast);
        if let Some(arg) = component.args.slice().first() {
            match arg.binding.data {
                B::BIdentifier(id) => {
                    table.props_ident = Some(table.key(id.r#ref));
                    table.absorb_body_patterns(component);
                }
                // Only plain `key` / `key: local` / `key = default` bind a prop, and a
                // trailing `...rest` (R34.14); nested patterns are a `prop-pattern`
                // fallback (read_props) and their bindings stay Local.
                B::BObject(obj) => {
                    for p in obj.properties() {
                        if p.flags.contains(js_ast::flags::Property::IsSpread) {
                            if let B::BIdentifier(id) = p.value.data {
                                table.rest = Some(table.key(id.r#ref));
                            }
                            continue;
                        }
                        let (B::BIdentifier(id), js_ast::expr::Data::EString(key)) =
                            (p.value.data, &p.key.data)
                        else {
                            continue;
                        };
                        if p.flags.contains(js_ast::flags::Property::IsSpread) {
                            continue;
                        }
                        let k = table.key(id.r#ref);
                        let name = crate::analyze::expr::estring(key);
                        table.named_props.push(name.clone());
                        table.props.insert(k, name);
                    }
                }
                B::BArray(_) | B::BMissing(_) => {}
            }
        }
        table
    }

    /// `const { a, b = 1, ...rest } = props` at the top level of the body (with `props` the plain first parameter)
    /// binds props exactly like the parameter pattern (R34.66). Only the plain shapes the parameter pattern reads
    /// (`key`, `key: local`, `key = default`, a trailing `...rest`, one `...rest` per component) are absorbed; any
    /// other destructuring stays the `body-shape` fallback.
    fn absorb_body_patterns(&mut self, component: &js_ast::G::Fn) {
        let Some(props) = self.props_ident else {
            return;
        };
        // A default is read before the body's own bindings exist (the statement is skipped, the template binds no
        // local for it): one that reads a binding declared in the body would print a bare, unbound name. Such a
        // pattern stays `body-shape` (review F1).
        let mut body = crate::analyze::expr::Walk::default();
        body.stmts(component.body.stmts.slice());
        let declared: HashSet<u32> = body.declared.iter().map(|r| self.key(*r)).collect();
        let mut candidates = Vec::new();
        for (at, stmt) in component.body.stmts.slice().iter().enumerate() {
            let js_ast::stmt::Data::SLocal(l) = &stmt.data else {
                continue;
            };
            if !matches!(l.kind, js_ast::S::Kind::KConst) || l.decls.len() != 1 {
                continue;
            }
            let d = &l.decls[0];
            let (B::BObject(obj), Some(v)) = (d.binding.data, d.value) else {
                continue;
            };
            let js_ast::expr::Data::EIdentifier(id) = &v.data else {
                continue;
            };
            if self.key(id.ref_) != props {
                continue;
            }
            let plain = obj.properties().iter().all(|p| {
                matches!(p.value.data, B::BIdentifier(_))
                    && (p.flags.contains(js_ast::flags::Property::IsSpread)
                        || matches!(&p.key.data, js_ast::expr::Data::EString(_)))
            });
            let defaults_ok = obj.properties().iter().all(|p| {
                p.default_value.as_ref().is_none_or(|dv| {
                    let mut w = crate::analyze::expr::Walk::default();
                    w.expr(dv);
                    !w.used.iter().any(|u| declared.contains(&self.key(*u)))
                })
            });
            // F162: a name of the pattern read by an EARLIER statement is a TDZ error in React (the pattern is not read
            // yet); brust would render it (a bound, defined prop). A closure declared before counts too: fail closed.
            let bound: HashSet<u32> = obj
                .properties()
                .iter()
                .filter_map(|p| match p.value.data {
                    B::BIdentifier(b) => Some(self.key(b.r#ref)),
                    _ => None,
                })
                .collect();
            let early = component.body.stmts.slice()[..at].iter().find_map(|s| {
                let mut w = crate::analyze::expr::Walk::default();
                w.stmts(std::slice::from_ref(s));
                w.used_at
                    .iter()
                    .find(|(u, _)| bound.contains(&self.key(*u)))
                    .map(|(_, loc)| (*loc).max(0) as u32)
            });
            if let Some(loc) = early {
                if self.use_before_pattern.get().is_none() {
                    self.use_before_pattern.set(Some(loc));
                }
                continue;
            }
            if plain && defaults_ok {
                candidates.push((d.binding.loc.start, obj));
            }
        }
        let is_rest = |p: &js_ast::b::Property| p.flags.contains(js_ast::flags::Property::IsSpread);
        let with_rest = candidates
            .iter()
            .filter(|(_, o)| o.properties().iter().any(is_rest))
            .count();
        // `...rest` leaves out the keys of its own pattern only (JS), while a component's declared props are one
        // list: a rest is read only when its pattern is the only one (anything else stays `body-shape`).
        if with_rest > 1
            || (with_rest == 1 && candidates.len() > 1)
            || self.rest.is_some() && with_rest > 0
        {
            return;
        }
        for (loc, obj) in candidates {
            for p in obj.properties() {
                let B::BIdentifier(b) = p.value.data else {
                    continue;
                };
                let k = self.key(b.r#ref);
                if is_rest(p) {
                    self.rest = Some(k);
                } else if let js_ast::expr::Data::EString(key) = &p.key.data {
                    let name = crate::analyze::expr::estring(key);
                    if with_rest == 1 {
                        self.named_props.push(name.clone());
                    }
                    self.props.insert(k, name);
                }
            }
            self.absorbed.insert(loc);
        }
    }

    /// F327: marks the body `const x = { …, ...rest }` (an object literal that spreads the rest among
    /// plain entries) whose every use is `{...x}` on a JSX element: the object itself is never read as a value, so the rest
    /// inside it is not an escape (`jsx::spread_parts` expands it where it is spread).
    pub fn mark_spread_only_objects(&mut self, stmts: &[js_ast::Stmt]) {
        let mut w = crate::analyze::expr::Walk::default();
        w.stmts(stmts);
        // where a JSX element spreads an identifier: the start of that identifier
        let mut spread_at: Vec<i32> = Vec::new();
        for c in &w.calls {
            let js_ast::expr::Data::ECall(call) = &c.data else {
                continue;
            };
            if !call.was_jsx_element {
                continue;
            }
            let Some(js_ast::expr::Data::EObject(props)) = call.args.get(1).map(|a| &a.data) else {
                continue;
            };
            for p in props.properties.iter() {
                if matches!(p.kind, js_ast::G::PropertyKind::Spread)
                    && let Some(v) = &p.value
                    && matches!(v.data, js_ast::expr::Data::EIdentifier(_))
                {
                    spread_at.push(v.loc.start);
                }
            }
        }
        for stmt in stmts {
            let js_ast::stmt::Data::SLocal(l) = &stmt.data else {
                continue;
            };
            if !matches!(l.kind, js_ast::S::Kind::KConst) {
                continue;
            }
            for d in l.decls.iter() {
                let (B::BIdentifier(id), Some(v)) = (d.binding.data, d.value) else {
                    continue;
                };
                let js_ast::expr::Data::EObject(obj) = &v.data else {
                    continue;
                };
                let spreads_props = obj.properties.iter().any(|p| {
                    matches!(p.kind, js_ast::G::PropertyKind::Spread)
                        && matches!(&p.value, Some(x) if matches!(&x.data, js_ast::expr::Data::EIdentifier(i)
                            if self.is_rest(i.ref_)))
                });
                if !spreads_props {
                    continue;
                }
                let k = self.key(id.r#ref);
                let uses: Vec<i32> = w
                    .used_at
                    .iter()
                    .filter(|(r, _)| self.key(*r) == k)
                    .map(|(_, at)| *at)
                    .collect();
                if !uses.is_empty() && uses.iter().all(|at| spread_at.contains(at)) {
                    self.spread_only.insert(k);
                }
            }
        }
    }

    pub fn is_spread_only_object(&self, r: js_ast::Ref) -> bool {
        self.spread_only.contains(&self.key(r))
    }

    /// The body statement whose binding starts at `loc` was absorbed into the props pattern.
    pub fn is_absorbed(&self, loc: i32) -> bool {
        self.absorbed.contains(&loc)
    }

    /// The table for a custom hook's body (G3): the same module facts, and no props (a
    /// hook's first parameter is an ordinary argument).
    pub fn for_hook(ast: &'a js_ast::Ast<'_>) -> Self {
        let imports = module_imports(ast);
        let mut table = NameTable {
            symbols: ast.symbols.as_slice(),
            imports,
            props: HashMap::new(),
            props_ident: None,
            rest: None,
            spread_only: HashSet::new(),
            rest_aliases: std::cell::RefCell::new(HashSet::new()),
            named_props: Vec::new(),
            rest_escape: std::cell::Cell::new(None),
            children_called: std::cell::Cell::new(false),
            forwarded_ref_nulled: std::cell::Cell::new(false),
            use_before_pattern: std::cell::Cell::new(None),
            prop_read_problem: std::cell::RefCell::new(None),
            absorbed: HashSet::new(),
            forwarded_ref: None,
            forwarded_ref_dropped: std::cell::RefCell::new(HashSet::new()),
            member_aliases: HashMap::new(),
            dom_consts: HashMap::new(),
            cond_consts: HashMap::new(),
            object_consts: HashMap::new(),
            object_unsafe: HashSet::new(),
            plain_fn_keys: HashSet::new(),
            module_inits: HashMap::new(),
            poly: HashMap::new(),
            state: HashSet::new(),
            snapshot_refs: HashSet::new(),
            sink_refs: HashSet::new(),
            snapshot_escape: std::cell::Cell::new(None),
            setters: HashSet::new(),
            loop_bindings: HashSet::new(),
            stores: HashMap::new(),
            jsx_runtime: HashSet::new(),
            aliases: HashMap::new(),
            printed: HashMap::new(),
            contexts: Default::default(),
            collections: Default::default(),
            collections_recognised: false,
            scalars_adopted: std::cell::RefCell::new(Vec::new()),
            objects_adopted: std::cell::RefCell::new(Vec::new()),
            ctx_locals: HashMap::new(),
            hook_objects: HashMap::new(),
            hook_object_escape: std::cell::Cell::new(None),
            ctx_fields: std::cell::RefCell::new(Vec::new()),
            ctx_escape: std::cell::Cell::new(None),
            foreign_ctx_reads: Default::default(),
            ctx_scoped: std::cell::RefCell::new(Vec::new()),
            scope_tokens: std::cell::RefCell::new(HashSet::new()),
            scope_token_escape: std::cell::Cell::new(None),
            bound: HashMap::new(),
            bound_problem: std::cell::RefCell::new(None),
            markup_consts: HashMap::new(),
            markup_inlined: std::cell::RefCell::new(Vec::new()),
            markup_escape: std::cell::Cell::new(None),
        };
        table.contexts = crate::analyze::context::scan(&table, ast);
        table.collections = crate::analyze::collection::scan(&table, ast);
        table.jsx_runtime = table.collect_jsx_runtime(ast);
        table.member_aliases = table.collect_member_aliases(ast);
        for part in ast.parts.iter() {
            table.add_cond_consts(part.stmts.slice());
        }
        table.object_unsafe = crate::analyze::use_scan::unsafe_objects(ast, &table);
        table.collect_module_inits(ast);
        table.collect_dom_consts(ast);
        table.collect_react_hook_aliases(ast);
        table.collect_plain_fns(ast);
        table
    }

    /// F280: the module functions (a declaration, or a `const` holding a function) `plain_fn::plain_fns` proves.
    fn collect_plain_fns(&mut self, ast: &js_ast::Ast<'_>) {
        let proven = crate::analyze::plain_fn::plain_fns(ast, self);
        let mut keys = HashSet::new();
        for part in ast.parts.iter() {
            for stmt in part.stmts.slice() {
                match &stmt.data {
                    js_ast::stmt::Data::SFunction(f) => {
                        if let Some(n) = &f.func.name
                            && proven.contains(&self.name(n.ref_))
                        {
                            keys.insert(self.key(n.ref_));
                        }
                    }
                    js_ast::stmt::Data::SLocal(l) => {
                        for d in l.decls.iter() {
                            if let B::BIdentifier(id) = d.binding.data
                                && proven.contains(&self.name(id.r#ref))
                            {
                                keys.insert(self.key(id.r#ref));
                            }
                        }
                    }
                    _ => {}
                }
            }
        }
        self.plain_fn_keys = keys;
    }

    /// F280: `r` is a module function proven to return a primitive and change nothing (`plain_fn`): a call of it over
    /// plain reads is a read with no effect.
    pub fn is_plain_fn(&self, r: js_ast::Ref) -> bool {
        self.plain_fn_keys.contains(&self.key(r))
    }

    /// R34.105: a module-level `const useX = React[' useX '.trim().toString()] || other` (Radix spells the name so a
    /// bundler cannot read it) or `const useX = React.useX` is React's own `useX` when the key folds to a constant
    /// string that names a hook React 19 exports: React's exported hooks are functions, so `hook || other` is the
    /// hook. Recorded as an import of `react`, so every reader of a hook call sees React's hook, by symbol.
    fn collect_react_hook_aliases(&mut self, ast: &js_ast::Ast<'_>) {
        let mut found = Vec::new();
        for part in ast.parts.iter() {
            for stmt in part.stmts.slice() {
                let js_ast::stmt::Data::SLocal(l) = &stmt.data else {
                    continue;
                };
                if !matches!(l.kind, js_ast::S::Kind::KConst) {
                    continue;
                }
                for d in l.decls.iter() {
                    if let (B::BIdentifier(id), Some(v)) = (d.binding.data, d.value)
                        && let Some(hook) = self.react_member_hook(&v)
                    {
                        found.push((id.r#ref, hook));
                    }
                }
            }
        }
        for (r, hook) in found {
            let k = self.key(r);
            self.imports.insert(k, ("react".into(), hook.into()));
        }
    }

    /// The React hook `e` reads off the React namespace by a constant key (`hook || other` is `hook`).
    fn react_member_hook(&self, e: &js_ast::Expr) -> Option<&'static str> {
        let on_react = |t: &js_ast::Expr| {
            ident_ref(t).is_some_and(|r| {
                matches!(self.imports.get(&self.key(r)),
                    Some((s, n)) if s == "react" && (n == "*" || n == "default"))
            })
        };
        let key = match &e.data {
            E::EBinary(b) if matches!(b.op, js_ast::OpCode::BinLogicalOr) => {
                return self.react_member_hook(&b.left);
            }
            E::EDot(d) if on_react(&d.target) => {
                String::from_utf8_lossy(d.name.slice()).into_owned()
            }
            E::EIndex(i) if on_react(&i.target) => const_string(&i.index)?,
            // F268: `cond ? React.useLayoutEffect : () => {}` (an SSR guard: `useLayoutEffect` warns on a server). The
            // other branch does nothing, so the const is the hook where the code runs: effects only run in a browser.
            // Only a hook that returns nothing can swap for a no-op without changing a value.
            E::EIf(i) => {
                // Only a DOM-presence test says the hook is wanted exactly where effects can run, and the hook must be
                // on the browser side. Any other condition (a debug flag, `NODE_ENV`, an env read) can run the no-op
                // in a browser, where React would run nothing and brust would run the hook: not an alias.
                let browser = self.browser_test(&i.test)?;
                let hook = match (
                    self.react_member_hook(&i.yes),
                    self.react_member_hook(&i.no),
                ) {
                    (Some(h), None) if browser && is_noop_fn(&i.no) => h,
                    (None, Some(h)) if !browser && is_noop_fn(&i.yes) => h,
                    _ => return None,
                };
                return EFFECT_HOOKS.contains(&hook).then_some(hook);
            }
            _ => return None,
        };
        REACT_HOOKS.iter().find(|h| **h == key).copied()
    }

    /// Module-level `const x = <DOM-presence test>`: `x` is that test wherever it is read.
    fn collect_dom_consts(&mut self, ast: &js_ast::Ast<'_>) {
        let mut found = Vec::new();
        for part in ast.parts.iter() {
            for stmt in part.stmts.slice() {
                let js_ast::stmt::Data::SLocal(l) = &stmt.data else {
                    continue;
                };
                if !matches!(l.kind, js_ast::S::Kind::KConst) {
                    continue;
                }
                for d in l.decls.iter() {
                    if let (B::BIdentifier(id), Some(v)) = (d.binding.data, d.value)
                        && let Some(b) = self.browser_test(&v)
                    {
                        found.push((id.r#ref, b));
                    }
                }
            }
        }
        for (r, b) in found {
            let k = self.key(r);
            self.dom_consts.insert(k, b);
        }
    }

    /// What truthiness of `test` says about where the code runs: `Some(true)` = a truthy test means a browser,
    /// `Some(false)` = a truthy test means a server, `None` = not a DOM-presence test. Recognised: the unbound global
    /// `document` / `window`, read directly or off `globalThis` / `window` / `self` (`?.` allowed), `typeof` one of
    /// those compared with `'undefined'`, and `!` of any of these.
    fn browser_test(&self, test: &js_ast::Expr) -> Option<bool> {
        if let Some(r) = ident_ref(test)
            && let Some(b) = self.dom_consts.get(&self.key(r))
        {
            return Some(*b);
        }
        let global = |e: &js_ast::Expr| -> Option<String> {
            match self.kind_of(ident_ref(e)?) {
                (name, IdentKind::Global) => Some(name),
                _ => None,
            }
        };
        let dom_name = |name: &str| name == "document" || name == "window";
        let dom = |e: &js_ast::Expr| -> bool {
            if let Some(n) = global(e) {
                return dom_name(&n);
            }
            matches!(&e.data, E::EDot(d)
                if dom_name(&String::from_utf8_lossy(d.name.slice()))
                    && global(&d.target).is_some_and(|n| matches!(n.as_str(), "globalThis" | "window" | "self")))
        };
        match &test.data {
            _ if dom(test) => Some(true),
            E::EUnary(u) if u.op == js_ast::OpCode::UnNot => {
                self.browser_test(&u.value).map(|b| !b)
            }
            E::EBinary(b) => {
                let eq = matches!(
                    b.op,
                    js_ast::OpCode::BinStrictEq | js_ast::OpCode::BinLooseEq
                );
                let ne = matches!(
                    b.op,
                    js_ast::OpCode::BinStrictNe | js_ast::OpCode::BinLooseNe
                );
                if !(eq || ne) {
                    return None;
                }
                let undefined =
                    |e: &js_ast::Expr| const_string(e).is_some_and(|s| s == "undefined");
                let typeof_dom = |e: &js_ast::Expr| matches!(&e.data, E::EUnary(u) if u.op == js_ast::OpCode::UnTypeof && dom(&u.value));
                let ok = (typeof_dom(&b.left) && undefined(&b.right))
                    || (typeof_dom(&b.right) && undefined(&b.left));
                // `typeof document !== 'undefined'` is a browser; `=== 'undefined'` a server.
                ok.then_some(ne)
            }
            _ => None,
        }
    }

    /// The React hook the module's export `export` is (a `const` alias, directly or through an `export { … }` clause),
    /// by the same reading as [`collect_react_hook_aliases`]. `None` for anything else.
    pub fn exported_react_hook(&self, ast: &js_ast::Ast<'_>, export: &str) -> Option<String> {
        let mut local = None;
        for part in ast.parts.iter() {
            for stmt in part.stmts.slice() {
                match &stmt.data {
                    js_ast::stmt::Data::SLocal(l)
                        if l.is_export && matches!(l.kind, js_ast::S::Kind::KConst) =>
                    {
                        for d in l.decls.iter() {
                            if let B::BIdentifier(id) = d.binding.data
                                && self.name(id.r#ref) == export
                            {
                                local = Some(id.r#ref);
                            }
                        }
                    }
                    js_ast::stmt::Data::SExportClause(c) => {
                        for item in c.items.slice() {
                            if item.alias.slice() == export.as_bytes() {
                                local = Some(item.name.ref_);
                            }
                        }
                    }
                    _ => {}
                }
            }
        }
        match self.import_of(local?) {
            Some(("react", h)) if h != "default" && h != "*" => Some(h.to_string()),
            _ => None,
        }
    }

    /// R34.142: this table is a hook module's: a constant of it read as `NAME.key` (a primitive literal) is foldable.
    pub fn literal_reads_are_safe(&mut self, ast: &js_ast::Ast<'_>) {
        self.object_unsafe = crate::analyze::use_scan::unsafe_objects_literal_reads(ast, self);
    }

    /// `r` (an import local of another module) is React's own hook `hook` (F268).
    pub fn adopt_react_hook(&mut self, r: js_ast::Ref, hook: &str) {
        let k = self.key(r);
        self.imports.insert(k, ("react".into(), hook.into()));
    }

    /// The module-level `const`s whose initialiser has a literal shape (see `module_inits`).
    fn collect_module_inits(&mut self, ast: &js_ast::Ast<'_>) {
        let mut found = Vec::new();
        for part in ast.parts.iter() {
            for stmt in part.stmts.slice() {
                let js_ast::stmt::Data::SLocal(l) = &stmt.data else {
                    continue;
                };
                if !matches!(l.kind, js_ast::S::Kind::KConst) {
                    continue;
                }
                for d in l.decls.iter() {
                    if let (B::BIdentifier(id), Some(v)) = (d.binding.data, d.value)
                        && literal_shape(&v, 0)
                    {
                        found.push((id.r#ref, v));
                    }
                }
            }
        }
        if found.is_empty() {
            return;
        }
        let bad = crate::analyze::use_scan::unsafe_to_fold(ast, self);
        for (r, v) in found {
            if !bad.contains(&self.key(r)) {
                let name = self.name(r);
                self.module_inits.insert(name, v);
            }
        }
    }

    /// F615: drops the module constants another module of the app writes at load (F230): the prop-default folder
    /// (F153b) must not print a value the app changes. F230 keys a write by EXPORT name, so a constant is dropped when
    /// its own name or any name it is exported under (`export { NS as NO_SIDE }`, `export default NS`) is `written`.
    pub fn forget_written_inits(&mut self, ast: &js_ast::Ast<'_>, written: &dyn Fn(&str) -> bool) {
        use js_ast::stmt::Data as S;
        if self.module_inits.is_empty() {
            return;
        }
        let mut exported: HashMap<String, Vec<String>> = HashMap::new();
        for part in ast.parts.iter() {
            for stmt in part.stmts.slice() {
                match &stmt.data {
                    S::SExportClause(c) => {
                        for item in c.items.slice() {
                            exported
                                .entry(self.name(item.name.ref_))
                                .or_default()
                                .push(String::from_utf8_lossy(item.alias.slice()).into_owned());
                        }
                    }
                    S::SExportDefault(d) => {
                        if let js_ast::StmtOrExpr::Expr(e) = &d.value
                            && let E::EIdentifier(id) = &e.data
                        {
                            exported
                                .entry(self.name(id.ref_))
                                .or_default()
                                .push("default".into());
                        }
                    }
                    _ => {}
                }
            }
        }
        self.module_inits.retain(|n, _| {
            !written(n)
                && !exported
                    .get(n)
                    .is_some_and(|es| es.iter().any(|e| written(e)))
        });
    }

    /// See `module_inits`.
    pub fn module_inits(&self) -> &HashMap<String, js_ast::Expr> {
        &self.module_inits
    }

    /// Records the `const x = <conditional>` statements of `stmts` (a module's or a component body's).
    pub fn add_cond_consts(&mut self, stmts: &[js_ast::Stmt]) {
        for stmt in stmts {
            let js_ast::stmt::Data::SLocal(l) = &stmt.data else {
                continue;
            };
            if !matches!(l.kind, js_ast::S::Kind::KConst) {
                continue;
            }
            for d in l.decls.iter() {
                if let (B::BIdentifier(id), Some(v)) = (d.binding.data, d.value) {
                    let k = self.key(id.r#ref);
                    match v.data {
                        js_ast::expr::Data::EIf(_) => {
                            self.cond_consts.insert(k, v);
                        }
                        js_ast::expr::Data::EObject(_) => {
                            self.object_consts.insert(k, v);
                        }
                        _ => {}
                    }
                }
            }
        }
    }

    /// The conditional a `const` was initialised with (see `cond_consts`).
    pub fn cond_const(&self, r: js_ast::Ref) -> Option<js_ast::Expr> {
        self.cond_consts.get(&self.key(r)).copied()
    }

    /// The object literal a `const` was initialised with (see `object_consts`).
    /// Only a `const` that is never written, handed on or aliased: its literal is its value everywhere.
    pub fn object_const(&self, r: js_ast::Ref) -> Option<js_ast::Expr> {
        let k = self.key(r);
        if self.object_unsafe.contains(&k) || self.object_unsafe.contains(&r.inner_index()) {
            return None;
        }
        self.object_consts.get(&k).copied()
    }

    /// The names of the `const` object literals `object_const` accepts (the ones of the component body count too).
    pub fn safe_object_const_names(&self) -> Vec<String> {
        let name = |k: &u32| {
            self.symbols
                .get(*k as usize)
                .map(|s| String::from_utf8_lossy(s.original_name.slice()).into_owned())
                .unwrap_or_default()
        };
        // a name is safe only when no const of that name is not (two scopes may reuse it)
        let unsafe_names: HashSet<String> = self
            .object_consts
            .keys()
            .filter(|k| self.object_unsafe.contains(k))
            .map(name)
            .collect();
        let mut out: Vec<String> = self
            .object_consts
            .keys()
            .filter(|k| !self.object_unsafe.contains(k))
            .map(name)
            .filter(|n| !unsafe_names.contains(n))
            .collect();
        out.sort();
        out.dedup();
        out
    }

    fn collect_member_aliases(&self, ast: &js_ast::Ast<'_>) -> HashMap<u32, MemberRef> {
        let mut out = HashMap::new();
        for part in ast.parts.iter() {
            for stmt in part.stmts.slice() {
                let js_ast::stmt::Data::SLocal(l) = &stmt.data else {
                    continue;
                };
                // A `let`/`var` may be reassigned: only `const` is an alias.
                if !matches!(l.kind, js_ast::S::Kind::KConst) {
                    continue;
                }
                for d in l.decls.iter() {
                    if let (B::BIdentifier(id), Some(v)) = (d.binding.data, d.value)
                        && let Some(m) = member_of(&v, |r| {
                            self.import_of(r)
                                .map(|(s, i)| (s.to_string(), i.to_string()))
                        })
                    {
                        out.insert(self.key(id.r#ref), m);
                    }
                }
            }
        }
        out
    }

    /// Declares `r` (the second parameter) the forwarded ref of a `forwardRef` component.
    pub fn set_forwarded_ref(&mut self, r: js_ast::Ref) {
        self.forwarded_ref = Some(self.key(r));
    }

    pub fn is_forwarded_ref(&self, r: js_ast::Ref) -> bool {
        self.forwarded_ref.is_some() && self.forwarded_ref == Some(self.key(r))
    }

    /// `ref={ref}` on a host element was dropped (the one allowed read of the forwarded ref), at `loc`.
    pub fn note_forwarded_ref_dropped(&self, loc: i32) {
        self.forwarded_ref_dropped.borrow_mut().insert(loc);
    }

    /// Reads of the forwarded ref among `used` (identifier, location) that were not dropped as `ref={ref}`
    /// (R34.64: fail closed). Judged by location: two reads cannot cancel each other out.
    pub fn forwarded_ref_escapes(&self, used: &[(js_ast::Ref, i32)]) -> usize {
        let Some(k) = self.forwarded_ref else {
            return 0;
        };
        let dropped = self.forwarded_ref_dropped.borrow();
        used.iter()
            .filter(|(r, at)| self.key(*r) == k && !dropped.contains(at))
            .count()
    }

    /// `r` is a module-level `const` that aliases a member of a package import.
    pub fn member_alias_of(&self, r: js_ast::Ref) -> Option<&MemberRef> {
        self.member_aliases.get(&self.key(r))
    }

    fn collect_jsx_runtime(&self, ast: &js_ast::Ast<'_>) -> HashSet<u32> {
        use js_ast::expr::Data as E;
        let mut w = crate::analyze::expr::Walk::default();
        for part in ast.parts.iter() {
            for stmt in part.stmts.slice() {
                match &stmt.data {
                    js_ast::stmt::Data::SExportDefault(ed) => match &ed.value {
                        js_ast::StmtOrExpr::Stmt(s) => w.stmt(s),
                        js_ast::StmtOrExpr::Expr(e) => w.expr(e),
                    },
                    _ => w.stmt(stmt),
                }
            }
        }
        let ref_of = |e: &js_ast::Expr| match &e.data {
            E::EIdentifier(id) => Some(id.ref_),
            E::EImportIdentifier(id) => Some(id.ref_),
            _ => None,
        };
        let mut out = HashSet::new();
        for c in &w.calls {
            let E::ECall(call) = &c.data else { continue };
            if !call.was_jsx_element {
                continue;
            }
            if let Some(r) = ref_of(&call.target) {
                out.insert(self.key(r));
            }
            // The generated `Fragment` tag (a user component tag is not Other).
            if let Some(r) = call.args.first().and_then(ref_of) {
                let k = self.key(r);
                if !self.imports.contains_key(&k)
                    && self
                        .symbols
                        .get(k as usize)
                        .is_some_and(|s| s.kind == js_ast::symbol::Kind::Other)
                {
                    out.insert(k);
                }
            }
        }
        out
    }

    /// [`Self::key`] for the context scan.
    pub fn key_of(&self, r: js_ast::Ref) -> u32 {
        self.key(r)
    }

    /// The name as written in the source (no alias).
    pub fn local_name(&self, r: js_ast::Ref) -> String {
        self.symbols
            .get(self.key(r) as usize)
            .map(|s| String::from_utf8_lossy(s.original_name.slice()).into_owned())
            .unwrap_or_default()
    }

    /// `target` is the identifier imported as `name` from `source` (`createContextScope(…)`).
    pub fn is_import_call(&self, target: &js_ast::Expr, source: &str, name: &str) -> bool {
        let Some(r) = ident_ref(target) else {
            return false;
        };
        matches!(self.imports.get(&self.key(r)), Some((s, n)) if s == source && n == name)
    }

    /// `createContext(…)` or `React.createContext(…)`: React's own, by import (never by spelling alone).
    pub fn is_react_call(&self, target: &js_ast::Expr, name: &str) -> bool {
        match &target.data {
            E::EIdentifier(_) | E::EImportIdentifier(_) => ident_ref(target).is_some_and(|r| {
                matches!(self.imports.get(&self.key(r)), Some((s, n)) if s == "react" && n == name)
            }),
            E::EDot(d) if d.name.slice() == name.as_bytes() => ident_ref(&d.target).is_some_and(|r| {
                matches!(
                    self.imports.get(&self.key(r)),
                    Some((s, n)) if s == "react" && (n == "*" || n == "default")
                )
            }),
            _ => false,
        }
    }

    /// The context a Provider tag (`<XProvider>` or `<C.Provider>`) belongs to, or the context object `C` itself.
    pub fn context_of_provider(&self, r: js_ast::Ref) -> Option<&str> {
        self.contexts
            .providers
            .get(&self.key(r))
            .map(String::as_str)
    }

    /// The build verified `@radix-ui/react-collection` (version + entry hash): its `createCollection` declarations count.
    pub fn set_collections_recognised(&mut self, yes: bool) {
        self.collections_recognised = yes;
    }

    /// The module declares a `createCollection` of the package (recognised or not yet): the build is asked to verify it.
    pub fn declares_collection(&self) -> bool {
        !self.collections.is_empty()
    }

    /// `r` is the `Collection` object of a recognised `createCollection` declaration.
    pub fn collection_object(&self, r: js_ast::Ref) -> bool {
        self.collections_recognised && self.collections.objects.contains(&self.key(r))
    }

    /// `r` is the `useCollection` of a recognised `createCollection` declaration.
    pub fn collection_hook(&self, r: js_ast::Ref) -> bool {
        self.collections_recognised && self.collections.hooks.contains(&self.key(r))
    }

    /// `r` is the `createCollectionScope` of a recognised `createCollection` declaration.
    pub fn collection_scope(&self, r: js_ast::Ref) -> bool {
        self.collections_recognised && self.collections.scopes.contains(&self.key(r))
    }

    /// The context a Radix hook (`useXContext`) reads.
    pub fn context_of_hook(&self, r: js_ast::Ref) -> Option<&str> {
        self.contexts.hooks.get(&self.key(r)).map(String::as_str)
    }

    /// The React context object `C` of `createContext`.
    pub fn react_context(&self, r: js_ast::Ref) -> Option<&str> {
        self.contexts.react.get(&self.key(r)).map(String::as_str)
    }

    /// F2 (Mellow): a context is identified by the module that declares it AND its local name, never the name alone
    /// (`Ctx` recurs across modules and packages). The tag is a hash of the module path only (no package-controlled
    /// text in it), appended to every context name of this module, so `__ctx_<name>_<tag>_<field>` cannot collide.
    pub fn tag_contexts(&mut self, module_path: &str) {
        let mut h: u32 = 0x811c9dc5;
        for b in module_path.bytes() {
            h ^= u32::from(b);
            h = h.wrapping_mul(0x0100_0193);
        }
        let tag = format!("m{h:08x}");
        for m in [
            &mut self.contexts.providers,
            &mut self.contexts.hooks,
            &mut self.contexts.react,
        ] {
            for v in m.values_mut() {
                *v = format!("{v}_{tag}");
            }
        }
        for (n, _) in &mut self.contexts.scalar {
            *n = format!("{n}_{tag}");
        }
        for (n, _) in &mut self.contexts.object {
            *n = format!("{n}_{tag}");
        }
    }

    /// R34.142: the literal default of the scalar context `context` (see `Contexts::scalar`).
    pub fn scalar_default(&self, context: &str) -> Option<&crate::ir::Literal> {
        self.contexts
            .scalar
            .iter()
            .find(|(n, _)| n == context)
            .map(|(_, d)| d)
    }

    /// A scalar context of an inlined hook's module, met while reading its body.
    pub fn adopt_scalar(&self, context: &str, default: &crate::ir::Literal) {
        let mut found = self.scalars_adopted.borrow_mut();
        if !found.iter().any(|(n, _)| n == context) {
            found.push((context.to_string(), default.clone()));
        }
    }

    /// Every scalar context this module declares or adopted from a hook it inlined, with its default.
    pub fn scalar_defaults(&self) -> Vec<(String, crate::ir::Literal)> {
        let mut v = self.contexts.scalar.clone();
        for a in self.scalars_adopted.borrow().iter() {
            if !v.iter().any(|(n, _)| n == &a.0) {
                v.push(a.clone());
            }
        }
        v
    }

    /// F431: an object-default context of an inlined hook's module, met while reading its body.
    pub fn adopt_object(&self, context: &str, fields: &[(String, crate::ir::Literal)]) {
        let mut found = self.objects_adopted.borrow_mut();
        if !found.iter().any(|(n, _)| n == context) {
            found.push((context.to_string(), fields.to_vec()));
        }
    }

    /// F431: every object-default context this module declares or adopted, with its plain-literal fields.
    pub fn object_defaults(&self) -> Vec<crate::ir::ObjectDefault> {
        let mut v = self.contexts.object.clone();
        for a in self.objects_adopted.borrow().iter() {
            if !v.iter().any(|(n, _)| n == &a.0) {
                v.push(a.clone());
            }
        }
        v
    }

    /// A destructured context field (`const { value } = useXContext(…)`): the local reads the hidden prop.
    pub fn bind_prop_local(&mut self, r: js_ast::Ref, prop: &str) {
        let k = self.key(r);
        self.props.insert(k, prop.to_string());
    }

    /// switch-provider-chain: `const { field } = useXContext(…)`: the local reads the field's hidden prop
    /// (`bind_prop_local`) and, in code printed as written (a handler, an effect), prints as that prop's name, which the
    /// chunk binds around such code (`wrap_source`); printed as the author's name it would be unbound there.
    pub fn bind_ctx_field_local(&mut self, r: js_ast::Ref, prop: &str) {
        self.bind_prop_local(r, prop);
        let k = self.key(r);
        self.printed.insert(k, prop.to_string());
    }

    /// `const context = useXContext(…)`: reads of `context.field` are the hidden prop of that field.
    pub fn bind_ctx_local(&mut self, r: js_ast::Ref, context: &str) {
        let k = self.key(r);
        self.ctx_locals.insert(k, context.to_string());
    }

    pub fn bind_hook_object(&mut self, r: js_ast::Ref, members: Vec<(String, crate::ir::RawExpr)>) {
        let k = self.key(r);
        self.hook_objects.insert(k, members);
    }

    /// The members of the hook object a local is bound to.
    pub fn hook_object(&self, r: js_ast::Ref) -> Option<&[(String, crate::ir::RawExpr)]> {
        self.hook_objects.get(&self.key(r)).map(Vec::as_slice)
    }

    /// The context a local is bound to.
    pub fn ctx_local(&self, r: js_ast::Ref) -> Option<&str> {
        self.ctx_locals.get(&self.key(r)).map(String::as_str)
    }

    /// A `context.field` read: remembered so the component declares the hidden prop.
    pub fn note_ctx_field(&self, context: &str, field: &str) {
        let mut f = self.ctx_fields.borrow_mut();
        if !f.iter().any(|(c, n)| c == context && n == field) {
            f.push((context.to_string(), field.to_string()));
        }
    }

    pub fn note_ctx_scoped(&self, context: &str) {
        let mut v = self.ctx_scoped.borrow_mut();
        if !v.iter().any(|c| c == context) {
            v.push(context.to_string());
        }
    }

    pub fn ctx_scoped(&self) -> Vec<String> {
        self.ctx_scoped.borrow().clone()
    }

    /// W1d PR 2: `props.__scopeX` of the non-destructured props parameter: the component's own scope pass-through.
    pub fn is_scope_prop_member(&self, e: &js_ast::Expr) -> bool {
        match &e.data {
            js_ast::expr::Data::EDot(d) => {
                d.name.slice().starts_with(b"__scope")
                    && matches!(&d.target.data, js_ast::expr::Data::EIdentifier(t)
                        if self.props_ident == Some(self.key(t.ref_)))
            }
            _ => false,
        }
    }

    /// W1d PR 3: `const alias = rest` (the `...rest` object itself, e.g. Radix's `const singleProps = toggleGroupProps`):
    /// the alias reads as the rest object.
    pub fn alias_rest(&self, r: js_ast::Ref) {
        self.rest_aliases.borrow_mut().insert(self.key(r));
    }

    pub fn bind_scope_token(&self, r: js_ast::Ref) {
        self.scope_tokens.borrow_mut().insert(self.key(r));
    }

    pub fn is_scope_token(&self, r: js_ast::Ref) -> bool {
        self.scope_tokens.borrow().contains(&self.key(r))
    }

    /// The fields read, grouped by context (first-use order).
    pub fn ctx_uses(&self) -> Vec<crate::ir::CtxUse> {
        let mut out: Vec<crate::ir::CtxUse> = Vec::new();
        for (c, n) in self.ctx_fields.borrow().iter() {
            match out.iter_mut().find(|u| &u.context == c) {
                Some(u) => u.fields.push(n.clone()),
                None => out.push(crate::ir::CtxUse {
                    context: c.clone(),
                    fields: vec![n.clone()],
                }),
            }
        }
        out
    }

    /// Symbol index of `r` after following links (merged declarations).
    fn key(&self, r: js_ast::Ref) -> u32 {
        let mut idx = r.inner_index();
        for _ in 0..64 {
            let Some(sym) = self.symbols.get(idx as usize) else {
                break;
            };
            if !sym.has_link() {
                break;
            }
            let next = sym.link.get();
            if next.source_index() != r.source_index() {
                break;
            }
            idx = next.inner_index();
        }
        idx
    }

    pub fn name(&self, r: js_ast::Ref) -> String {
        if let Some(a) = self.aliases.get(&self.key(r)) {
            return a.print.clone();
        }
        self.symbols
            .get(self.key(r) as usize)
            .map(|s| String::from_utf8_lossy(s.original_name.slice()).into_owned())
            .unwrap_or_default()
    }

    pub fn kind_of(&self, r: js_ast::Ref) -> (String, IdentKind) {
        let k = self.key(r);
        if let Some((name, kind)) = self.aliases.get(&k).and_then(|a| a.kind.clone()) {
            return (name, kind);
        }
        if let Some(prop) = self.props.get(&k) {
            return (prop.clone(), IdentKind::Prop);
        }
        // The whole (non-destructured) props object: the root `*` (F20). A capture of the rest
        // object reads it too (a superset: the deps cover every prop); code that is printed as
        // written never sees it (the reader falls back first, `Reader::rest_escapes`).
        if self.props_ident == Some(k)
            || self.rest == Some(k)
            || self.rest_aliases.borrow().contains(&k)
        {
            return ("*".into(), IdentKind::Prop);
        }
        let name = self.name(r);
        let kind = if self.state.contains(&k) {
            IdentKind::State
        } else if self.setters.contains(&k) {
            IdentKind::Setter
        } else if let Some((handle, key)) = self.stores.get(&k) {
            IdentKind::Store {
                handle: handle.clone(),
                key: key.clone(),
            }
        } else if self.loop_bindings.contains(&k) {
            IdentKind::LoopBinding
        } else if let Some((source, imported)) = self.imports.get(&k) {
            IdentKind::Import {
                source: source.clone(),
                imported: imported.clone(),
            }
        } else {
            match self.symbols.get(k as usize).map(|s| s.kind) {
                Some(js_ast::symbol::Kind::Unbound) => IdentKind::Global,
                Some(_) => IdentKind::Local,
                None => IdentKind::Unknown,
            }
        };
        (name, kind)
    }

    /// `r` is the non-destructured props parameter, so `r.x` reads prop `x`.
    pub fn is_props_ident(&self, r: js_ast::Ref) -> bool {
        self.props_ident == Some(self.key(r))
    }

    /// `r` is the `...rest` binding of the props pattern.
    /// The whole (non-destructured) props parameter.
    pub fn is_whole_props(&self, r: js_ast::Ref) -> bool {
        self.props_ident.is_some() && self.props_ident == Some(self.key(r))
    }

    pub fn is_rest(&self, r: js_ast::Ref) -> bool {
        self.rest.is_some()
            && (self.rest == Some(self.key(r)) || self.rest_aliases.borrow().contains(&self.key(r)))
    }

    /// The keys the props pattern names (what `...rest` leaves out).
    pub fn named_props(&self) -> &[String] {
        &self.named_props
    }

    /// Import binding of `r`, if any: (module path, imported name).
    /// F614: `r` names a global (no declaration or import in the module binds it).
    pub fn is_unbound(&self, r: js_ast::Ref) -> bool {
        self.symbols
            .get(self.key(r) as usize)
            .is_some_and(|s| s.kind == js_ast::symbol::Kind::Unbound)
    }

    pub fn import_of(&self, r: js_ast::Ref) -> Option<(&str, &str)> {
        self.imports
            .get(&self.key(r))
            .map(|(s, i)| (s.as_str(), i.as_str()))
    }

    /// `r` is the polymorphic tag local of the component (R34.28).
    pub fn set_poly(&mut self, r: js_ast::Ref, tag: PolyTag) {
        let k = self.key(r);
        self.poly.insert(k, tag);
    }

    /// The polymorphic tag `r` names, if it is the component's `Comp`.
    pub fn poly_of(&self, r: js_ast::Ref) -> Option<&PolyTag> {
        self.poly.get(&self.key(r))
    }

    pub fn mark_state(&mut self, r: js_ast::Ref) {
        let k = self.key(r);
        self.state.insert(k);
    }

    pub fn mark_snapshot_ref(&mut self, r: js_ast::Ref) {
        let k = self.key(r);
        self.snapshot_refs.insert(k);
        self.state.insert(k);
    }

    pub fn mark_sink_ref(&mut self, r: js_ast::Ref) {
        let k = self.key(r);
        self.sink_refs.insert(k);
    }

    pub fn is_sink_ref(&self, r: js_ast::Ref) -> bool {
        self.sink_refs.contains(&self.key(r))
    }

    pub fn is_snapshot_ref(&self, r: js_ast::Ref) -> bool {
        self.snapshot_refs.contains(&self.key(r))
    }

    /// `r` is not a state after all (`hooks.rs`, `drop_inert_id_effects`: the state is a plain id).
    pub fn unmark_state(&mut self, r: js_ast::Ref) {
        let k = self.key(r);
        self.state.remove(&k);
    }

    pub fn unmark_setter(&mut self, r: js_ast::Ref) {
        let k = self.key(r);
        self.setters.remove(&k);
    }

    pub fn mark_setter(&mut self, r: js_ast::Ref) {
        let k = self.key(r);
        self.setters.insert(k);
    }

    /// `r` is bound by `useStore(handle)`: the view (`key == None`) or one destructured key.
    pub fn mark_store(&mut self, r: js_ast::Ref, handle: String, key: Option<String>) {
        let k = self.key(r);
        self.stores.insert(k, (handle, key));
    }

    /// The handle of the store view `r` (`s` of `const s = useStore(h)`), if it is one.
    pub fn store_view(&self, r: js_ast::Ref) -> Option<&str> {
        let k = self.key(r);
        if let Some(Alias {
            kind: Some((_, IdentKind::Store { handle, key: None })),
            ..
        }) = self.aliases.get(&k)
        {
            return Some(handle.as_str());
        }
        match self.stores.get(&k) {
            Some((handle, None)) => Some(handle.as_str()),
            _ => None,
        }
    }

    pub fn mark_loop_binding(&mut self, r: js_ast::Ref) {
        let k = self.key(r);
        self.loop_bindings.insert(k);
    }

    pub fn unmark_loop_binding(&mut self, r: js_ast::Ref) {
        let k = self.key(r);
        self.loop_bindings.remove(&k);
    }

    /// `r` names the JSX `Fragment`: the parser's generated runtime binding, or
    /// `Fragment` imported from `react` by the author.
    pub fn is_fragment(&self, r: js_ast::Ref) -> bool {
        if let Some((source, imported)) = self.import_of(r) {
            return imported == "Fragment" && source.starts_with("react");
        }
        let k = self.key(r);
        self.jsx_runtime.contains(&k)
            && self
                .symbols
                .get(k as usize)
                .is_some_and(|s| s.original_name.slice().starts_with(b"Fragment"))
    }

    /// `r` is a binding the parser generated for the JSX runtime (`jsx_*`,
    /// `jsxs_*`, `Fragment_*`): never a capture or a dependency.
    pub fn is_jsx_runtime(&self, r: js_ast::Ref) -> bool {
        self.jsx_runtime.contains(&self.key(r))
    }

    /// F562 D1: `r` reads as `b.expr` and prints as `b.text` until [`Self::unbind_expr`].
    pub fn bind_expr(&mut self, r: js_ast::Ref, b: Bound) {
        let k = self.key(r);
        self.printed.insert(k, b.text.clone());
        self.bound.insert(k, b);
    }

    /// F623: `r` is a body const that holds markup, read only as a child.
    pub fn bind_markup_const(&mut self, r: js_ast::Ref, c: MarkupConst) {
        self.markup_consts.insert(self.key(r), c);
    }

    pub fn markup_const(&self, r: js_ast::Ref) -> Option<&MarkupConst> {
        if self.markup_consts.is_empty() {
            return None;
        }
        self.markup_consts.get(&self.key(r))
    }

    /// F623: the read of the markup const `r` at `at` was read in place.
    pub fn note_markup_read(&self, r: js_ast::Ref, at: i32) {
        self.markup_inlined.borrow_mut().push((self.key(r), at));
    }

    pub fn markup_mark(&self) -> usize {
        self.markup_inlined.borrow().len()
    }

    /// Forgets the reads noted since `mark`: what read them was dropped.
    pub fn markup_rollback(&self, mark: usize) {
        self.markup_inlined.borrow_mut().truncate(mark);
    }

    /// F623: the first markup const with a read that was not read in place, or read by code printed as written (name,
    /// location). The consts are this component's: the table is emptied, so the next component starts clean.
    pub fn markup_const_problem(&mut self) -> Option<(String, u32)> {
        let consts = std::mem::take(&mut self.markup_consts);
        let done = std::mem::take(&mut *self.markup_inlined.borrow_mut());
        let escape = self.markup_escape.take();
        let mut bad: Vec<(u32, String)> = consts
            .iter()
            .filter(|(k, c)| c.reads.iter().any(|at| !done.contains(&(**k, *at))))
            .map(|(_, c)| (c.loc, c.name.clone()))
            .collect();
        bad.sort();
        bad.into_iter()
            .next()
            .map(|(loc, name)| (name, loc))
            .or(escape.map(|loc| ("a const".to_string(), loc)))
    }

    /// The expression `r` is bound to, if any.
    pub fn bound(&self, r: js_ast::Ref) -> Option<&Bound> {
        if self.bound.is_empty() {
            return None;
        }
        self.bound.get(&self.key(r))
    }

    /// F562 D4: records the first read of a bound name that would change meaning (`bound_problem`).
    pub fn note_bound_problem(&self, loc: u32, why: String, depth: usize) {
        let mut p = self.bound_problem.borrow_mut();
        if p.is_none() {
            *p = Some((loc, why, depth));
        }
    }

    pub fn unbind_expr(&mut self, r: js_ast::Ref) {
        let k = self.key(r);
        if self.bound.remove(&k).is_some() {
            match self.aliases.get(&k) {
                Some(a) => {
                    self.printed.insert(k, a.print.clone());
                }
                None => {
                    self.printed.remove(&k);
                }
            }
        }
    }

    /// Renames `r` (G3): it prints as `alias.print`, and reads as `alias.kind` when set.
    pub fn set_alias(&mut self, r: js_ast::Ref, alias: Alias) {
        let k = self.key(r);
        self.printed.insert(k, alias.print.clone());
        self.aliases.insert(k, alias);
    }

    /// The renamed symbols as the printer needs them.
    pub fn print_aliases(&self) -> &Aliases {
        &self.printed
    }

    /// Every symbol name the module declares or references, as spelled in the source.
    pub fn spellings(&self) -> impl Iterator<Item = String> + '_ {
        self.symbols
            .iter()
            .map(|s| String::from_utf8_lossy(s.original_name.slice()).into_owned())
    }

    /// Whether any symbol of the module, or a name a symbol prints as (G3), is spelled `name`: a
    /// generated name must not be one (F147).
    pub fn spells(&self, name: &str) -> bool {
        self.printed.values().any(|p| p == name)
            || self
                .symbols
                .iter()
                .any(|s| s.original_name.slice() == name.as_bytes())
    }

    /// Every name the module itself declares (imports, module and nested bindings), as spelled:
    /// the module's symbols except the unbound ones (globals).
    pub fn declared_spellings(&self) -> impl Iterator<Item = String> + '_ {
        self.symbols
            .iter()
            .filter(|s| s.kind != js_ast::symbol::Kind::Unbound)
            .map(|s| String::from_utf8_lossy(s.original_name.slice()).into_owned())
    }

    /// Same symbol, links followed.
    pub fn same(&self, a: js_ast::Ref, b: js_ast::Ref) -> bool {
        a.source_index() == b.source_index() && self.key(a) == self.key(b)
    }
}

/// Every identifier a binding pattern declares, in source order.
pub fn binding_refs(b: &js_ast::Binding, out: &mut Vec<js_ast::Ref>) {
    match b.data {
        B::BIdentifier(id) => out.push(id.r#ref),
        B::BArray(arr) => {
            for item in arr.items() {
                binding_refs(&item.binding, out);
            }
        }
        B::BObject(obj) => {
            for p in obj.properties() {
                binding_refs(&p.value, out);
            }
        }
        B::BMissing(_) => {}
    }
}

/// The symbol an identifier expression names (an import binding included).
pub fn ident_ref(e: &js_ast::Expr) -> Option<js_ast::Ref> {
    match &e.data {
        E::EIdentifier(id) => Some(id.ref_),
        E::EImportIdentifier(id) => Some(id.ref_),
        _ => None,
    }
}

/// An initialiser built of literals, plain-keyed object and array literals, other names and member reads: what
/// the folder can read (it checks every name itself, so this only keeps calls and functions out of the map).
fn literal_shape(e: &js_ast::Expr, depth: u32) -> bool {
    use js_ast::expr::Data as E;
    if depth > 8 {
        return false;
    }
    match &e.data {
        E::ENumber(_) | E::EString(_) | E::EBoolean(_) | E::ENull(_) | E::EUndefined(_) => true,
        E::EIdentifier(_) => true,
        E::EDot(d) => literal_shape(&d.target, depth + 1),
        E::EArray(a) => a.items.iter().all(|i| literal_shape(i, depth + 1)),
        E::EObject(o) => o.properties.iter().all(|p| {
            !p.flags.contains(js_ast::flags::Property::IsSpread)
                && p.key
                    .as_ref()
                    .is_some_and(|k| matches!(&k.data, E::EString(_)))
                && p.value
                    .as_ref()
                    .is_some_and(|v| literal_shape(v, depth + 1))
        }),
        _ => false,
    }
}

/// `loop`, `range`, `namespace`, `caller` and `self` are names the template itself binds or calls (a loop variable,
/// `Array.from` lowers to `range(...)`). A prop of that name is read as `_props.<name>` in the standalone template, so it
/// cannot shadow them (R34.142, the roving group's `loop`).
pub const TEMPLATE_OWN: &[&str] = &["loop", "range", "namespace", "caller", "self"];

/// F423: names a component local (a state cell, a list item or index) must not take as a template variable.
/// `set`/`for` refuse the first group outright (`cannot assign to reserved variable name`, so `brust start` fails
/// for the whole app), or the name reads as a literal or an operator (`none`, `not`); the template's own names
/// (`TEMPLATE_OWN`) and the global functions `brust-jinja` registers would be shadowed by a variable of that name.
/// The lowering prints such a local under a mangled name (`_loop`); the chunk and the jobs keep the JS name.
/// `jinja_reserved_covers_every_global_function` in `tests/jinja_reserved_locals.rs` keeps the function names current.
pub const JINJA_RESERVED_LOCALS: &[&str] = &[
    // rejected by `set`/`for`, or a literal in an expression
    "true",
    "false",
    "none",
    "True",
    "False",
    "None",
    "loop",
    "self",
    // operators and keywords the expression parser reads before a variable
    "and",
    "or",
    "not",
    "in",
    "is",
    "if",
    "else",
    // the template's own names
    "range",
    "namespace",
    "caller",
    "dict",
    "debug",
    // the global functions brust-jinja registers
    "spread_attrs",
    "spread_attrs_control",
    "spread_control_value",
    "spread_children",
    "spread_get",
    "spread_merge",
    "obj_assign",
    "obj_lit",
    "class_join",
    "css_decls",
    "css_attr",
    // R4 (F519): the runtime component slot `<Dynamic>` prints
    "brust_dynamic",
    "recursion_limit",
];

/// Why a prop named `name` cannot be a plain template variable, as `(code, what)`; `None` = it can. A key that is not
/// an identifier prints as an expression (`data-x` reads as a subtraction); a jinja keyword is a syntax error or the
/// wrong value. The template's own names (`TEMPLATE_OWN`) are fine: they print through `_props`.
pub fn template_name_problem(name: &str) -> Option<(&'static str, &'static str)> {
    const KEYWORDS: &[&str] = &[
        "true", "false", "none", "True", "False", "None", "and", "or", "not", "in", "is", "if",
        "else",
    ];
    if name.starts_with("__ctx_") {
        return Some((
            "context-shape",
            "uses the `__ctx_` prefix, which brust reserves for context values",
        ));
    }
    let mut cs = name.chars();
    let ident = cs
        .next()
        .is_some_and(|c| c.is_ascii_alphabetic() || c == '_')
        && cs.all(|c| c.is_ascii_alphanumeric() || c == '_');
    if !ident {
        Some((
            "prop-quoted-key",
            "is not a plain identifier, so it cannot name a template variable",
        ))
    } else if KEYWORDS.contains(&name) {
        Some((
            "prop-jinja-name",
            "is a keyword of the server template language, so it cannot name a template variable",
        ))
    } else {
        None
    }
}
