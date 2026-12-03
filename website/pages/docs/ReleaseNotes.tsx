// Release notes — what each published version changed, newest first. One section per version; adding a release is one new section.
// Every entry names its source (a PR or a file) in a comment beside it. Versions before alpha.6 are one line each, taken from the tag
// annotations and the merged pull requests between the tags, nothing more.
import CodeBlock from '../../components/CodeBlock'
import Lead from '../../components/docs/Lead'
import { type CodeBlockData, codeBlock } from '../../lib/highlight'
import type { TocItem } from '../../lib/nav'

export interface ReleaseNotesData {
  toc: TocItem[]
  blocks: Record<'refusal' | 'tierError' | 'budgetError', CodeBlockData>
}

// observed: the refusal printed when brust starts a build with manifest version 2 (Dew, task per-instance-jobs)
// observed: the error packages/brust/test/tiers.test.ts asserts, on packages/brust/test/fixtures/tiers with [tiers.max] "components/views/**" = "static"
const TIER_ERROR =
  '$ brust build\nerror tier components/views/Counter.tsx:4:1 Counter compiles to native; [tiers.max] "components/views/**" allows static\n  state `count` is set (line 4)\n  an event handler (line 6)'

// observed: `brust build` run on a host with an app of two pages, one of 1.2 MB, and [build] template_max_bytes = 1000000 (the id is the hash of that app)
const BUDGET_ERROR =
  '$ brust build\nerror template-size page_6879790b.jinja is 1200068 bytes (1.1 MB), over [build] template_max_bytes = 1000000 (Page.tsx)\na template grows with what a page inlines; see https://brust.dev/docs/cli#large-templates'

const REFUSAL = '[brust] manifest: manifest version 2 unsupported (want 3): rebuild the app with this brust version'

export async function releaseNotesLoader(): Promise<ReleaseNotesData> {
  return {
    toc: [
      { id: 'alpha-68', title: '2.0.0-alpha.68' },
      { id: 'alpha-67', title: '2.0.0-alpha.67' },
      { id: 'alpha-66', title: '2.0.0-alpha.66' },
      { id: 'alpha-65', title: '2.0.0-alpha.65' },
      { id: 'alpha-64', title: '2.0.0-alpha.64' },
      { id: 'alpha-63', title: '2.0.0-alpha.63' },
      { id: 'alpha-62', title: '2.0.0-alpha.62' },
      { id: 'alpha-61', title: '2.0.0-alpha.61' },
      { id: 'alpha-60', title: '2.0.0-alpha.60' },
      { id: 'alpha-59', title: '2.0.0-alpha.59' },
      { id: 'alpha-58', title: '2.0.0-alpha.58' },
      { id: 'alpha-57', title: '2.0.0-alpha.57' },
      { id: 'alpha-56', title: '2.0.0-alpha.56' },
      { id: 'alpha-55', title: '2.0.0-alpha.55' },
      { id: 'alpha-54', title: '2.0.0-alpha.54' },
      { id: 'alpha-53', title: '2.0.0-alpha.53' },
      { id: 'alpha-52', title: '2.0.0-alpha.52' },
      { id: 'alpha-51', title: '2.0.0-alpha.51' },
      { id: 'alpha-50', title: '2.0.0-alpha.50' },
      { id: 'alpha-49', title: '2.0.0-alpha.49' },
      { id: 'alpha-48', title: '2.0.0-alpha.48' },
      { id: 'alpha-47', title: '2.0.0-alpha.47' },
      { id: 'alpha-46', title: '2.0.0-alpha.46' },
      { id: 'alpha-45', title: '2.0.0-alpha.45' },
      { id: 'alpha-44', title: '2.0.0-alpha.44' },
      { id: 'alpha-43', title: '2.0.0-alpha.43' },
      { id: 'alpha-42', title: '2.0.0-alpha.42' },
      { id: 'alpha-41', title: '2.0.0-alpha.41' },
      { id: 'alpha-40', title: '2.0.0-alpha.40' },
      { id: 'alpha-39', title: '2.0.0-alpha.39' },
      { id: 'alpha-38', title: '2.0.0-alpha.38' },
      { id: 'alpha-37', title: '2.0.0-alpha.37' },
      { id: 'alpha-36', title: '2.0.0-alpha.36' },
      { id: 'alpha-35', title: '2.0.0-alpha.35' },
      { id: 'alpha-34', title: '2.0.0-alpha.34' },
      { id: 'alpha-33', title: '2.0.0-alpha.33' },
      { id: 'alpha-32', title: '2.0.0-alpha.32' },
      { id: 'alpha-31', title: '2.0.0-alpha.31' },
      { id: 'alpha-30', title: '2.0.0-alpha.30' },
      { id: 'alpha-29', title: '2.0.0-alpha.29' },
      { id: 'alpha-28', title: '2.0.0-alpha.28' },
      { id: 'alpha-27', title: '2.0.0-alpha.27' },
      { id: 'alpha-26', title: '2.0.0-alpha.26' },
      { id: 'alpha-25', title: '2.0.0-alpha.25' },
      { id: 'alpha-24', title: '2.0.0-alpha.24' },
      { id: 'alpha-23', title: '2.0.0-alpha.23' },
      { id: 'alpha-22', title: '2.0.0-alpha.22' },
      { id: 'alpha-21', title: '2.0.0-alpha.21' },
      { id: 'alpha-20', title: '2.0.0-alpha.20' },
      { id: 'alpha-19', title: '2.0.0-alpha.19' },
      { id: 'alpha-18', title: '2.0.0-alpha.18' },
      { id: 'alpha-17', title: '2.0.0-alpha.17' },
      { id: 'alpha-16', title: '2.0.0-alpha.16' },
      { id: 'alpha-15', title: '2.0.0-alpha.15' },
      { id: 'alpha-14', title: '2.0.0-alpha.14' },
      { id: 'alpha-13', title: '2.0.0-alpha.13' },
      { id: 'alpha-12', title: '2.0.0-alpha.12' },
      { id: 'alpha-11', title: '2.0.0-alpha.11' },
      { id: 'alpha-10', title: '2.0.0-alpha.10' },
      { id: 'alpha-9', title: '2.0.0-alpha.9' },
      { id: 'alpha-8', title: '2.0.0-alpha.8' },
      { id: 'alpha-7', title: '2.0.0-alpha.7' },
      { id: 'alpha-6', title: '2.0.0-alpha.6' },
      { id: 'earlier', title: 'Earlier versions' },
    ],
    blocks: { refusal: codeBlock({ lang: 'text', cwd: 'brust start', code: REFUSAL }), tierError: codeBlock({ lang: 'sh', cwd: '~/my-app', code: TIER_ERROR }), budgetError: codeBlock({ lang: 'sh', cwd: '~/my-app', code: BUDGET_ERROR }) },
  }
}

export default function ReleaseNotes({ blocks }: ReleaseNotesData) {
  return (
    <section style={{ display: 'contents' }}>
      <h1>Release notes</h1>
      <Lead>What changed in each published version of brust, newest first. Packages are published under <code>@brust/*</code> with the version shown.</Lead>

      <h2 id="alpha-68">2.0.0-alpha.68 · 3 December 2026</h2>
      {/* source: the pull request merged after v2.0.0-alpha.67: #558 (ledger F626) */}
      <p>This version fixes one crash: brust did not start on Linux x64 machines with a CPU older than Intel Haswell (2013). Upgrade if you build or run on such a machine. Nothing else changed, and no app code needs to change.</p>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #558 (F626); .github/workflows/release.yml (the x86_64-unknown-linux-gnu leg: pinned image, baseline C flags, baseline guard step). Measured on the published addons: alpha.38 has no post-baseline instruction in allocator code, alpha.39 to alpha.67 do; the rebuilt addon has none and loads on a CPU without BMI2. */}
        <li>
          <strong>brust starts again on Linux x64 CPUs without BMI2 (#558).</strong> From <code>2.0.0-alpha.39</code> to <code>2.0.0-alpha.67</code>, every <code>brust</code> command on glibc Linux x64 stopped with <code>Illegal instruction</code> (<code>SIGILL</code>, exit code 132) while loading <code>@brust/native-linux-x64-gnu</code> when the CPU has no BMI2 instructions, for example an Intel CPU older than Haswell. The package was built with a compiler that used those instructions by default. It is now built for the plain x86-64 instruction set, as it was up to <code>2.0.0-alpha.38</code>, and the release build fails if that changes again. The other platform packages are built the same way as before.
        </li>
      </ul>

      <h2 id="alpha-67">2.0.0-alpha.67 · 2 December 2026</h2>
      {/* source: the pull request merged after v2.0.0-alpha.66: #556 (ledger F623, F624) */}
      <p>This version reads four ordinary ways of writing JSX children that used to turn a whole component into a React island. A component that uses them now stays static or native, and its output is the same as React&rsquo;s. Nothing that compiled before compiles to a lower tier.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #556 (F623 S1); crates/brust-compiler/src/analyze/jsx.rs (is_markup, read_child); crates/brust-compiler/tests/markup_shapes.rs; battery rows a-cond-nested-arm, a-list-under-condition (served == React) */}
        <li>
          <strong>The arm of a child condition may be a condition or a list (#556).</strong> <code>{'{icon ?? (item.logo ? <img …/> : <Icon …/>)}'}</code>, <code>{'{a ? a : b ? <X/> : <Y/>}'}</code>, <code>{'{items && items.map(…)}'}</code> and <code>{'{open ? items.map(…) : null}'}</code> are read as markup. Before, each of them made the component render with React (<code>jsx-expression</code>).
        </li>
        {/* source: PR #556 (F623 S2); crates/brust-compiler/src/analyze/jsx.rs (markup_const, markup_const_read); crates/brust-compiler/src/analyze/hooks.rs (read_stmts); crates/brust-compiler/tests/markup_shapes.rs; battery row a-jsx-const-child-body */}
        <li>
          <strong>A <code>const</code> that holds JSX can be used as a child (#556).</strong> <code>{'const content = <>…</>'}</code> in a component body (an element, a fragment, a condition or a list of JSX), read as <code>{'{content}'}</code> in one or several places, is read where it is used. A const that is also passed as a prop, tested, put in an array, or read inside a list whose item hides a name the JSX reads keeps the component rendering with React (<code>jsx-const-child</code>), as before.
        </li>
        {/* source: PR #556 (F623 S3); crates/brust-compiler/src/analyze/jsx.rs (read_list, early_return); crates/brust-compiler/tests/markup_shapes.rs, tests/list_shapes.rs; battery row a-list-block-early-row */}
        <li>
          <strong>A <code>.map</code> callback may return its rows early (#556).</strong> <code>{'if (cond) return <li key={…}/>;'}</code> statements before the last <code>return</code> are the arms of one condition, and the last statement may be <code>return null</code>. An early return with an <code>else</code>, one that returns a value that is not JSX or <code>null</code>, or one that reads a row const declared after it still renders with React (<code>list-shape</code>).
        </li>
        {/* source: PR #556 (F623 S4); crates/brust-compiler/src/analyze/jsx.rs (read_list: guarded, plain_path); crates/brust-compiler/tests/markup_shapes.rs, tests/jsx_reader.rs; battery row a-list-optional-map */}
        <li>
          <strong><code>path?.map(…)</code> is a list (#556).</strong> When what is left of <code>?.map</code> is a plain path (<code>props.items</code>, <code>bar.groups</code>), the list renders when the path is not <code>null</code> or <code>undefined</code>. A longer optional chain (<code>a?.items.map(…)</code>) still renders with React.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #556 (F624); crates/brust-compiler/src/analyze/use_scan.rs (is_data, reads_literal), analyze/jsx.rs, analyze/component.rs (object keys read with estring); crates/brust-compiler/tests/markup_shapes.rs (a_non_ascii_object_key_is_read_as_a_string) */}
        <li>
          <strong>An object key that is not ASCII is compared as the text it is (#556).</strong> The compiler compared such a key (<code>{"{ 'ชื่อ': … }"}</code>) with the names it looks for (<code>__proto__</code>, <code>children</code>, a member name) as raw bytes of another encoding. No wrong output is known from it; a debug build of brust stopped on an assertion there.
        </li>
      </ul>

      <h2 id="alpha-66">2.0.0-alpha.66 · 25 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.65: #552–#554 (ledger F619–F622) */}
      <p>This version makes <code>brust build</code> and the first build of <code>brust dev</code> faster on a large app. On the 771-module app we measured, a development build went from about 57 seconds to about 12.5. What the build writes is the same, byte for byte. A build now takes more memory by default; the item under Changes says how much and how to turn that off.</p>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #554 (F622); packages/brust/src/build/compile.ts (compileApp hands the route files to one native call); crates/brust-napi/src/compile.rs; crates/brust-compiler/tests/compile_pool.rs; website/pages/docs/Cli.tsx (the BRUST_COMPILE_THREADS paragraph). Numbers: the two tables of the PR, Linux x86_64, 12 cores */}
        <li>
          <strong>Pages and layouts compile on up to 4 threads, and a build takes more memory for it (#554).</strong> Until this version the compiler used one core. It now uses up to 4 threads, fewer when the machine has fewer cores or the app fewer route files. Each thread keeps its own copy of the modules it reads, so peak memory of the build rises: in our runs to between 1.4 and 1.65 times that of one thread on the 771-module app (2.76 GB on one thread), and to about 2 times on a 316-module app (1.45 GB on one thread). The memory is returned before bundling starts. If a machine or a CI runner is short of memory, set <code>BRUST_COMPILE_THREADS=1</code>: the build then compiles on one thread with the memory it took before. Any other number sets that many threads; in our runs 8 threads were slower than 4 and took 0.9 GB more. The output is the same at any number, and so is the error a failing build reports.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #552 (F619, F620); crates/brust-compiler/src/parse/mod.rs (read_source, parse_file: one read and one parse of a module per run); crates/brust-compiler/src/parse/run_cache_tests.rs. Numbers: the table of the PR, Linux x86_64, 3 runs each */}
        <li>
          <strong>A build of a large app no longer reads and parses the same modules again and again (#552).</strong> The step that looks for modules written at load time parsed every module on each of its two runs without keeping anything, and each question the compiler asked about an imported module read that file again. On a 771-module app this was most of the build: the two scans took about 10.7 seconds each and each of the three compiles about 10.8. A module is now read and parsed once per run, and what it exports is worked out once. On that app the scans take under 2 seconds each and a compile about 7.2, and the whole development build went from about 57 seconds to about 28.
        </li>
        {/* source: PR #553 (F621); crates/brust-napi/src/compile.rs (openCompilerSession, closeCompilerSession); packages/brust/src/build/index.ts; crates/brust-compiler/tests/compile_session.rs. Numbers: the table of the PR */}
        <li>
          <strong>The compiles of one build share what the first step already parsed (#553).</strong> A build runs the compiler several times, and each run used to start with nothing. They now share one session, so a module that has not changed on disk is not parsed again; a file that changed, appeared or went away between two steps is read again. On the same app each compile dropped from about 7.2 to about 5.9 seconds on one thread, and peak memory stayed within 2% of what it was.
        </li>
        {/* source: PR #552; packages/brust/src/build/index.ts (the BRUST_BUILD_TIMINGS lines) */}
        <li>
          <strong><code>BRUST_BUILD_TIMINGS=1</code> shows where a build spends its time (#552).</strong> With this variable set, <code>brust build</code> prints the time of each stage, now with one line per compile and one for bundling. Without it nothing extra is printed.
        </li>
      </ul>

      <h2 id="alpha-65">2.0.0-alpha.65 · 22 November 2026</h2>
      {/* source: the pull request merged after v2.0.0-alpha.64: #550 (ledger F615) */}
      <p>This version fixes the build refusal that the 2.0.0-alpha.64 notes said was left: a component that branches on a prop the page does not pass, when the prop&rsquo;s default is a constant, builds again. It also changes one thing at build time: a prop default that names a constant another module changes when it loads is no longer taken from the source. Read the item under Upgrading, then the item under Fixed for what is still refused.</p>

      <h3>Upgrading: what you must change</h3>
      <ul>
        {/* source: PR #550 (F615); crates/brust-compiler/src/analyze/names.rs (forget_written_inits: a module constant another module writes is not folded into a prop default); crates/brust-compiler/src/analyze/load_writes.rs (declared_written, declaration_written: a write is followed to the constant that is declared through re-exports, export * and another export name); crates/brust-compiler/src/analyze/passes/tier.rs (check_default_shapes: the prop-default-shape fallback and its text); crates/brust-compiler/tests/omitted_prop_guard.rs (the written-default rows); a throwaway probe run on the 2.0.0-alpha.64 tag and on this version (the cases are listed in the READY note of the task); the PR #550 body (119 of 119 outputs equal) */}
        <li>
          <strong>A prop default that names a constant another module writes when it loads is no longer treated as a constant (#550).</strong> If a component has a default such as <code>side = NO_SIDE</code>, where <code>NO_SIDE</code> is an exported object that another module changes when it loads (<code>NO_SIDE.on = true</code>), until this version the build took the value <code>NO_SIDE</code> has in its source, <code>{'{ on: false }'}</code>, as the default and printed that in the server template (a probe on 2.0.0-alpha.64 shows the default folded to that literal). The server page then showed the declared value, not the value the app has at run time. Now the default is not taken from the source: the component renders with React, its <code>tier</code> in <code>dist/manifest.json</code> reads <code>react</code>, and the build prints <code>prop-default-shape</code> with the text <code>the default of the prop `side` is a name that is not a prop (a module constant, an import or a global), which the server template cannot evaluate</code>. The write is followed through a re-export (<code>{"export { NO_SIDE } from './Side'"}</code>, <code>{"export * from './Side'"}</code>, <code>import</code> then <code>export</code>) and under another export name (<code>export {'{ NS as NO_SIDE }'}</code>). A constant that nothing writes is folded as before, and a default that was not folded before (a call, a <code>let</code>, an import) is unchanged. How to tell whether it touches you: rebuild and look for a new <code>prop-default-shape</code> line, or for a component whose <code>tier</code> changed to <code>react</code>. Most apps see nothing: in the pull request&rsquo;s check, every fixture app, the website and our benchmark app built to the same outputs with and without the change (119 of 119, the manifest and every template).
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #550 (F615); crates/brust-compiler/src/analyze/passes/children.rs (rebase: a condition over a prop the call site omits is evaluated with the prop's default; the refusal text); crates/brust-compiler/tests/omitted_prop_guard.rs (19 shapes) and tests/server/omitted-prop-guard.test.ts (the served page, /off and /on); crates/brust-compiler/src/analyze/passes/tier.rs (the dynamic-in-react text and check_default_shapes); a throwaway probe run on the 2.0.0-alpha.64 tag and on this version (the cases are listed in the READY note of the task); the alpha.64 entry of this page (its second item under Upgrading) */}
        <li>
          <strong>A build no longer stops with <code>dynamic-in-react</code> and <code>its child has a job under a condition the server cannot evaluate per row</code> when the condition reads a prop the page does not pass and the prop&rsquo;s default is a constant (#550).</strong> This is the refusal the notes of 2.0.0-alpha.64 said was left. The shape: a component takes <code>side = NO_SIDE</code> (a literal, or a constant of its module that no other module writes) and branches on <code>side.on</code>; a child in one of the branches has a job on the server, for example a React island; a page renders the component without <code>side</code>, next to a <code>{'<Dynamic>'}</code>. The build now evaluates the condition with the default, the same value the template prints, so the branch the page cannot take never runs its job and the page stays what it was. It holds for a default of <code>false</code> or <code>true</code>, for a default written in the pattern (<code>{'side = { on: false }'}</code>) and for a prop with no default that the condition only tests (<code>{'side ? … : …'}</code>). A page that passes the prop (<code>{'side={props.side}'}</code>) is unchanged. <strong>What is still refused, with the message it gets (the same <code>dynamic-in-react</code> message, with this text inside it):</strong> a member of an omitted prop that has no default (<code>side.on</code> with <code>{'{ items, side }'}</code>) and a prop passed as an inline literal (<code>{'side={{ on: false }}'}</code>) both end with <code>nested-instance … its child has a job under a condition the server cannot evaluate per row</code>; a default the build cannot fold ends with <code>prop-default-shape: the default of the prop `side` is a call outside the subset, which the server template cannot evaluate</code> for a call (<code>side = makeSide()</code>), or <code>is a name that is not a prop (a module constant, an import or a global)</code> for a module <code>let</code>, an import and a constant another module writes. The served test checks a page with a default of <code>on: false</code> and one with <code>on: true</code>: each renders the island once for each row, only in the branch that is live, next to the runtime component.
        </li>
      </ul>

      <h2 id="alpha-64">2.0.0-alpha.64 · 22 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.63: #546 (ledger F608), #547 (F610) and #548 (F614, with the amendment to F610 D5) */}
      <p>This version stops a function that only reads a table from making the table count as written, so a build that 2.0.0-alpha.62 or 2.0.0-alpha.63 refused, or a component they rendered with React for that reason, builds again as it did before. It also takes most of the kept scripts of 2.0.0-alpha.62 back, and it makes every action call cheaper by dropping a copy of the request that nothing read. If you are on 2.0.0-alpha.62 or 2.0.0-alpha.63, read the first three items under Upgrading.</p>

      <h3>Upgrading: what you must change</h3>
      <ul>
        {/* source: PR #548 (F614); crates/brust-compiler/src/analyze/load_writes.rs (writes_of: an import handed as a bare argument to app code; read_only_hands: the callee's summary decides); crates/brust-compiler/tests/load_writes.rs (f614_an_import_handed_to_a_reader_is_not_written, f614_an_import_handed_to_a_writer_or_keeper_is_written); crates/brust-compiler/src/analyze/load_writes.rs (check: the module-written text); crates/brust-compiler/src/analyze/passes/tier.rs (the dynamic-in-react text); packages/brust/test/build-handed-read-only.test.ts and its fixture handed-read-only (the same app code built on the 2.0.0-alpha.63 tag and on this version); the alpha.16 and alpha.62 entries of this page; the task notes of nested-job-shape and build-refusal-bisect */}
        <li>
          <strong>A build that 2.0.0-alpha.62 or 2.0.0-alpha.63 stopped, or a component they rendered with React, because a function only read a table, works again (#548).</strong> If your build stopped with <code>dynamic-in-react</code> and a message that contains <code>its child has a job under a condition the server cannot evaluate per row</code>, or it printed <code>module-written</code> for a component you wrote to be interactive (its <code>tier</code> in <code>dist/manifest.json</code> reads <code>react</code>), this is the cause most apps hit. A module passed a table that another module exports to a function of your own that only reads it, such as a check built on <code>Object.keys</code> and <code>Object.hasOwn</code>, and the build counted that as <em>writing</em> the table. Every export that reads the table was then counted as changed by another module, and an interactive component that reads one of them was rendered with React: its static parent got a job on the server, and where the page renders a component that holds a <code>{'<Dynamic>'}</code> and branches on a prop the page does not pass, the build was refused. Now a table passed to a function of your own is judged by what the function does with it; the next item says exactly what still counts. Rebuild to get this; nothing in your code has to change. The rule itself is older than 2.0.0-alpha.62 (it came with <em>A value another module changes at load time renders like React</em> in 2.0.0-alpha.16). 2.0.0-alpha.62 made a <code>.ts</code> file with a generic arrow readable (see its Fixed item), so a module the build used to skip was scanned and its hand-off counted, which is how an app first met the rule.
        </li>
        {/* source: PR #548 (F614); crates/brust-compiler/src/analyze/load_writes.rs (read_only_hands, free_reaches_no_container; Fns::resolve: a top-level function, by name, from the same module or imported, re-exports followed, a namespace import not); crates/brust-compiler/tests/load_writes.rs (the accepted and refused rows of the two f614 tests); a throwaway probe of 83 small module trees run on the 2.0.0-alpha.63 tag and on this version (the cases are listed in the READY note of the task); the task notes of nested-job-shape (the fixed clone that keeps a condition on an omitted prop); a build of the handed-read-only fixture with its component made a React island by a real write */}
        <li>
          <strong>What still counts as a write when a table is passed to a function, and the error this does not remove (#548).</strong> A table or a list passed as a bare argument to a function is written unless all of these hold. The function is a top-level function of your app: a <code>function</code> declaration, or a <code>const</code> that holds a function or an arrow and is never assigned again, called by its name from its own module or imported by name (a re-export is followed). The call has no spread argument. The table goes to a plain parameter, not a destructured, default or rest one. And the function does nothing with that parameter that could change or keep it. It counts as written when the function assigns into the parameter or one of its members, calls a changing method on it (<code>push</code>, <code>sort</code> and the like) or <code>Object.assign</code> on it, stores it, hands it to a function that does or to a package function, calls itself (also through another function), or returns it or a member of it that is an object or a list, because the caller may then write to the result. Returning a member that is a string or a number is a read. A function that is a method of an object or a class (<code>o.check(T)</code>), one reached through <code>import * as ns</code>, one that is assigned again, and a callee chosen by a condition all still count. A member of a table passed to a function (<code>fmt(T.a)</code>) never counted. <strong>This does not make the error itself impossible.</strong> A component that has a job on the server, such as one rendered as a React island because a module it reads is really written, sitting in a list under a condition on a prop the caller does not pass (in the case we reproduced the component takes its default from a constant of its own module), in a component that also renders a <code>{'<Dynamic>'}</code>, is still refused with the same message. That was not changed in this version. Update for 2.0.0-alpha.65: this refusal is fixed when the prop&rsquo;s default is a constant; the Fixed item of <a href="#alpha-65">2.0.0-alpha.65</a> says what is still refused.
        </li>
        {/* source: PR #547 (F610) and PR #548 (F614, with the amendment to F610 D5); crates/brust-compiler/src/analyze/mentions.rs (the module doc: D2 local constants, D3 operators, D4 calls of top-level functions, the read-only globals; Pos::Method); crates/brust-compiler/src/analyze/load_writes.rs (scan_for: only the modules a browser bundle holds); packages/brust/src/build/bundle.ts (browserModules) and index.ts (the second scan, only when the build has native components); crates/brust-compiler/tests/load_clean.rs (f610_read_only_flows_are_followed, f610_f599_rows_now_accepted, f614_read_only_globals, f614_an_unknown_method_on_a_primitive_member_is_a_read); packages/brust/test/build-browser-set.test.ts; the 2.0.0-alpha.62 entry of this page; a throwaway probe run on the 2.0.0-alpha.63 tag and on this version (the cases are listed in the READY note of the task) */}
        <li>
          <strong>Scripts leave pages again: ordinary read-only code no longer keeps a native component&rsquo;s script on every page (#547, #548).</strong> In <a href="#alpha-62">2.0.0-alpha.62</a> a module that reads an imported table when it loads kept its component&rsquo;s script on the pages of the route as soon as any module of the app did something with that table beyond a short list of reads. This version takes most of that back. It no longer keeps the script when: (a) the code runs only on the server, because only a module that some script the browser loads contains can keep a script, so a loader or an action file that keeps items of a table no longer does, while a module that writes into the table counts wherever it runs; (b) an item or the table is held by a local <code>const</code> (<code>{'const own = TABLE.find((p) => p.key === k)'}</code>, <code>const all = TABLE</code>), which is followed to where it is used; (c) the value passes through <code>??</code>, <code>||</code>, <code>&amp;&amp;</code> or <code>?:</code>, or is tested with <code>if</code>, <code>while</code>, <code>!</code>, <code>typeof</code>, <code>===</code>, <code>!==</code>, <code>== null</code> or <code>!= null</code>; (d) an item or the table goes to a top-level function of your app (the same kind as in the previous item), which is followed into the function: what it does with the parameter, and what it returns of it, is what counts; (e) <code>Object.keys</code>, <code>Object.values</code>, <code>Object.hasOwn</code> and <code>Array.isArray</code> read it, and so does <code>Object.entries</code> of a table whose members are strings or numbers; (f) a method that is not on the list of reads is called on a string, a number or a boolean member (<code>normalize</code>, <code>localeCompare</code>, <code>toFixed</code>), because only a method on an object or a list can change it. Rebuild to get the new lists: the scripts a page carries are decided at build.
        </li>
        {/* source: PR #547 (F610) and PR #548 (F614); crates/brust-compiler/tests/load_clean.rs (f610_every_write_through_a_followed_value_is_refused: 33 refused rows; f614_read_only_globals; f614_an_unknown_method_on_a_primitive_member_is_a_read); crates/brust-compiler/src/analyze/load_writes.rs (scan_for: a dynamic import of a string specifier escapes that module, any other specifier every table); a throwaway probe run on this version (the cases are listed in the READY note of the task); the alpha.62 entry of this page (its list of surprises, which this narrows) */}
        <li>
          <strong>What still keeps a script on every page (#547, #548).</strong> A write through the table, one of its items or a local <code>const</code> or alias that holds one: an assignment, <code>delete</code>, <code>push</code>, <code>sort</code> or another changing method, <code>Object.assign</code>. An item or the table returned from a function, or put in an object or a list that leaves the function (<code>export const FIRST = TABLE[0]</code>, <code>{'() => ({ p: TABLE[0] })'}</code>). An item handed to a package function or to <code>new</code>. A <code>let</code> or <code>var</code> that holds an item that is an object or a list, and a destructuring of an item or of the table (<code>{'const { path } = TABLE[0]'}</code>, <code>const [first] = TABLE</code>). A function passed by name as a callback (<code>TABLE.map(key)</code>). An item used where JavaScript turns it into text or compares it loosely: a template string, <code>{"'' + item"}</code>, <code>item == other</code>. A call of a function that the scan does not follow: a method of an object, a function nested in another function, one reached through <code>import * as ns</code>, a recursive one, one with a spread call or a destructured, default or rest parameter. <code>Object.entries</code> of a table whose members are objects or lists, and an object handed on whole from <code>Object.values</code> (<code>{'Object.values(TABLE).map((p) => p)'}</code>). An <code>import()</code> of the module that holds the table, and an <code>import()</code> whose specifier is not a string literal, which keeps every table, in a module the browser loads. To see which components still send their script, rebuild and open <code>dist/manifest.json</code>: a native component whose record has no <code>hosts</code> always sends it, as under 2.0.0-alpha.62.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #548 (F614); see the first item under Upgrading of this version */}
        <li>
          <strong>A build no longer stops with <code>dynamic-in-react</code> because a function only reads a table (#548).</strong> The first two items under Upgrading say what changed, what still counts as a write and which refusal of the same message remains. Update for 2.0.0-alpha.65: that refusal is fixed for a prop with a constant default; see <a href="#alpha-65">2.0.0-alpha.65</a>.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #546 (F608); crates/brust-core/src/protocol.rs (FetchRequest: method, url, headers, body); crates/brust-server/tests/actions.rs (the_fetch_call_carries_exactly_four_keys); packages/brust/src/actions-bridge.ts (toRequest reads only those four); the PR #546 table (6 back-to-back pairs per row, 4 workers on 4 logical CPUs, 120 connections at once) */}
        <li>
          <strong>An action call costs less CPU because the server no longer sends the worker a second copy of the request (#546).</strong> Every action call carried the method, the URL, the headers as an object, the parsed cookies and the query a second time, and nothing read them: the worker builds the <code>Request</code> your handler receives from the method, the URL, the headers and the body, and still does, so a handler sees the same <code>Request</code>. Loaders, jobs and runtime components keep what they were given. Measured once, on our benchmark app (6 paired runs of the previous build and this one, 4 workers on 4 CPUs, 120 connections at once): CPU per request fell by a paired median of 1.09 µs from 26.05 µs, about 4%, for an action that answers a page of 1,976 bytes (lower in 6 of 6 pairs), and by 1.64 µs from 28.58 µs, about 6%, for an action read (lower in 4 of 6 pairs); requests per second were 1.04 and 1.07 times as high. A cached page and a page rendered on every request make no such call, and their differences (0.05 µs lower and 0.36 µs higher) are within the noise of the run. One app on one machine, not a promise.
        </li>
      </ul>

      <h2 id="alpha-63">2.0.0-alpha.63 · 22 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.62: #541 (ledger F604) and #543 (F605); #544 (F606) is a fix to #541 made before any release, so it has no entry of its own */}
      <p>This version makes every call from the server to its JavaScript workers cheaper, and builds an action&rsquo;s reply with less work. Nothing in an app changes. Two log lines are worth knowing: one for a worker that exits while it is answering, and one new warning for calls a worker never finishes.</p>

      <h3>Upgrading: what you must change</h3>
      <ul>
        {/* source: PR #541 (F604); crates/brust-server/src/dispatch.rs (send_by_cell: the Closed outcome is the rejected call "worker exited mid-call"); crates/brust-core/src/host.rs (CallError::Rejected prints as "worker rejected: …"); crates/brust-core/src/actions.rs and pipeline.rs (the "action call failed", "loader call failed" and "jobs call failed" lines print the error); packages/brust/test/worker-exit.test.ts (the answer is a 500 long before the call deadline) */}
        <li>
          <strong>Nothing to change: a worker that exits in the middle of a call is logged as <code>worker exited mid-call</code> (#541).</strong> The request that was waiting for it still gets a 500 at once, not after the call deadline, and the log line for the failed call (<code>action call failed</code>, <code>loader call failed</code> or <code>jobs call failed</code>) carries <code>worker rejected: worker exited mid-call</code> as its error.
        </li>
        {/* source: PR #541 (F604) and PR #544 (F606, the final form of the warning); crates/brust-server/src/pool.rs (warn_stale_abandoned, STALE_ABANDONED, STALE_WARN_EVERY: the text and its fields) and crates/brust-server/src/call_cell.rs (the abandoned state: the slot stays claimed until the worker answers or exits) */}
        <li>
          <strong>Nothing to change: a new warning when a worker has not finished calls that were given up for more than 10 seconds (#541).</strong> It reads <code>N of K slots have held a call for more than 10 s after its caller gave up; the worker has not finished them</code> and carries the fields <code>worker_id</code>, <code>stale</code>, <code>slots</code> and <code>oldest_s</code> (the age in seconds of the oldest). It appears at most once a minute for each worker. It means that a handler is still running, or never returns, for requests whose client has already gone, and that each such slot stays out of use until the handler answers or the worker exits. The line does not name the route. A burst of clients disconnecting does not trigger it: the worker finishes those calls at once, and the warning counts only calls still unfinished after 10 seconds.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #541 (F604); crates/brust-server/src/call_cell.rs (the completion cell of each worker slot) and crates/brust-napi/src/server.rs (CALL_WRAPPER: one native call, callDone, completes a call); the PR #541 table (median of 12 paired runs of the previous build and this one, per cell, 8 workers); the task notes of call-done (the review rounds and the paired table); tests/server/call-done.test.ts (2,000 requests at 32 at a time, every fifth client giving up mid-call) */}
        <li>
          <strong>A call from the server to a JavaScript worker costs less CPU and makes less garbage (#541).</strong> Before, every call to a worker (a loader, an action, the values a component computes on the server) turned the handler&rsquo;s promise into a Rust future, which made two native functions, two wrappers and two derived promises to learn that the call had finished. Now the worker reports that a call is finished with one native call into a cell that each worker slot reuses, so nothing is allocated for it. Measured once, on our benchmark app with 8 workers (the median of 12 paired runs of the previous build and this one; actions at 8 and at 120 connections at once, pages at 120): CPU per request was 12% to 13% lower for an action read and 10% to 13% lower for an action write, with the JavaScript threads 18% to 21% lower; 13% lower for a page with a React island; 8% lower for a small page rendered on every request; and unchanged, within 1%, for a page that renders a long list, because its cost is the render. Requests per second for actions were 1.13 to 1.20 times as high. Requests per second moved more between runs than CPU per request did, so read the CPU figures. Pages served from the page cache and static pages make no worker call and gain nothing: the control cell read 1.000. One app on one machine, not a promise. <strong>Why a late answer cannot land in another request&rsquo;s reply:</strong> a request whose client went away keeps its worker slot until the worker reports back or exits, and a report for any other call is ignored, so the slot is never handed to a new request while the worker may still write to it. The served test sends 2,000 requests, 32 at a time, with every fifth client giving up within a few milliseconds, and checks that every answer carries the marker of its own request and that nothing hangs. A slot that stays held is what the warning under Upgrading reports.
        </li>
        {/* source: PR #543 (F605); packages/brust/src/actions-bridge.ts (writeReply: the reply meta is built once); packages/brust/test/actions-reply-frame.test.ts (6,000 generated replies compared with the previous path); the PR #543 table (12 pairs per cell, 8 workers) */}
        <li>
          <strong>An action&rsquo;s reply headers are built once instead of twice (#543).</strong> The status and headers of an action&rsquo;s reply were turned into JSON twice, once to measure them and once to send them. Now one copy does both. The bytes sent are the same: a test compares 6,000 generated replies (up to 40 headers each, with repeated and non-ASCII values, and bodies from empty to over the limit) with the previous path and finds the same frame, the same return value and the same log lines. Measured the same way, CPU per request was 2% lower for an action read and 4% to 6% lower for an action write. The control, a cached page, read 1% lower, which is the noise of the measurement.
        </li>
      </ul>

      <h2 id="alpha-62">2.0.0-alpha.62 · 22 November 2026</h2>
      {/* source: the pull request merged after v2.0.0-alpha.61: #539 (ledger F599) */}
      <p>This version lets a native component&rsquo;s script be left out of more pages: a module that only <em>reads</em> data another of your modules exports, such as a member of an imported table, no longer keeps the script on every page. In exchange, the data has to be read and nothing else: if any module of your app hands it on or writes to it, the modules that read it keep their scripts again. Read the first item under Upgrading, then the rule under New.</p>

      <h3>Upgrading: what you must change</h3>
      <ul>
        {/* source: PR #539 (F599); crates/brust-compiler/src/analyze/mentions.rs (the closed list of safe reads; every other mention of an exported literal anywhere in the build makes it not data); crates/brust-compiler/src/analyze/module_effects.rs (import_data) and load_writes.rs; the alpha.59 entry of this page (the rule this replaces); a throwaway probe of 27 module trees run on the tag of 2.0.0-alpha.61 and on this version (the cases are listed in the READY note of the task) */}
        <li>
          <strong>Nothing breaks, but a script can come back on pages where 2.0.0-alpha.61 left it out (#539).</strong> In 2.0.0-alpha.61 a module that spread, copied or looped over an array another module exports as a literal could drop its component&rsquo;s script from pages that do not draw the component, even when some other module of your app handed that array on. Now the array counts as data only while the whole app only reads it. If a module of your app returns the array or one of its objects, passes it to a function, keeps it in another value or object, re-exports an alias of it, calls <code>Object.keys</code> on it, destructures it, loops over it with <code>forEach</code>, or writes to it (<code>push</code> and the like, also inside a function that only runs later), every module that reads that array when it loads keeps its component&rsquo;s script on every page of the route, as a module that runs code at load does. The pages still work; they carry a script they could have skipped. To see whether this happens to you, rebuild and open <code>dist/manifest.json</code>: a native component whose record has no <code>hosts</code> always sends its script. The build does not say which module keeps it, so look for the handing-on forms above in the modules that import the same table, and read the rule and the ways out under New. Update for 2.0.0-alpha.64: <a href="#alpha-64">that version</a> takes most of this back. A local <code>const</code> that holds the array or an item, a call of a top-level function of your app that only reads it, <code>Object.keys</code> and a few other reads, and modules that only the server runs no longer keep a script; the last two items under Upgrading of 2.0.0-alpha.64 say what does.
        </li>
        {/* source: PR #539 (F599); packages/brust/src/build/manifest.ts (chunkHosts: hosts are written at build); the alpha.58 entry of this page (its first two items under Upgrading) */}
        <li>
          <strong>Rebuild to get this version&rsquo;s lists; the two notes of 2.0.0-alpha.58 apply as they were (#539).</strong> The scripts a page carries are decided at build, so a build made by an earlier version keeps its lists. Code of your own that inserts the markup of a native component the server did not render still needs <code>{'component_scripts = "route"'}</code>, and a package that does work when it is imported still runs only on the pages that carry the scripts of the components importing it.
        </li>
      </ul>

      <h3>New</h3>
      <ul>
        {/* source: PR #539 (F599); crates/brust-compiler/tests/load_clean.rs (the accepted rows: member reads and spreads of an imported object, Math.round(T.a / 3), computed keys, in, the string methods in an inline callback, reads of an imported array); crates/brust-compiler/src/analyze/module_effects.rs (DATA_METHODS, import_data); the Rendering tiers page, section Only the components the page drew */}
        <li>
          <strong>Module code that reads imported data when it loads no longer keeps a component&rsquo;s script on every page (#539).</strong> An app report showed six shapes that only build values from tables another module exports. All of these now count as building values: a member of an imported object (<code>T.a</code>, <code>{'{ ...T.side }'}</code>, <code>Math.round(T.a / 3)</code>); a computed index or key that is itself plain data (<code>R[k]</code>, <code>{'{ [k]: 1 }'}</code>), but never as the target of a call or as a callback; <code>{"'name' in p"}</code>; string, number and array methods that take no function, inside an inline callback (<code>{"ARR.map((p) => p.path.split('/')[1])"}</code>, <code>toLowerCase</code>, <code>startsWith</code>, <code>endsWith</code>, <code>includes</code>, <code>indexOf</code>, <code>trim</code>, <code>padStart</code>, <code>slice</code>, <code>substring</code>, <code>at</code>, <code>charAt</code>, <code>toFixed</code>, <code>toString</code>, <code>join</code>, <code>concat</code>, and <code>replace</code> or <code>replaceAll</code> with two strings); and an imported array read with <code>{'ARR.find((x) => x.k === k)?.k'}</code>, <code>{'ARR.map((x) => x.k)'}</code>, <code>ARR[0].k</code>, <code>{'for (const x of ARR) void x.k'}</code> or <code>ARR.length</code>. <code>replace</code> with a function or a regular expression, <code>localeCompare</code> and anything else not listed still keep the script. The module that exports an array reading it itself (<code>.find</code>, <code>.map</code>, <code>[0]</code>, <code>for…of</code>) no longer counts against it either.
        </li>
        {/* source: PR #539 (F599); crates/brust-compiler/src/analyze/mentions.rs (the safe reads, the free mentions that matter only when they reach an object or an array, the escapes); crates/brust-compiler/tests/load_clean.rs (the refused rows: a returned item, an alias, a stored copy of objects, a write inside a function); the Rendering tiers page; the review notes of the load-clean-2 task (the narrowed rule after three rounds) */}
        <li>
          <strong>The rule: imported data is trusted only when it is a plain literal and the whole app only reads it (#539).</strong> Plain data is an <code>export const</code> of one of your modules whose value is a literal of strings, numbers, booleans, <code>null</code>, arrays and plain objects, with no function, no computed key and no spread in it. Reading it means the forms above. A number or a string taken out of it may go anywhere. Anything else, in any module of the app, makes it not data for every module: assigning into it, <code>sort</code>, <code>push</code> or another method not on the list, handing it or one of its objects to a function, returning it or one of its objects, storing it or one of its objects in another value, <code>import()</code> of its module, or an <code>import * as ns</code> object used other than as <code>ns.name</code>. Then the modules that read it when they load keep their scripts on every page, as before. The likeliest surprises, each with the way out: a helper that returns an item (<code>{'export const find = (k) => ARR.find((x) => x.k === k)'}</code>, <code>export const same = () =&gt; ARR</code>, <code>export const row = ARR[0]</code>) returns an object someone could write to, so return the member you need (<code>ARR[0].k</code>, <code>{'ARR.find((x) => x.k === k)?.k'}</code>); a stored copy of an array of objects (<code>const xs = [...ARR]</code>, a stored <code>ARR.filter(…)</code>) holds the same objects, so store <code>{'ARR.map((x) => x.k)'}</code> instead, since a copy of strings or numbers is fine; <code>Object.keys(T)</code>, a destructuring such as <code>const {'{ a }'} = T</code> or <code>const [first] = ARR</code>, <code>forEach</code>, <code>reduce</code> and an alias such as <code>const a = ARR</code> are not on the list of reads, so read the member where you need it (<code>T.a</code>) or use <code>for…of</code>, <code>map</code>, <code>filter</code> or <code>find</code>. If a table is handed on for a reason you cannot change, keep a literal list in the module that needs it. The build does not print which module keeps a script; <code>dist/manifest.json</code> shows only whether a component has <code>hosts</code>. Measured once, on one larger app (102 native components): nothing changed, and 91 scripts can be left out before and after. The gain is for apps that derive module data from imported tables. Update for 2.0.0-alpha.64: <code>Object.keys</code> (also <code>Object.values</code>, <code>Object.hasOwn</code> and <code>Array.isArray</code>), a local <code>const</code> alias such as <code>const a = ARR</code> and passing the array to a function of your own that only reads it are now reads; returning an item, destructuring, <code>forEach</code> and <code>reduce</code> still keep the script.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #539 (F599); crates/brust-compiler/src/parse/mod.rs (the loader by extension); crates/brust-compiler/tests/load_clean.rs (a generic arrow in a .ts file); the PR body (the false module-written finding of one component of the larger test app) */}
        <li>
          <strong>A generic arrow function in a <code>.ts</code> file, written without a trailing comma, is read as TypeScript (#539).</strong> The compiler parsed every module as TSX, so <code>{'<T>(l: T): T => l'}</code> in a <code>.ts</code> file opened a JSX element and the module was treated as one it could not analyse: its component&rsquo;s script stayed on every page, and one component of our larger test app got a <code>module-written</code> finding it did not deserve, which is gone. <code>.ts</code>, <code>.mts</code> and <code>.cts</code> files now parse as TypeScript, and <code>.tsx</code> files as before.
        </li>
      </ul>

      <h2 id="alpha-61">2.0.0-alpha.61 · 22 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.60: #538 (ledger F585, the rest) and #535 (F601); #539 is not in this version */}
      <p>This version makes a <code>NaN</code>, an <code>Infinity</code> or a <code>bigint</code> in a value the server computes for a component print and compare as in JavaScript, and it spreads the calls from the server to its JavaScript workers over more workers, which makes loaders and actions answer faster on a quiet site at the price of some extra CPU. Read the first two items under Upgrading: a condition on a <code>0n</code>, an <code>Infinity</code> or a <code>NaN</code> in such a value can now take another branch than in 2.0.0-alpha.60.</p>

      <h3>Upgrading: what you must change</h3>
      <ul>
        {/* source: PR #538 (F585); the alpha.60 entry of this page (it said 0n counts as true on the server); crates/brust-jinja/src/bigint.rs (a bigint is falsy only for 0n); packages/brust/src/build/bundle.ts (SLOTS_HELPER: the worker marks the value); crates/brust-jinja/src/ctx.rs (decode_slot); tests/server/job-values.chromium.test.ts (zerobig prints 0 and takes the false branch); the Rendering tiers page, the paragraph on precomputed values */}
        <li>
          <strong>A <code>0n</code> in a value the server computes is now false in a condition, as in JavaScript; 2.0.0-alpha.60 said it counted as true (#538).</strong> If a page tests such a value and relied on the alpha.60 reading, that condition now takes the other branch. This holds for a value a job returns and for each item of an array a job returns. A <code>bigint</code> that sits deeper, as a member of an object, is not marked: it still arrives as its decimal digits, and there <code>0n</code> still reads as true, as in 2.0.0-alpha.60.
        </li>
        {/* source: PR #538 (F585); crates/brust-jinja/tests/js_values.rs and js_values_table.rs (NaN and Infinity are false and true in a test, and print in text, attributes and style); tests/server/job-values.chromium.test.ts (nan, inf, ninf, negzero print as React prints them); crates/brust-jinja/src/ctx.rs; the Rendering tiers page, the paragraph on precomputed values */}
        <li>
          <strong>A <code>NaN</code>, <code>Infinity</code> or <code>-Infinity</code> in such a value now prints and compares as in JavaScript instead of printing nothing (#538).</strong> What you may see change on a page: text that was empty now shows <code>NaN</code>, <code>Infinity</code> or <code>-Infinity</code> (the browser already showed it after hydration), a <code>{'style={{ width: v }}'}</code> now reads <code>width:NaNpx</code>, and a condition on an <code>Infinity</code> now takes the true branch where it used to take the false one (a <code>NaN</code> is false either way). To find the places, look for a value computed on the server from a division or a parse (<code>a / b</code>, <code>Number(text)</code>, <code>parseFloat(text)</code>) that a component prints or tests. This also covers a value a job returns and each item of an array a job returns; deeper in an object, a <code>NaN</code> still arrives as <code>null</code>. Both changes above take effect after you rebuild the app with this version.
        </li>
        {/* source: PR #538 (F585); crates/brust-jinja/src/devwarn.rs (the warning text, one per component, slot and kind; production says nothing); tests/server/job-values-dev.test.ts */}
        <li>
          <strong>New warning in <code>brust dev</code> only; nothing to change (#538).</strong> When a job returns an object, a <code>Date</code>, a <code>Map</code>, a <code>Set</code> or a <code>Promise</code> for a position that prints it (text or an attribute), the dev server logs once for each component, value and kind, for example <code>{'brust dev: component `Card` prints the job value `items` (an object) as text: brust printed "…" (its JSON image); React throws ("Objects are not valid as a React child"). Return a string or a number from the job for that position.'}</code> The text names the component, the value and its kind, and says what React does with it. A built and started app prints the same bytes and logs nothing.
        </li>
        {/* source: PR #535 (F601); crates/brust-server/src/pool.rs (claim_least_busy, SPILL_AT) */}
        <li>
          <strong>Nothing to change for the worker spread (#535).</strong> Its cost in CPU is stated under Changes.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #538 (F585); packages/brust/src/build/bundle.ts (SLOTS_HELPER), crates/brust-jinja/src/ctx.rs (decode_slot), crates/brust-jinja/src/bigint.rs (arithmetic on i128; a result outside it, a bigint mixed with a number, and a zero divisor fail the render as JavaScript throws or cannot print), crates/brust-jinja/tests/js_values_table.rs (2,844 generated cases, expected values computed by JavaScript) and js_values.rs, crates/brust-core/tests/job_values.rs; tests/server/job-values.chromium.test.ts (seven values on a server-computed page and on a page the client re-renders, each against React's own render); tests/server/job-bigint.test.ts; packages/brust/src/handlers.ts (the digits retry of #534 stays for job replies); the task notes of job-values-2 (the review: the input of a separate job arrives as null, as before); the Rendering tiers page */}
        <li>
          <strong>The values a component computes on the server keep <code>NaN</code>, <code>Infinity</code>, <code>-Infinity</code> and <code>bigint</code> as they are in JavaScript (#538).</strong> In 2.0.0-alpha.60 a <code>NaN</code> or <code>Infinity</code> arrived as <code>null</code> and printed nothing, and a <code>bigint</code> arrived as digits that read as true even for <code>0n</code>. Now the worker marks such a value and the server reads it back as what it was, with no new kind of value on the page. Text, attributes, <code>style</code>, the conditions <code>&amp;&amp;</code>, <code>||</code> and <code>??</code>, comparisons and arithmetic give what React gives. The served test checks seven values (<code>NaN</code>, <code>Infinity</code>, <code>-Infinity</code>, <code>-0</code>, <code>10n</code>, <code>0n</code> and <code>42</code>) on a page the server computes and on a page the client re-renders, in text, in an attribute, in a condition, as a prop to a child and as the items of an array, against React&rsquo;s own render, and the page the client re-renders paints the same first and after a state change. A table of 2,844 generated cases compares each template operator and filter with JavaScript. The limits: only a value a job returns and each item of an array a job returns is marked, so a <code>NaN</code> or a <code>bigint</code> as a member of an object keeps the old behaviour; a <code>NaN</code> or <code>Infinity</code> that one precomputed value passes as an input to a separate one still arrives as <code>null</code>; loader data is unchanged, so a <code>bigint</code> in loader data still answers 500; and <code>bigint</code> arithmetic on the server runs on 128-bit integers, so a result beyond 2<sup>127</sup> fails the page where JavaScript would print it. Mixing a <code>bigint</code> with a number in arithmetic, or dividing one by zero, fails the render as it throws in React. Rebuild to get it: the marking is written into the built jobs bundle, so a build made by an earlier version keeps the previous behaviour.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #535 (F601); crates/brust-server/src/pool.rs (claim_least_busy and the comment at SPILL_AT: the policy, the measurements and the known price); the PR #535 table (12 paired runs of the previous build and this one at 8 workers); the task notes of worker-spread (the T table, the confirm run and the review) */}
        <li>
          <strong>Calls from the server to its JavaScript workers are spread over more workers, which costs some CPU at moderate load (#535).</strong> Before, a worker took calls until all its slots were full, so on a quiet site every loader and action ran on one worker thread while the others idled: with 8 workers and 8 calls at once, all of them went to the first. Now a worker takes calls while it has fewer than two in flight, then the next worker is used. Measured once, on our benchmark app with 8 workers and 8 connections at once (12 paired runs of the previous build and this one): requests per second were 1.34 times as high for an action read, 1.40 times for an action write and 1.16 times for a page with a React island, with CPU per request within 3% for the read and the island page and 5% lower for the write. A page that renders a long list gained nothing (1.00 times) and used about 4% more CPU. <strong>The price:</strong> at moderate load the action path uses up to about a fifth more CPU per call, because more worker threads each run part of the time instead of a few staying busy. With 32 calls in flight it used about 16% more CPU per request and answered 1.11 times as many requests per second, so throughput is not lower. With 120 connections at once, which keeps every worker busy, CPU per request was unchanged within the measurement. One app on one machine, not a promise for yours. Nothing changes with <code>--workers 1</code>, for a page served from the page cache or a static page, which make no worker call, or for a client that sends one request at a time, which still uses the first worker.
        </li>
      </ul>

      <h2 id="alpha-60">2.0.0-alpha.60 · 22 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.59: #534 (ledger F585, the reduced form) and #536 (F602) */}
      <p>This version stops a <code>bigint</code> in a value the server computes for a component from failing the whole page with a 500, and makes the server spend less CPU turning <code>{'style={{…}}'}</code> objects into CSS text and hashing layouts. The HTML it sends is the same. Nothing in your app has to change.</p>

      <h3>Upgrading: what you must change</h3>
      <ul>
        {/* source: PR #534 (F585), PR #536 (F602); packages/brust/test/handlers.test.ts and tests/server/job-bigint.test.ts (a reply without a bigint is exactly JSON.stringify); crates/brust-jinja/src/lib.rs and crates/brust-core/src/render.rs (the tests that compare the new code with the previous one: 25,000 generated style objects, 20,000 generated layout cases, 5,000 generated maps with non-string keys) */}
        <li>
          <strong>Nothing to change (#534, #536).</strong> An app that builds and runs on 2.0.0-alpha.59 builds and runs the same on this version. The one thing you may notice is expected: a value the server computes for a component that holds a <code>bigint</code> now prints its digits where it used to answer 500 (see Fixed). The faster rendering changes no output: its tests compare the new code with the previous code on generated inputs.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #534 (F585); packages/brust/src/handlers.ts (toJson: the retry with digits runs only after a plain stringify threw for a bigint, and only for job results), packages/brust/src/worker.ts (jobReply), packages/brust/src/build/cf-entry.ts (the Workers entry passes jobDigits for jobs only); packages/brust/test/handlers.test.ts; tests/server/job-bigint.test.ts (the page equals React renderToString for 10n in text, an attribute, an array item and a nested member; 0n prints 0 and takes the true branch; a loader returning a bigint answers 500); the Rendering tiers page, the paragraph on precomputed values */}
        <li>
          <strong>A <code>bigint</code> in a value the server computes for a component no longer makes the page answer 500 (#534).</strong> These are the precomputed values of a component, such as a class built by a helper or a <code>useId</code>. They travel from the worker to the server as JSON, JSON has no <code>bigint</code>, and one in a value made the whole reply fail. Now the <code>bigint</code> is carried as its decimal digits, so text and attributes print the number as React does; the served test compares the page with React&rsquo;s own output for <code>10n</code> in text, in an attribute, as an array item and as a member of an object. One difference stays, and it is documented on the Rendering tiers page: in a test the digits are a non-empty string, so <code>0n</code> counts as true on the server where JavaScript reads it as false. A reply that has no <code>bigint</code> is written as before. Three things are unchanged: <code>NaN</code> and <code>Infinity</code> in such a value still arrive as <code>null</code> and print nothing; a <code>bigint</code> in loader data is not converted, so that page still answers 500; and the Cloudflare entry that a build writes applies the same rule to these values only. Update for 2.0.0-alpha.61: the first two of these changed; see the first two items under Upgrading in that version.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #536 (F602); crates/brust-jinja/src/lib.rs (style declarations written into one buffer; the previous versions kept under cfg(test) and compared on 25,000 generated style objects, plus 5,000 generated maps with non-string keys); crates/brust-core/src/render.rs (level_hash finds the child level by a short prefix and verifies each hit; compared on 20,000 generated cases and named shapes); the PR #536 table (paired runs of the previous build and this one: CPU per request, lane over main, median of 12 pairs) */}
        <li>
          <strong>Rendering a page on the server takes less CPU, and the HTML is byte for byte the same (#536).</strong> Two things got cheaper: writing a <code>{'style={{…}}'}</code> object as CSS text, and the per-layout hash that client-side navigation uses. Measured once, on our benchmark app (12 paired runs of the previous build and this one, same machine): CPU per request fell by about 17% for a page of 151 rows whose badges each carry a style object, by about 19% for a small page rendered on every request, and by about 5% for a page with a React island. This is one app on one machine, not a promise for yours; a page you serve from the page cache does not render at all, so it gains nothing.
        </li>
      </ul>

      <h2 id="alpha-59">2.0.0-alpha.59 · 21 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.58: #530 (ledger F596) and #532 (F597); #531 (the benchmark harness) is not user-facing and has no entry */}
      <p>This version lets a native component&rsquo;s script be left out of more pages: a module that only builds its own values when it loads, such as a <code>Set</code>, a spread or a <code>filter</code> over a table, no longer makes the script ship on every page of the route. It also moves brust&rsquo;s own build and tests to Bun 1.4.5. Nothing in your app has to change for either.</p>

      <h3>Upgrading: what you must change</h3>
      <ul>
        {/* source: PR #530 (F596); the Installation and Quickstart pages (the stated minimum, Bun 1.4 or newer, unchanged); packages/cache-redis/package.json (engines.bun, unchanged); packages/create-app/templates/blank/package.json.tmpl (@types/bun ^1.4.5); the review notes of the bun-145 task (the parser, printer and React compiler sources brust links did not change between the two Bun tags) */}
        <li>
          <strong>Nothing to change for Bun 1.4.5 (#530).</strong> The minimum Bun that the docs state for an app is still Bun 1.4 or newer, and <code>@brust/cache-redis</code> still declares <code>bun &gt;=1.2.23</code>: nothing in this version needs 1.4.5. We recommend running your app on 1.4.5, the version that brust&rsquo;s own build, tests and release now use. An app created with <code>create-app</code> after this version lists <code>@types/bun</code> <code>^1.4.5</code> in its <code>devDependencies</code>; an existing app keeps the range it has.
        </li>
        {/* source: PR #532 (F597); the alpha.58 entry of this page (the first item under Upgrading: the markup your own code inserts); tests/server/drawn-scripts.chromium.test.ts (case 13) */}
        <li>
          <strong>Nothing to change for the wider script judgement (#532); rebuild to get it.</strong> brust leaves a script out only for module code that does nothing when it loads except build its own values. The first item under Upgrading in 2.0.0-alpha.58 still applies as it was: if your own code inserts the markup of a native component that the server did not render, set <code>{'component_scripts = "route"'}</code> under <code>[build]</code> in <code>brust.toml</code>.
        </li>
      </ul>

      <h3>New</h3>
      <ul>
        {/* source: PR #532 (F597); crates/brust-compiler/src/analyze/module_effects.rs (the load-time forms, hands-only: the judge decides hosts and changes no tier or finding); crates/brust-compiler/tests/load_clean.rs (every accepted and refused form: f597_every_accepted_form, f597_every_refused_form, and every row of the review probes); tests/server/drawn-scripts.chromium.test.ts (case 13 forms: a component whose module uses every accepted form; its script is left out of a page without it and carried by the page with it, where it works); the task notes of load-clean-widen (the probe re-measure); the Rendering tiers page, section Only the components the page drew */}
        <li>
          <strong>A module that only builds its own values when it loads no longer keeps a component&rsquo;s script on every page (#532).</strong> In 2.0.0-alpha.58 a script was always sent when its chunk bundled an app module that ran code at load, and an app report showed that this caught modules that only build data. Now these forms count as building values: <code>new Set(…)</code> and <code>new Map(…)</code>, empty or of an array literal or of another such value, with <code>.add</code> and <code>.set</code> chained on the new value; a spread of an array literal, a collection or a constant of the module, and the spread of an array another of your modules exports as a literal; the array methods <code>filter</code>, <code>map</code>, <code>flatMap</code>, <code>reduce</code>, <code>find</code>, <code>some</code>, <code>every</code>, <code>sort</code> of a copy and the other read-only ones, and the reads of a <code>Set</code> or <code>Map</code>, when their callback is written inline as an arrow or a <code>function</code> that only builds values; a call of a function the same module declares, when its body is only <code>const</code> declarations, <code>if</code>, <code>return</code> and calls judged the same way; and a template that holds a string or number constant imported from your own module. The served test builds a component whose module uses all of them: its script is left out of a page that does not draw it, and the page that does draw it works. On our larger test app with 105 native components, 94 now have a script a page can leave out (93 in 2.0.0-alpha.58); the one that moved was held only by a template of an imported string constant, and no other component changed. Tiers and findings are the same as before: this only decides which pages carry the script. Update for 2.0.0-alpha.62: an imported array counts as plain data only while every module of the app only reads it; see the first item under Upgrading in that version.
        </li>
        {/* source: PR #532 (F597); crates/brust-compiler/tests/load_clean.rs (the refused rows); the review notes of the load-clean-widen task (the narrowed callback and function-body forms after three review rounds) */}
        <li>
          <strong>What still keeps the script on every page, because brust cannot prove it only builds values (#532).</strong> A callback that is not written inline (a named function or a <code>const</code> arrow handed to <code>sort</code> or <code>map</code>); <code>sort</code> or <code>reverse</code> of an imported array in place; a spread or a <code>Set</code> of a value brust cannot read as plain data, such as an imported function result or an object with a getter; a function the module calls that uses <code>let</code>, a loop, <code>try</code>, <code>this</code>, <code>arguments</code>, recursion or <code>async</code>, writes outside itself, or is imported from another module of yours; <code>Array.from</code>; and a call of a package with a function.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #530 (F596); the review notes of the bun-145 task (the eight Bun crates at the 1.4.5 tag, the CI and release workflows, bun.lock; the parser, printer and React compiler sources are identical between 1.4.4 and 1.4.5) */}
        <li>
          <strong>brust is built and tested with Bun 1.4.5 (#530).</strong> The CI and release workflows run Bun 1.4.5, and the compiler links the Bun parser, printer and React compiler at that version. Those sources did not change between 1.4.4 and 1.4.5.
        </li>
      </ul>

      <h2 id="alpha-58">2.0.0-alpha.58 · 21 November 2026</h2>
      {/* source: the pull request merged after v2.0.0-alpha.57: #528 (ledger F591) */}
      <p>This version sends a page the scripts of the native components it contains, not those of every native component its route could draw. A page that draws one widget out of six loads one widget&rsquo;s script. If your own code inserts the markup of a native component the server did not render, or a package you import only from components a page does not draw does work when it loads, read the first two items below.</p>

      <h3>Upgrading: what you must change</h3>
      <ul>
        {/* source: PR #528 (F591); crates/brust-core/src/render.rs (inject_document_assets_full_into, printed_hosts: the scan reads the finished document before the tags are written); packages/brust/src/build/config.ts (parseComponentScripts); tests/server/drawn-scripts.chromium.test.ts (case 10: route mode is the previous list; case 12: raw HTML that spells a host keeps the chunk); the Rendering tiers page, section Only the components the page drew, and the Configuration page */}
        <li>
          <strong>Code of your own that inserts the markup of a native component the server did not render finds no script for it, and the component stays inert with no error (#528).</strong> That is an HTML string you build and put in the page, or a fragment you fetch from another URL and insert, when the markup holds the element of a native component that the page you are on did not contain. Set <code>{'component_scripts = "route"'}</code> under <code>[build]</code> in <code>brust.toml</code> and rebuild: every page then carries the scripts of every native component its route can draw, as in the previous versions. To find these places, search your client code for <code>innerHTML</code>, <code>insertAdjacentHTML</code>, <code>importNode</code> and for code that appends fetched markup, and check whether what they insert can hold a native component the current page did not draw. Cloning a node that is already in the page is not affected, and neither is the markup of a component that the page sent hidden, such as the other branch of a condition on state or the row of a list that was empty on the server: the page contains those, so their scripts stay.
        </li>
        {/* source: PR #528 (F591); crates/brust-compiler/src/analyze/module_effects.rs (the load-time mode: hands_code); crates/brust-compiler/tests/load_clean.rs (accepted and refused rows); packages/brust/src/build/manifest.ts (chunkHosts); tests/server/drawn-scripts.chromium.test.ts (case 13: chunks that bundle load-time code are sent on every page and their code runs); the Rendering tiers page, section Only the components the page drew */}
        <li>
          <strong>Code a package runs when it is imported no longer runs on a page that does not draw the components that import it (#528).</strong> brust does not check code outside the app root and its <code>[build] source_roots</code>. A package that registers something global as soon as it loads, imported only by components a page does not draw, is not loaded on that page, and a package call that your own module makes when it loads, with data only, runs only on the pages that carry that component&rsquo;s script. If a page needs that code on every page of a route, set <code>{'component_scripts = "route"'}</code>. Code of your own is judged: a script is always sent, on every page of its route, when the component bundles an app module that runs code when it loads (a statement at the top level, a call of your own code, a class, <code>new</code>), so that code runs on every page of the route as before. A function the module declares runs nothing until it is called and does not count, but passing one to a package call at load does. Update for 2.0.0-alpha.59: a module that only builds its own values when it loads (a collection, a spread, an array method with an inline callback, a call of its own function that only builds values) no longer counts; see the first item under New in that version.
        </li>
        {/* source: PR #528 (F591); crates/brust-core/src/manifest.rs (hosts, component_scripts); packages/brust/src/build/manifest.ts (ComponentRecord.hosts); packages/brust/test/fixtures/app.expected-manifest.json (the pinned manifest gains hosts) */}
        <li>
          <strong>Rebuild to get the smaller lists; <code>manifest.json</code> gains two fields (#528).</strong> A component record can carry <code>hosts</code>, and the manifest has <code>component_scripts</code> when you set it to <code>{'"route"'}</code>. A build from an earlier version has no <code>hosts</code>, and a server of this version sends the previous list for it. This only matters to a tool that checks <code>manifest.json</code> strictly. React islands, the runtime and its feature modules, stores, runtime components and client navigation are sent as before.
        </li>
      </ul>

      <h3>New</h3>
      <ul>
        {/* source: PR #528 (F591); crates/brust-core/src/render.rs (inject_document_assets_full_into, printed_hosts); packages/brust/src/build/manifest.ts (chunkHosts); tests/server/drawn-scripts.chromium.test.ts (cases 1-12: tag lists asserted exactly, then clicks; case 8 page cache MISS == HIT; case 7 client navigation); the task notes of drawn-scripts (the measurement of the test app and of one larger app); the Rendering tiers page, section Only the components the page drew */}
        <li>
          <strong>A response carries the script of a native component only when the page contains that component (#528).</strong> The server looks for the component&rsquo;s element in the finished HTML before it writes the script tags, and leaves out the script of a component with no element in it. Before, the list depended on the route only: every native script the route could print, on every response. Markup the browser may still show later is part of the HTML, so its scripts stay: the other branch of a condition over state or over a prop that can change, and the row of a list that is empty on the server, which is sent as a hidden template that includes the components inside a row, nested ones too. The served tests click through each case: a server switch, a state branch, a prop branch, a list filled from an action with a child and a grandchild component, a component inside a hidden copy, a native component inside a React island, host-specialised copies and a layout that draws a host. A page that the cache stores holds the list as filtered, so the first response and the cached one are the same bytes. A client navigation loads the scripts that the next page lists before it swaps the page in, and going back works the same. <code>brust build --target static</code> pages carry the same lists. The Cloudflare target calls the same server function, but the served tests do not run on it. See <a href="/docs/rendering-tiers#drawn">Only the components the page drew</a>.
        </li>
        {/* source: PR #528 (F591); packages/brust/src/build/config.ts (parseComponentScripts: "drawn" or "route", otherwise a config error); packages/brust/test/build-component-scripts.test.ts; the Configuration page */}
        <li>
          <strong><code>[build] component_scripts</code> chooses between the two lists (#528).</strong> <code>{'"drawn"'}</code> is the default; <code>{'"route"'}</code> sends every script a route can draw, whatever the page contains. Any other value is a <code>config</code> error. See <a href="/docs/configuration#other">Configuration</a>.
        </li>
        {/* source: the task notes of drawn-scripts (the measured numbers: the fixture app of six components behind a server switch, 9 runs, median; one larger app, 105 native chunks); packages/brust/src/build/manifest.ts (chunkHosts: the rules that keep a chunk); packages/brust/src/build/bundle.ts */}
        <li>
          <strong>What it saves, measured.</strong> On a small test app with a page that draws none of six native components behind a server switch, the page&rsquo;s script tags went from 10 to 4 and the JavaScript it loads from 126,854 to 11,661 bytes; <code>load</code> on a throttled network profile went from about 182 ms to about 66 ms. A page that draws one of the six loads 5 tags and 12,270 bytes. On one larger app with 105 native components, 93 have a script that a page can now leave out; the other 12 are always sent, because their script bundles a module of the app that runs code when it loads: 10 build a table by calling your own code at load, and the rest convert an imported value to a string or build a <code>new Set</code> at load. The numbers are one small app and one larger one, not a promise for yours.
        </li>
      </ul>

      <h2 id="alpha-57">2.0.0-alpha.57 · 21 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.56: #522 (ledger F564), #524 (F588), #525 (F580, the rest) and #526 (F589) */}
      <p>This version fixes a click that threw a <code>ReferenceError</code> when an inline handler called a function a custom hook returns, lets such a function be an event handler in every spelling the tests prove, and lets a module-level table built from a table another module exports keep its component off React.</p>

      <h3>Upgrading: what you must change</h3>
      <ul>
        {/* source: PR #526 (F589); crates/brust-compiler/src/analyze/expr.rs (captured: a hook object read as t.key captures what that member reads); crates/brust-compiler/tests/hook_body_shapes.rs (an_inline_handler_or_an_effect_calling_a_hook_function_through_the_object_declares_it); tests/browser/cases/hook-returned-matrix.test.ts; the alpha.55 entry of this page (the advice it gave) */}
        <li>
          <strong>If you wrote <code>{'onClick={() => s.run()}'}</code> after the alpha.55 notes advised it, upgrade: before this version the click threw a <code>ReferenceError</code> (#526).</strong> Here <code>s</code> is what a custom hook returns, as in <code>{'const s = useS(); … onClick={() => s.run()}'}</code>, and <code>run</code> is one of its functions. The component compiled without React, but the page script did not contain <code>run</code>, so a click threw in the browser console and the build printed nothing. Nothing to change in your code: rebuild with this version. The destructured form, <code>{'const { run } = useS(); onClick={() => run()}'}</code>, was not affected. The same fix covers an effect with an expression body, <code>{'useEffect(() => s.run(), [])'}</code>.
        </li>
        {/* source: PR #525 (F580, the rest); PR #522 (F564); packages/brust/src/build/tiers.ts (checkTiers: a lighter component prints one line and the file is kept; --update-tiers rewrites it); packages/brust/test/tiers.test.ts (snapshot: lighter prints and keeps the file) */}
        <li>
          <strong>Some components compile lighter than before, and a <code>[tiers]</code> snapshot reports it without failing the build (#522, #525).</strong> A component whose custom hook returns a function that is used as an event handler by name and reads a store or a context value is no longer refused with <code>hook-shape</code> (#525). A component whose module builds a table from an imported table is no longer refused with <code>module-side-effect</code> (#522). If <code>brust.toml</code> has <code>[tiers] snapshot</code>, the build prints one line for each, such as <code>{'tiers: components/views/Card.tsx#default react -> native'}</code>, and passes; the snapshot file is left as it is until you run <code>brust build --update-tiers</code>. A <code>[tiers.max]</code> rule fails the build only for a component that compiles heavier than the rule allows, so no rule of yours fails because a component got lighter.
        </li>
        {/* source: PR #522 (F564); crates/brust-compiler/src/analyze/hooks.rs (follow_export / find_export; exports_locally: a name a module exports itself ends the walk before its export *) */}
        <li>
          <strong>A custom hook imported through <code>{'export *'}</code> is looked up as JavaScript looks it up (#522).</strong> When a module has <code>{"export * from './x'"}</code> and also exports the hook&rsquo;s name itself, in any form, that export is the one JavaScript uses. brust used to follow <code>{'export *'}</code> past it and use a hook declared in <code>./x</code>; now the search stops at the module&rsquo;s own export, and the component renders with React when that export is not a hook function brust can read. Rare: it needs one name exported twice.
        </li>
        {/* source: PR #524 (F588); packages/brust/src/routes.ts (RenderContext.notNow is a function property); packages/brust/test/rc-island-render.test.ts */}
        <li>
          <strong>TypeScript only: <code>RenderContext.notNow</code> is typed as a function property, not a method (#524).</strong> Nothing to change. Code that calls <code>ctx.notNow()</code> compiles as before.
        </li>
      </ul>

      <h3>New</h3>
      <ul>
        {/* source: PR #522 (F564, D1 and D3); crates/brust-compiler/src/analyze/module_effects.rs (module_effect, Values::why, plain_import_read); crates/brust-compiler/tests/module_effects.rs; tests/browser/cases/module-table-import.test.ts; scripts/battery/rows.ts (e-module-* rows); the Rendering tiers page, paragraph Module-level code; the task notes of module-effects (one app of about 550 components, before and after) */}
        <li>
          <strong>A module-level table built from a table another module exports no longer makes the component a React island (#522).</strong> <code>{'const NAV = [{ label: "Home", icon: ICON.overview }]'}</code> is accepted when <code>ICON</code> is <code>{'export const ICON = { … }'}</code> in a module of your app (an object or array literal, also through a re-export), with no getter, spread or computed key on the way to the value, and nothing in the app changes it. Also accepted at module scope: template strings and operators over accepted values, regex literals without the <code>g</code> or <code>y</code> flag, and <code>{'Array.from({ length: 24 }, (_, i) => `${i}:00`)'}</code>. Still React, with the finding: a class, a <code>let</code> or <code>var</code> that a function changes, a statement that runs at load, a call of your own function at load, and a mutating call such as <code>push</code>, <code>delete</code> or <code>fill</code> on a value brust cannot name, for example <code>{'(c ? a : b)(…).delete(id)'}</code> or <code>{'new Array(n).fill(0)'}</code>. On one app of about 550 components the <code>module-side-effect</code> findings went from 55 to 18, 6 components that rendered with React now compile without it, and none got heavier. See <a href="/docs/rendering-tiers">Rendering tiers</a>.
        </li>
        {/* source: PR #525 (F580, the rest); PR #526 (F589); crates/brust-compiler/src/analyze/component.rs (hook_fn_handler_refusals removed); crates/brust-compiler/src/analyze/expr.rs (captured); crates/brust-compiler/src/analyze/component.rs (hook-return-shape); tests/server/hook-handler-store-ctx.chromium.test.ts; tests/browser/cases/hook-returned-matrix.test.ts; crates/brust-compiler/tests/hook_body_shapes.rs; scripts/battery/rows.ts (c-custom-hook-handler-reads-store, c-custom-hook-handler-reads-context); the task notes of hook-handler-store-ctx and hook-member-inline */}
        <li>
          <strong>A function a custom hook returns can be an event handler in every spelling the tests prove (#525, #526).</strong> By name, <code>{'onClick={s.run}'}</code> or a destructured <code>{'onClick={run}'}</code>, also when the function reads a store or a context value (#525): the served tests click each case in Chromium and compare with React for a direct read, a derived value, a store action, a store another component changes between clicks, two instances of the hook, two Providers, a nested Provider and the context default. Inline with an expression body, <code>{'() => s.run()'}</code>, <code>{'() => run()'}</code> and <code>{'go(s.run)'}</code> (#526). The function may read hook state, its parameters, props, derived values, a hook-local function, a store or a context. Still React, with the finding <code>hook-return-shape</code> (&ldquo;an object a custom hook returns is used as a whole &hellip;&rdquo;): a block body through the hook object, <code>{'() => { s.run() }'}</code>, the object read as a whole, <code>{"s['run']()"}</code>, <code>{'const f = s.run; f()'}</code> and <code>{'s.run?.()'}</code>. Write an expression body, or destructure the hook&rsquo;s result.
        </li>
        {/* source: PR #524 (F588); packages/brust/src/routes.ts (notNow does not read this; one value compared by identity); packages/brust/test/rc-island-render.test.ts (a detached call answers not now; a copy does not); the Runtime components page, section island */}
        <li>
          <strong><code>ctx.notNow()</code> may be called detached, and its value must be returned as it is (#524).</strong> <code>{'const { notNow } = ctx; return notNow()'}</code> answers &ldquo;not now&rdquo;. The answer is one value that brust compares by identity, so a copy, <code>{'{ ...ctx.notNow() }'}</code>, is not a not-now answer: it fails with <code>components.render returned object, not a string or null</code>. See <a href="/docs/runtime-components#island">Runtime components</a>.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #526 (F589); crates/brust-compiler/src/analyze/expr.rs (captured); tests/fixtures/hook-returned-inline and hook-returned-effect (goldens); tests/browser/cases/hook-returned-matrix.test.ts (fails on the base with ReferenceError) */}
        <li>
          <strong>An inline handler or an effect that calls a hook function through the hook object no longer throws <code>ReferenceError</code> (#526).</strong> <code>{'() => s.run()'}</code>, <code>{'go(s.run)'}</code> and <code>{'useEffect(() => s.run(), [])'}</code> now declare <code>run</code> in the page script, and the props the function reads reach the client. A browser case with both spellings, inline through the object and destructured, failed on the previous version with the <code>ReferenceError</code> and passes now.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #522 (F564, D3 and the read-before-declared rule); crates/brust-compiler/tests/module_effects.rs (the messages quoted here); crates/brust-compiler/src/analyze/passes/mod.rs (module-side-effect); tests/fixtures/module-const-call/expected.diag.txt */}
        <li>
          <strong>The <code>module-side-effect</code> finding names the declaration or the function, its line and what was not proven (#522).</strong> For example <code>{"this module's `const STAMP = …` (line 1) may run code when the module loads: it calls `Date.now(…)`"}</code> or <code>{"this module's function `add` (line 3) may change a module binding: `LIST.push(…)`"}</code>. A module <code>const</code> that reads another <code>const</code> declared below it is now refused as well, with <code>{'it reads `B` before it is declared'}</code>; JavaScript throws at that line when the module loads.
        </li>
        {/* source: PR #524 (F588); packages/brust/src/build/index.ts and swap.ts (the build is written beside the output directory and replaces it when it has finished); packages/brust/test/build-large-template.test.ts (a failed build leaves an existing dist as it was); the CLI docs page, section Large templates */}
        <li>
          <strong>The CLI page says that a failed build publishes nothing (#524).</strong> The build is written beside the output directory and replaces it only when it has finished, so an existing <code>dist/</code> stays as the last good build left it. A test now covers it for a build that fails with <code>template-size</code>. See <a href="/docs/cli#large-templates">Large templates</a>.
        </li>
      </ul>

      <h2 id="alpha-56">2.0.0-alpha.56 · 21 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.55: #519 (ledger F572) and #520 (F570, part 1); the two docs sentences of F582 */}
      <p>This version lets the <code>render</code> of your runtime components answer &ldquo;not now&rdquo; instead of returning <code>null</code> or throwing, and lets you set a size budget for a template so the build fails when one grows past it.</p>

      <h3>Upgrading: what you must change</h3>
      {/* source: PR #519 (F572); packages/brust/src/routes.ts (RenderContext gains notNow(); RenderNotNow), packages/brust/src/index.ts (RenderContext is exported), packages/brust/src/handlers.ts (a result that is not a string, null or undefined is still an error); PR #520 (F570); packages/brust/src/build/index.ts (a template under the budget, or with no budget, is warned about as before) */}
      <p>Nothing: an app on the previous version builds and runs unchanged. <code>[build] template_max_bytes</code> is opt-in; with no value, or <code>0</code>, the build prints what it printed before, including the warning for a template over 1 MB. A <code>render</code> that returns a string, <code>null</code> or nothing behaves as before, and any other value is still an error. One TypeScript detail: <code>RenderContext</code> is an exported type and now has a <code>notNow()</code> member, so an object you type as <code>RenderContext</code> yourself, in a test for example, needs it.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #519 (F572); crates/brust-core/src/components.rs (Html::NotNow; island_slot sets the page's not-stored state with no note); packages/brust/src/handlers.ts (resolveComponents: ctx.notNow); crates/brust-core/tests/runtime_components.rs (not_now_*); packages/brust/test/rc-island-render.test.ts; tests/server/rc-island.chromium.test.ts; the Runtime components page, section island, table "What each answer of render does" */}
        <li>
          <strong><code>render</code> of <code>components</code> can answer &ldquo;not now&rdquo; with <code>return ctx.notNow()</code> (#519).</strong> Return it, directly or from a promise, when the HTML is not ready yet, for example while your renderer warms up. The slot is an empty host your client mounts into, nothing is stored in the island HTML cache, the page is not stored in the page cache, and the server logs nothing; the next page render calls <code>render</code> for that component again. <code>null</code> is kept with no time limit, and a throw is not kept but logs a <code>render threw</code> line, so neither fits &ldquo;ask me again&rdquo;. Runtime components run on the native server only: the Cloudflare target refuses them at build (<code>dynamic-target</code>), so this does not apply there. See <a href="/docs/runtime-components#island">Runtime components</a>.
        </li>
        {/* source: PR #520 (F570); packages/brust/src/build/config.ts (parseTemplateMaxBytes); packages/brust/src/build/index.ts (templateBudgetViolations: checked over every template the build writes, before any is written; dev prints warning template-size); packages/brust/test/build-large-template.test.ts; the CLI docs page, anchor #large-templates, and the Configuration page */}
        <li>
          <strong><code>[build] template_max_bytes</code> in <code>brust.toml</code> fails the build when a template is larger than the budget you set (#520).</strong> The value is a number of bytes; absent or <code>0</code> means no budget. A build with a template over it stops with one <code>template-size</code> error that lists every such template, largest first, with its size and the file it came from (below), and writes no <code>dist</code>. A template over the budget is reported by the error only; one under it keeps the 1 MB warning. The budget applies to every template the build writes, for every target. <code>brust dev</code> prints the same lines as <code>warning template-size</code> and keeps running. A negative or fractional value, or one that is not a number, is a <code>config</code> error. See <a href="/docs/cli#large-templates">Large templates</a> and <a href="/docs/configuration#other">Configuration</a>.
        </li>
      </ul>
      {/* source: PR #520 (F570); the error printed by `brust build` for a page of 1.2 MB with template_max_bytes = 1000000, and a second template of 20 KB under the budget: only the first is listed */}
      <p>With <code>template_max_bytes = 1000000</code>, a page whose template is 1.2 MB stops the build:</p>
      <CodeBlock code={blocks.budgetError.code} lang={blocks.budgetError.lang} cwd={blocks.budgetError.cwd} html={blocks.budgetError.html} />

      <h3>Changes</h3>
      <ul>
        {/* source: F582 (the two docs sentences); crates/brust-compiler/src/analyze/passes/server_expr.rs (call: "method arguments must be literals", "join needs a string literal"); crates/brust-core/src/components.rs (the island HTML cache has no remove by key: its entries leave by eviction, by a new artifact digest for the ref, or at a restart); PR #519; the Rendering tiers page, section #expressions, and the Caching page, section #layers */}
        <li>
          <strong>Two docs pages say what they left implicit.</strong> <a href="/docs/rendering-tiers#expressions">Rendering tiers</a> now says that the methods the template prints take literal arguments only: <code>s.slice(0, 3)</code> and <code>{"xs.join(', ')"}</code> are printed, and <code>s.slice(0, n)</code> runs as a job. <a href="/docs/caching#layers">Caching</a> says that no call drops one entry of the island HTML cache: an entry leaves when it is evicted, when the ref has a new artifact, or when the server restarts, and <code>ctx.notNow()</code> is the way to avoid storing an answer.
        </li>
      </ul>

      <h2 id="alpha-55">2.0.0-alpha.55 · 21 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.54: #513 (ledger F562), #514 (F575), #515 (F571, F574), #516 (F577, F581) and #517 (F578, F579, F580 in part) */}
      <p>This version lets more everyday list and hook code compile without React: a list callback may destructure its item and compute row values, the component body may destructure, and a custom hook may come through a re-exporting module or take a default argument. It also adds <code>[dev] watch</code> for files outside the app, fixes a hook helper that stopped a page script from loading, and makes tier errors point at the right line.</p>

      <h3>Upgrading: what you must change</h3>
      <ul>
        {/* source: PR #517 (F578 D6, F580 input); crates/brust-compiler/src/analyze/component.rs (hook_fn_handler_refusals); crates/brust-compiler/tests/hook_body_shapes.rs (a_returned_handler_reading_a_store_or_a_context_value_refuses_by_name; a_returned_handler_reading_a_prop_carries_it_in_x_props); packages/brust/src/build/tiers.ts (a component heavier than its rule or snapshot fails the build) */}
        <li>
          <strong>A component whose custom hook returns a function that is used as an event handler by name, and that function reads a store or a context value, now renders with React (#517).</strong> That is <code>{'onClick={q.find}'}</code>, or <code>{'const { say } = useSay(); … onClick={say}'}</code>, where the function reads a store or a context inside the hook. The build prints a <code>hook-shape</code> finding that names the hook and the function and says <code>used as an event handler by name, reads a store</code> (or <code>reads a context value</code>); brust does not check that read on the client yet. The output is the same as before for a component that works, and the page may be heavier. If your <code>brust.toml</code> has a <code>[tiers]</code> snapshot or a <code>[tiers.max]</code> rule that covers such a component, the build now fails with a <code>tier</code> error: check the component, then run <code>brust build --update-tiers</code> to accept the change or relax the rule. To keep the component light, call the function from an inline handler, <code>{'onClick={() => q.find()}'}</code>. To find these components, build once and search the output for <code>hook-shape</code>. Update for <a href="#alpha-57">2.0.0-alpha.57</a>: the refusal is lifted there, and the inline form above threw a <code>ReferenceError</code> on click before that version.
        </li>
        {/* source: PR #514 (F575); packages/brust/src/build/config.ts:554 parseDevWatch (called from loadBuildConfig; version alpha.54 had no [dev] handling) */}
        <li>
          <strong>A <code>[dev]</code> table in <code>brust.toml</code> is now checked (#514).</strong> It has one key, <code>watch</code>. Any other key, or a <code>[dev]</code> that is not a table, is a <code>config</code> error at <code>brust build</code> and at <code>brust dev</code>; before, the table was ignored. This only matters if your app already has a <code>[dev]</code> table of its own: search <code>brust.toml</code> for <code>[dev]</code> and remove what is not <code>watch</code>.
        </li>
        {/* source: PR #516 (F581); crates/brust-compiler/src/analyze/passes/tier.rs (native_because); packages/brust/src/build/tiers.ts (causes picks the first cause with a line); packages/brust/test/tiers.test.ts (a ref-only component) */}
        <li>
          <strong>The first line of a <code>tier</code> error can show a different line number (#516).</strong> For a component that compiles to native because of a <code>ref</code>, a prop linked to a child, or an expression that depends on state, the position used to be the start of the file (<code>:1:1</code>). It is now the line of the first cause that has one. Nothing to change, unless a script parses that line.
        </li>
      </ul>

      <h3>New</h3>
      <ul>
        {/* source: PR #513 (F562); crates/brust-compiler/src/analyze/jsx.rs (read_list); crates/brust-compiler/tests/list_shapes.rs; tests/server/list-shapes.chromium.test.ts; the React coverage page, section Lists */}
        <li>
          <strong>A list callback may destructure its item and compute row values, and the component stays native or static (#513).</strong> The item may be a flat pattern, <code>{'({ id, name }) =>'}</code> or <code>{'([key, , value]) =>'}</code>. The body may be a block of <code>const</code> declarations and <code>if (…) return null;</code> statements before one <code>return &lt;li …/&gt;</code>. Before, both made the component a React island (<code>list-shape</code>). Four kinds of callback still stay React and the build names the reason: an item pattern with a default, a nested pattern, a rest element or a computed key (or a pattern as the index); a row binding that is <code>let</code>, <code>var</code> or a pattern, or a const that holds JSX or calls a hook; an early return other than <code>return null</code>; and a row const read where a nested list or a function declares a name its value reads. One difference from React: brust does not keep a row const as a variable, so a const read twice calls its helper twice. For a pure render the output is the same. See <a href="/docs/react-coverage#lists">React coverage</a>.
        </li>
        {/* source: PR #517 (F578 D1); crates/brust-compiler/src/analyze/hooks.rs (read_body_pattern); crates/brust-compiler/tests/hook_body_shapes.rs; scripts/battery/rows.ts c-body-destructure-object, c-body-destructure-array-call; the React coverage page, section Component body and custom hooks */}
        <li>
          <strong>The component body may destructure: <code>{'const { kind, m: msg } = ask'}</code> or <code>{'const [first, , third] = pair'}</code> (#517).</strong> Over a path of props, state, a store view or another body const, each name reads its member of that path. Over anything else, such as a call, the call runs once and each name reads its member of the result. A default, a nested pattern, a rest element or a computed key keeps the component React (<code>body-shape</code>).
        </li>
        {/* source: PR #517 (F578 D2, D3); crates/brust-compiler/src/analyze/hooks.rs (follow_reexports, Slot::Defaulted); crates/brust-compiler/tests/hook_body_shapes.rs; scripts/battery/rows.ts c-custom-hook-reexport, c-custom-hook-param-default; the React coverage page, section Component body and custom hooks */}
        <li>
          <strong>A custom hook may be imported through a module that only re-exports it, and may take a parameter with a default (#517).</strong> The re-export may be <code>{"export { useX } from './x'"}</code>, <code>{"import { useX } from './x'; export { useX }"}</code> (renamed too) or <code>{"export * from './x'"}</code>, up to four modules deep. A parameter such as <code>{"selector = 'input'"}</code> is accepted when its default reads no other parameter and calls nothing: a call that leaves the argument out, or passes <code>undefined</code>, gets the default, as in React. Before, both were React islands (<code>hook-unsupported</code> and <code>hook-shape</code>).
        </li>
        {/* source: PR #514 (F575); packages/brust/src/build/config.ts:554 parseDevWatch; packages/brust/src/dev/watch.ts:51 devExtraRoots; the Dev mode page, section What is watched; the Configuration page */}
        <li>
          <strong><code>[dev] watch</code> makes <code>brust dev</code> reload for files outside the app (#514).</strong> It is an array of files or directories relative to the app root, for example <code>{'watch = ["../../packages/api"]'}</code> for a workspace package reached through <code>node_modules</code>. It only watches: unlike <code>source_roots</code> it does not change what imports may reach, and <code>brust build</code> and <code>brust start</code> ignore it. A path that does not exist is one <code>warning dev.watch</code> line, and the session goes on. See <a href="/docs/dev-mode#watched">Dev mode</a> and <a href="/docs/configuration">Configuration</a>.
        </li>
        {/* source: PR #516 (F577, F581); packages/brust/src/build/index.ts (the --update-tiers line); crates/brust-compiler/src/analyze/passes/tier.rs; packages/brust/test/tiers.test.ts */}
        <li>
          <strong><code>brust build --update-tiers</code> without a <code>[tiers] snapshot</code> says so, and a <code>tier</code> error points at the line of the first cause (#516).</strong> The build prints <code>tiers: --update-tiers has no effect: no [tiers] snapshot is configured</code> instead of nothing. A cause that is a <code>ref</code>, a linked child or a state-dependent expression now carries a line, as a state or an event handler did.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #517 (F579); crates/brust-compiler/src/analyze/expr.rs (Reader::function_decl); tests/browser/cases/hook-exported-helper.test.ts (fails with "Unexpected export" without the fix); tests/fixtures/hook-exported-helper */}
        <li>
          <strong>A component did nothing in the browser when a hook&rsquo;s module exported a helper function that the hook&rsquo;s handler used (#517).</strong> With <code>{'export function shout(x) { … }'}</code> next to <code>useShout</code>, the page script was written with the <code>export</code> keyword inside it and the browser refused it (<code>Unexpected export</code>); the build printed nothing. The helper is now carried without <code>export</code>.
        </li>
        {/* source: PR #517 (F578 review, D6); crates/brust-compiler/src/lower/client.rs; crates/brust-compiler/src/analyze/passes/captures.rs; crates/brust-compiler/tests/hook_body_shapes.rs (a_returned_function_declares_the_hook_local_function_and_derived_value_it_reads, a_returned_handler_reading_a_prop_carries_it_in_x_props); tests/browser/cases/hook-returned-fn.test.ts, hook-returned-matrix.test.ts */}
        <li>
          <strong>A function returned by a custom hook and used as an event handler by name could fail on click or read a wrong value (#517).</strong> For <code>{'onClick={q.find}'}</code>, a name the function read inside the hook (the hook&rsquo;s own function or derived value) was missing from the page script, so the click raised an error. A prop the function read, through a hook parameter, was not sent to the browser and arrived as <code>undefined</code>. Both are now declared and carried. A read of a store or a context there is not checked on the client yet, so that component renders with React (see Upgrading).
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #515 (F571, F574); the Caching page, section Every cache layer (#layers); the Rendering tiers page, section What the template prints (#expressions); the Runtime components page, section island */}
        <li>
          <strong>Two docs pages state what was implicit (#515).</strong> <a href="/docs/caching#layers">Caching</a> has one table with the contract of every cache layer: key, lifetime, what is stored, what a route <code>bypass</code> skips and how it is configured. <a href="/docs/rendering-tiers#expressions">Rendering tiers</a> says which expressions the template prints directly and that anything else runs as your own JavaScript in a server job.
        </li>
        {/* source: PR #514 (F575), Navigation docs page (data-brust-prefetch on <html>; popstate order, packages/runtime-dom/src/nav/nav.ts:305-315) */}
        <li>
          <strong>The Navigation page says that <code>data-brust-prefetch="false"</code> on <code>&lt;html&gt;</code> turns prefetch off for the whole app, and that the navigator handles <code>popstate</code> before a listener you add (#514).</strong> To follow a back or forward move, listen for <code>brust:nav:load</code>, <code>success</code> and <code>error</code> and read <code>trigger</code>.
        </li>
        {/* source: PR #516 (F577), the Rendering tiers, Configuration and CLI docs pages */}
        <li>
          <strong>The tier pages gain three notes (#516).</strong> A component under <code>[build] source_roots</code> outside the app is matched by a key that starts with <code>../</code>; the snapshot lists the components of your source, not copies; and the check runs after a successful compile, so a build error comes first.
        </li>
        {/* source: PR #513 (F562) "Measured on an app report: list-shape findings 65 → 4; components better 4, worse 0"; PR #517 (F578) "the 24 findings of these three kinds go to 0; components better 3, worse 0", and the READY note of task hook-body-shapes (probe of 548 components: React 353 → 350) */}
        <li>
          <strong>On one app report, <code>list-shape</code> findings went from 65 to 4 (#513), and the 24 findings about a destructured body, a re-exported hook or a defaulted hook parameter went to 0 (#517).</strong> Of its 548 components, those rendering with React went from 353 to 350 after #517. No component moved to a heavier tier in either measurement.
        </li>
      </ul>

      <h2 id="alpha-54">2.0.0-alpha.54 · 21 November 2026</h2>
      {/* source: the pull request merged after v2.0.0-alpha.53: #510 (ledger F569) */}
      <p>This version lets you state in <code>brust.toml</code> the heaviest tier a component may compile to and keep a committed record of every component&rsquo;s tier, so a tier that grows with an ordinary edit fails the build instead of shipping.</p>

      <h3>Upgrading: what you must change</h3>
      {/* source: PR #510 (F569); packages/brust/src/build/tiers.ts (parseTiers returns null without a [tiers] table: no check, no file, no output), packages/brust/src/cli.ts (--update-tiers is new) */}
      <p>Nothing: an app on the previous version builds and runs unchanged. <code>[tiers]</code> is opt-in; an app without it prints and writes nothing new.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #510 (F569); packages/brust/src/build/tiers.ts (parseTiers, ruleFor, checkTiers, reportTiers); packages/brust/src/build/index.ts (the check runs after the final compile, for every target); packages/brust/test/tiers.test.ts (the error blocks, the precedence rules, the no-match warning, the dev warnings); the Configuration page, section Tier assertions, and the Rendering tiers page, section Assert a tier */}
        <li>
          <strong><code>[tiers.max]</code> in <code>brust.toml</code> states the heaviest tier a component may compile to, and <code>brust build</code> fails when one compiles heavier (#510).</strong> Each key is a path pattern relative to the app root, with an optional <code>#Export</code> suffix (<code>#default</code> for the default export); the value is <code>static</code>, <code>native</code> or <code>react</code>, lightest to heaviest. A heavier component fails the build, for every target, with one <code>tier</code> error that lists every such component: its file, line and name, then each cause. For a component that compiles to React, the causes are the fallback rules with their messages and the fix. For a component that compiles to native where <code>static</code> is required, they are what makes it interactive, with lines (the block below the list shows one). When several patterns match, one with <code>#Export</code> wins, then the one with more literal characters; two patterns that tie on both counts and name different tiers are a config error that names both. A pattern that matches no component prints <code>{'warning tiers "<pattern>" matches no component'}</code>. A copy the compiler makes of a component for some call sites is checked against that component&rsquo;s pattern, and the error says which component places it. <code>brust dev</code> prints the same findings as <code>warning tier</code> lines and keeps running. See <a href="/docs/configuration#tiers">Configuration</a> and <a href="/docs/rendering-tiers#assert">Rendering tiers</a>.
        </li>
        {/* source: PR #510 (F569); packages/brust/src/build/tiers.ts (checkTiers, writeTierSnapshot: never in dev); packages/brust/src/cli.ts (--update-tiers, build only); packages/brust/test/tiers.test.ts (written, unchanged, heavier, lighter / new / removed, --update-tiers); the Rendering tiers page, section Keep a tier snapshot, and the CLI page */}
        <li>
          <strong><code>[tiers] snapshot</code> keeps a committed record of every component&rsquo;s tier, and <code>brust build --update-tiers</code> accepts a change (#510).</strong> The first build writes the file. After that, a component heavier than the file records fails the build with the same reasons as above. A lighter, new or removed component prints one line, such as <code>tiers: components/views/Card.tsx#default native -&gt; static</code>, and the file is left as it is. When the change is wanted, <code>brust build --update-tiers</code> rewrites the file and prints each difference; the <code>[tiers.max]</code> rules still apply. <code>brust dev</code> never writes it. See <a href="/docs/rendering-tiers#snapshot">Rendering tiers</a> and the <a href="/docs/cli">CLI</a> page.
        </li>
      </ul>
      {/* source: packages/brust/test/tiers.test.ts (the text the test asserts for a native component under a static rule); kept outside the list: a code block inside a list item made the page wider than a phone (website/test/overflow.test.ts) */}
      <p>The error for a component that compiles to native where <code>static</code> is required:</p>
      <CodeBlock code={blocks.tierError.code} lang={blocks.tierError.lang} cwd={blocks.tierError.cwd} html={blocks.tierError.html} />

      <h2 id="alpha-53">2.0.0-alpha.53 · 21 November 2026</h2>
      {/* source: the pull request merged after v2.0.0-alpha.52: #508 (ledger F560) */}
      <p>This version lets more of a normally written React app compile without React: a custom hook in another module can read a store, a small arrow you declare in the component costs no tier, and a component with a precomputed value placed inside another one no longer turns the outer component into an island. No source change is needed.</p>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #508 (F560); crates/brust-compiler/src/analyze/hooks.rs (read_hook, rebase_spec); crates/brust-compiler/tests/store.rs; scripts/battery/rows.ts c-custom-hook-import-store, c-custom-hook-store-own-module; the Store docs page */}
        <li>
          <strong>A custom hook in another module may read a store and the components that call it stay native (#508).</strong> The hook&rsquo;s module must import the store handle: <code>{"import { team } from '../team'"}</code> and <code>{'const max = useStore(team).max; return max'}</code> in <code>lib/use-max.ts</code>. Before, every component that called such a hook was a React island (<code>hook-shape</code>). A hook whose module declares the store itself is still React: define the store in a module of its own and import it. So is <code>return useStore(team).max</code>, which is a hook call inside an expression: bind it to a name first. See <a href="/docs/store">Store</a>.
        </li>
        {/* source: PR #508 (F560); crates/brust-compiler/src/analyze/hooks.rs (use_store_member); scripts/battery/rows.ts e-store-member; the Store docs page */}
        <li>
          <strong>One store field can be read as <code>const max = useStore(team).max</code> (#508).</strong> It was a React island (<code>hook-unsupported</code>) and is now read natively, like the whole view or a destructuring. An optional chain (<code>?.</code>) or a computed key is still not read.
        </li>
        {/* source: PR #508 (F560); crates/brust-compiler/src/analyze/passes/helpers.rs (local_arrows, arrows_of); crates/brust-compiler/tests/local_arrow_calls.rs; scripts/battery/rows.ts c-local-arrow-call, c-local-arrow-call-in-list, c-local-arrow-call-row-shadows; the Rendering tiers docs page */}
        <li>
          <strong>A small arrow function declared in the component costs no tier when you call it in the markup (#508).</strong> For <code>{"const fmt = (x: number) => x + ' ' + props.unit"}</code>, the call <code>{'{fmt(props.a)}'}</code>, in the markup, in a state initialiser or in a derived value, is compiled as the arrow&rsquo;s expression. Before, the component was a React island (<code>client-function-in-job</code>). The arrow stays a function, and the call compiles as it did before, in four cases: an arrow with a block body, a call whose argument contains a call, an arrow that calls a method of an imported object or of a store handle, and a call in the rows of a list whose item or index is spelled like a name the arrow reads.
        </li>
        {/* source: PR #508 (F560); crates/brust-compiler/src/analyze/passes/mod.rs (react_request), children.rs (want_react, react_copy), pipeline.rs; crates/brust-compiler/tests/nested_fed.rs; tests/server/nested-fed.test.ts, nested-fed-copy.chromium.test.ts; scripts/battery/rows.ts b-fed-child-in-fed-component; the Rendering tiers docs page */}
        <li>
          <strong>A component with a precomputed value, placed inside another component that has one too, now keeps the outer component&rsquo;s tier (#508).</strong> A precomputed value is a class built by a helper or a <code>useId</code>. At that place the inner component renders as a React island, a copy compiled for that place, and the build prints a <code>nested-fed-child</code> warning on the inner component; the copy is listed in <code>dist/manifest.json</code> with the id <code>{'<id>_r'}</code>. Everywhere else the inner component keeps its own tier. Before, the outer component became the island (<code>nested-instance</code>); it still does when the copy would not help. Both the warning and the <code>_r</code> entries are expected after you upgrade. See <a href="/docs/rendering-tiers#hooks">Rendering tiers</a>.
        </li>
        {/* source: PR #508 (F560), table "Measured": a 521-component app, brust build --dev, tiers by file and name */}
        <li>
          <strong>On an app of 521 components, 60 components moved to a lighter tier and none to a heavier one (#508).</strong> Measured with <code>brust build --dev</code>: React 406 → 348, native 26 → 86, static 89 → 95. Two of the 348 React entries are the new copies.
        </li>
      </ul>

      <h2 id="alpha-52">2.0.0-alpha.52 · 20 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.51: #505 (ledger F555, F556, F557) and #506 (F558, F559); the docs fix F565 */}
      <p>This version makes a long <code>&amp;&amp;</code>, <code>||</code>, <code>??</code> or <code>?.</code> chain compile to a template that grows with the chain instead of doubling at every operand, warns when a template is huge, and makes <code>brust start</code> load only the templates a route renders, which cuts its memory and start-up time.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #505 (F556); packages/brust/src/build/index.ts (the 1 MB warning); packages/brust/test/build-large-template.test.ts; the CLI docs page, anchor #large-templates */}
        <li>
          <strong><code>brust build</code> warns when a template it writes is over 1 MB (#505).</strong> The line reads <code>warning template &lt;name&gt; is &lt;n&gt; MB (&lt;source&gt;)</code> and says where the template came from. The build still succeeds, and a page under 1 MB prints nothing. A template that large is worth a look: it is often one expression printed many times over. See <a href="/docs/cli#large-templates">Large templates</a> on the CLI page.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #505 (F555); crates/brust-compiler/src/lower/server_expr.rs, lower/template.rs (Printer::test); crates/brust-compiler/tests/logical_chain.rs; size table in the PR body */}
        <li>
          <strong>A chain of <code>&amp;&amp;</code>, <code>||</code> or <code>??</code> no longer doubles (or triples) the template text at every operand (#505).</strong> The compiler printed the left side of each operator more than once, so 16 operands of <code>&amp;&amp;</code> became one condition of 1,769,795 bytes, and <code>??</code> grew by a factor of three per operand. A real app with such a chain in a component placed in many pages produced templates of megabytes each, and <code>brust start</code> used gigabytes of memory to load them. Each operand is now printed once or a fixed number of times: the same 16-operand <code>&amp;&amp;</code> or <code>||</code> chain is 959 bytes, a <code>??</code> chain 1,541 bytes. The rendered HTML is unchanged.
        </li>
        {/* source: PR #505 (F557); crates/brust-compiler/src/lower/server_expr.rs (optional member / index path under one guard); crates/brust-compiler/tests/logical_chain.rs (16-deep optional path) */}
        <li>
          <strong>An optional chain such as <code>a?.b?.c</code> no longer triples the template text at every <code>?.</code> (#505).</strong> Each optional link printed its target three times. The path is now printed once under one guard that covers every optional link, as JavaScript short-circuits the whole chain. The rendered HTML is unchanged.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #506 (F558, F559); packages/brust/src/build/index.ts (renderedTemplates, BRUST_BUILD_ALL_TEMPLATES); crates/brust-core (the manifest walk reads the templates of the route chains); the CLI docs page, section Build */}
        <li>
          <strong>A build writes, and <code>brust start</code> reads and compiles, only the templates of pages and layouts (#506).</strong> A route renders its pages and layouts by name; a component you place in a page is already printed inside that page&rsquo;s template. <code>dist/jinja/</code> and the Cloudflare Worker bundle now hold those templates only, and a component that is not a page or layout has no <code>dist/jinja/&lt;component&gt;.jinja</code> of its own. If a script of yours reads one of those files, build with <code>BRUST_BUILD_ALL_TEMPLATES=1</code>: it writes every component&rsquo;s template again, to read what one component compiles to, and the server ignores the extra files. Rendered output, the manifest and the request path are unchanged.
        </li>
        {/* source: PR #506 (F558, F559), table "Numbers": an app build with 148 templates, 33.1 MB of template text, 4 rendered by name; Linux, debug build */}
        <li>
          <strong>On an app with 148 components, the template side of start-up fell from 145 MB to 44 MB resident and from about 1 second to 0.2 seconds (#506).</strong> Of its 33.1 MB of template text, 4 templates (6.6 MB) are rendered by name, and <code>dist/jinja</code> went from 33.1 MB to 6.6 MB. These were measured on Linux with a debug build.
        </li>
      </ul>

      <h2 id="alpha-51">2.0.0-alpha.51 · 18 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.50: #503 (ledger F552, F553) */}
      <p>This version lets a loader render the route&rsquo;s own page at any error status, such as a 403 page or a 503 maintenance page, and makes a mistyped <code>||</code> in a cache expression say what to write instead.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #503 (F552); packages/brust/src/routes.ts (renderStatus, notFound), packages/brust/src/handlers.ts (verdictJson); crates/brust-core/src/pipeline.rs (Verdict::Render); packages/brust/test/worker.test.ts; tests/server/render-status.chromium.test.ts; the Loaders docs page, section Not found, error pages, redirect, errors */}
        <li>
          <strong>A loader can render the route&rsquo;s own page at any status from 400 to 599 with <code>renderStatus(status, data)</code> (#503).</strong> Return it from a loader, as you do <code>notFound()</code>: a 403 page for a visitor without access, a 451, a 503 maintenance page. The page is the route&rsquo;s own, with its layouts; the verdict&rsquo;s <code>data</code> is merged over the parent loaders&rsquo; data, and the loaders&rsquo; response headers and store values apply. It is exported from <code>@brust/core</code> wherever <code>notFound</code> is. A status outside 400–599 throws when the loader calls it: use <code>redirect()</code> for a 3xx, and return the data for a 200. <code>notFound(data)</code> is unchanged and equals <code>renderStatus(404, data)</code>.
        </li>
        {/* source: PR #503 (F552); crates/brust-core/src/pipeline.rs (cacheable = false for a render verdict); tests/server/render-status.chromium.test.ts (never stored on a cached route; client navigation swaps the page in like a notFound page) */}
        <li>
          <strong>A page rendered by <code>renderStatus</code> is never stored in the page cache, and client navigation shows it like a not-found page (#503).</strong> The loader runs on every request, so a 403 for one visitor is never served to another. When a visitor follows a link to such a page, the browser swaps it in with its status, as it does for <code>notFound()</code>, and does not keep it in the client cache. Use <code>httpError()</code> instead when the answer is a body and not a page, such as a JSON error for an API or a plain-text 429: it renders no template and no layout.
        </li>
        {/* source: PR #503 (F552); the PR's --target static note: the build fails with 'ssg-render … status N, want 200 (or a redirect())' */}
        <li>
          <strong><code>brust build --target static</code> refuses a page that renders at an error status (#503).</strong> As with <code>notFound()</code> returned from an ordinary route, the build fails with <code>ssg-render</code> and the status it got, because a static file cannot answer at a status other than 200.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #503 (F552); packages/brust/src/handlers.ts (verdictJson decides on render === true, not on status 404) */}
        <li>
          <strong>A hand-built verdict is judged by its <code>render</code> field, not by its status (#503).</strong> Before, any verdict with a status other than 404 became a redirect to <code>/</code>, so a verdict such as <code>{'{ status: 403, render: true }'}</code> sent the visitor to the home page instead of showing the page. Now a verdict with <code>render: true</code> renders at its status, and one with a status outside 400–599 is a loader error (500) and never a redirect. Verdicts built with <code>notFound()</code>, <code>renderStatus()</code> and <code>redirect()</code> behave as documented.
        </li>
        {/* source: PR #503 (F553); crates/brust-core/src/cache/key_expr.rs (js_operator_hint); website/lib/cache-key.ts; the Caching docs page */}
        <li>
          <strong>A cache expression written with <code>||</code> or <code>&amp;&amp;</code> now fails with a message that names the function to write (#503).</strong> <code>{'cookie(a) || query(b)'}</code> used to fail with <code>trailing input at byte N</code>. It now says <code>{"cache expression: '||' is not an operator: write or(a, b)"}</code> (and <code>and(a, b)</code> for <code>&amp;&amp;</code>). No new syntax: several conditions are still written <code>or(a, b)</code> and <code>and(a, b)</code>, and other trailing input keeps the generic message. The Caching page says so, and its playground shows the same text.
        </li>
      </ul>

      <h2 id="alpha-50">2.0.0-alpha.50 · 13 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.49: #499 (ledger F549), #500 (F548) and #501 (F550) */}
      <p>This version stops <code>compileComponent</code> from running code in the source it compiles, lets runtime components place React islands that mount in the browser, and adds an opt-in way to keep exposed modules from changing the chunks of unrelated components. If you pass sources you do not fully trust to <code>compileComponent</code>, upgrade.</p>

      <h3>Security</h3>
      <ul>
        {/* source: PR #501 (F550); packages/brust/src/compile/index.ts (checkMacros, checkImportAttributes, sourceScanner), packages/brust/src/compile/client.ts; packages/brust/test/compile-no-macros.test.ts */}
        <li>
          <strong><code>compileComponent</code> no longer runs code from the source it compiles (#501).</strong> A source that imported a Bun macro (<code>{'import { x } from "…" with { type: "macro" }'}</code>) had that macro function run on the server while the source was scanned or bundled, even when the result was <code>ok: false</code>. Every scan and bundle step on the compile path now runs with macros disabled, and a macro import is refused first, as <code>runtime-macro</code> with its position, before the compiler or any bundle sees the source. Any other import attribute (<code>{'with { type: "json" }'}</code>), on an import, a re-export or a dynamic <code>import()</code>, is refused as <code>runtime-import</code>. You are affected only if your app passes <code>compileComponent</code> a source it does not fully trust. Builds are not affected: they read only your app&rsquo;s own source and installed packages.
        </li>
      </ul>

      <h3>New</h3>
      <ul>
        {/* source: PR #500 (F548) and the ledger follow-up F551 (the known limit); packages/brust/src/build/config.ts (parseIslands), build/compile.ts, build/manifest.ts (runtime.islands); packages/brust/src/compile/index.ts (listedIsland, artifact.islands); crates/brust-core/src/components.rs (register: islands); tests/server/rc-client-islands.chromium.test.ts; the Runtime components docs page, section React islands from your build */}
        <li>
          <strong>A runtime component can place a React island from your build; the browser mounts it (#500).</strong> List the export in <code>[build] islands = [&quot;shop/sdk.tsx#Motion&quot;]</code>, and the module must also be in <code>[build] expose</code>. The build compiles each listed export as an island even when no route renders it, with a chunk and a <code>manifest.runtime.islands</code> entry. A listed entry that does not exist or is not a React component fails the build. <code>compileComponent</code> then prints the island&rsquo;s host with the props you pass and nothing inside, adds its id to the artifact&rsquo;s new <code>islands</code> field, and the page loads the build&rsquo;s chunk once however many slots place it. The island is not server-rendered. An artifact that names an island the build does not list is refused at registration; an unlisted React component is refused as before. <strong>Known limit:</strong> a listed component is bundled into its own island chunk together with its exposed module, so in the browser that module has a second instance next to the exposed <code>x-</code> file. A store defined in it is still one store, because stores register by name; any other module-level state is not shared. The <code>expose-isolated-duplicate</code> warning does not report this.
        </li>
        {/* source: PR #499 (F549); packages/brust/src/build/bundle.ts (buildClientChunks, exposedUrlPlugin, duplicatedModules), packages/brust/src/build/config.ts (parseExposeIsolated); packages/brust/test/build-expose-isolated.test.ts; tests/server/expose-isolated.chromium.test.ts; the Runtime components docs page, section When an exposed module makes another component heavier */}
        <li>
          <strong><code>[build] expose_isolated = true</code> keeps an exposed module from re-chunking an unrelated component (#499).</strong> By default the exposed files and your built components are one bundle, so a module that both a component and an exposed file import is hoisted into a shared chunk, and the component&rsquo;s own chunk shrinks to a stub that loads it. With <code>expose_isolated</code> the exposed files are built first, on their own, and a component imports each by its URL; the component keeps its own copy of whatever else it shares with them, and each exposed module is still one instance. The price is the copy: a module or package that both sides import runs once on each side, so a module that holds state must be exposed or reached only through an exposed module. The build prints one <code>expose-isolated-duplicate</code> warning that names every module it bundled on both sides, and an <code>expose-isolated-no-expose</code> warning if the flag is set with nothing in <code>[build] expose</code>. It is off by default, and changing it changes the build id.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #500 (F548); crates/brust-compiler/src/analyze/passes/recursion.rs (islands_client_only), passes/children.rs (island-client-only); crates/brust-compiler/tests/recursive_static.rs; tests/server/rc-client-islands.chromium.test.ts; the Rendering tiers docs page, the paragraph on client-only islands */}
        <li>
          <strong>In a component that renders itself, or that holds a <code>{'<Dynamic>'}</code> slot, a React island with per-row props is now client-only instead of turning the component into React (#500).</strong> Before, such a leaf made the whole component a React island (rules <code>nested-instance</code> and <code>recursion-unsupported</code>), server-rendered whole. Now the component keeps its static or native tier and the page prints the leaf&rsquo;s host with that row&rsquo;s props and nothing inside; the browser mounts it. The build says so with an <code>island-client-only</code> warning. <strong>The leaf is no longer in the server HTML</strong>: if it must be, render the island outside the recursive component, or map over the list in the route component. Plain nested lists and mutual recursion are unchanged.
        </li>
        {/* source: PR #500 (F548); packages/brust/src/build/bundle.ts (islandShim: createRoot for an empty host); packages/brust/test/island-shim-commit.test.ts; docs/shadcn-coverage.md */}
        <li>
          <strong>A React island whose host arrives empty now mounts instead of hydrating (#500).</strong> The island shim hydrates a host that has server HTML and mounts one that has none with <code>createRoot</code>; one chunk serves both. A page with a server-rendered island behaves as before. In the shadcn coverage report the measured pages that load an island chunk (dropdown-menu, resizable, tabs, tooltip) grew by 1 KB gzip each.
        </li>
      </ul>

      <h2 id="alpha-49">2.0.0-alpha.49 · 13 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.48: #496 (ledger F547) and #497 (ledger F546) */}
      <p>This version lets an app render its own runtime-component islands, and compresses buffered action replies for clients that accept gzip.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #497 (F546); crates/brust-core/src/components.rs (register, island_slot); packages/brust/src/routes.ts (the island artifact type); the Runtime components docs page, section Islands you render yourself */}
        <li>
          <strong>A runtime component can be an island that your app builds and renders itself (#497).</strong> <code>components.resolve</code> may return <code>{'{ v: 1, build, id, tier: "island", client }'}</code> with no <code>jinja</code>. <code>client</code> is your own ES module: it pushes a hydrate function onto <code>globalThis.__brustIslands</code>. The <code>{'<Dynamic>'}</code> slot prints the same <code>&lt;brust-island&gt;</code> host a built React island gets, so hydration, <code>data-hydrated</code>, <code>data-committed</code> and disposal on SPA navigation work as they do for built islands. <code>compileComponent</code> never produces an island artifact; you build it yourself.
        </li>
        {/* source: PR #497 (F546); crates/brust-core/src/components.rs (HtmlCache, MAX_SLOT_OUTPUT_BYTES, HTML_CACHE_BYTES); packages/brust/src/handlers.ts (resolveComponents: renders); crates/brust-core/tests/runtime_components.rs */}
        <li>
          <strong>The new optional <code>components.render(ref, props, {'{ build, page: { id, total } }'})</code> returns the HTML of an island&rsquo;s slot (#497).</strong> It is placed inside the host as you give it, so escape what you put in it. A page render makes at most one extra worker call, in which <code>render</code> runs once per distinct (ref, props), in parallel; <code>page.id</code> is the same for every call of one page render and <code>page.total</code> is the number of calls in the batch. The HTML is cached per (ref, artifact, props), within <code>[components] cache_entries</code> and 64 MiB, and again in the page cache, so <strong><code>render</code> must depend only on <code>(ref, props)</code></strong>: reading a cookie, the user or the time would hand one visitor&rsquo;s output to the next. Returning <code>null</code> (or having no <code>render</code>) prints an empty host. A throw, an answer over 4 MiB or no answer prints an empty host and keeps that page out of the cache. The HTML of one page counts against <code>[server] max_loader_response_bytes</code>.
        </li>
        {/* source: PR #497 (F546); crates/brust-core/src/components.rs (chunk, MAX_CLIENT_BYTES); the Runtime components docs page, section Islands you render yourself */}
        <li>
          <strong>The island&rsquo;s <code>client</code> module is served from its own URL, and its <code>id</code> must change whenever its code does (#497).</strong> It is served at <code>/_brust/rc/&lt;build&gt;/&lt;ref&gt;/&lt;id&gt;.js</code>, at most 256 KiB, with <code>Cache-Control: immutable</code> and gzip for clients that accept it. It may import other same-origin modules by absolute path; brust neither bundles nor rewrites them, and <code>[csp]</code> still blocks a cross-origin import. The page gets the island runtime even when it is otherwise all static.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #496 (F547); crates/brust-core/src/actions.rs (gzip_reply); crates/brust-core/src/compress.rs; tests/server/action-gzip.test.ts; the Actions docs page, section Compression */}
        <li>
          <strong>Buffered action replies are now gzip-compressed for clients that accept gzip (#496).</strong> A reply is compressed when it is 1 KiB or more, has a text, JSON, JavaScript, XML or SVG content type, has no <code>Content-Encoding</code>, <code>Content-Range</code> or <code>Cache-Control: no-transform</code>, is not a 204, 206 or 304, and gzip makes it smaller. It gets <code>Content-Encoding: gzip</code>; a strong <code>ETag</code> is dropped because the bytes change, and a weak one stays. Every reply that passes the rules except the client&rsquo;s <code>Accept-Encoding</code> carries <code>Vary: Accept-Encoding</code>. Streamed replies, built-in replies and 101 upgrades are not touched. <strong>If one reply holds a secret token (a CSRF token, say) next to input the request reflected back, set <code>Cache-Control: no-transform</code> on it</strong>: compression can let a party who controls the reflected part learn the secret from the size. The replies most exposed are those of <code>GET</code> actions and of servers with <code>cross_site = &quot;allow&quot;</code>.
        </li>
        {/* source: PR #497 (F546); crates/brust-core/src/components.rs (register: the same-ref refusal) */}
        <li>
          <strong>A runtime component ref that registers again with the same <code>id</code> but different client code is now refused, for every artifact that has a client (#497).</strong> The chunk URL is cached for good, so new code under an old id would be served stale. Change the <code>id</code> whenever the client changes; a content hash works.
        </li>
        {/* source: PR #496 (F547) review note; crates/brust-core/src/actions.rs (cross_site_verdict); the Actions docs page, sections Errors and limits and Calling across origins */}
        <li>
          <strong>The Actions docs now say what the cross-site guard refuses: every cross-site request other than <code>GET</code>, <code>HEAD</code> and <code>OPTIONS</code> (#496).</strong> They said <code>POST</code>. The behaviour is unchanged.
        </li>
      </ul>

      <h2 id="alpha-48">2.0.0-alpha.48 · 13 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.47: #493 (ledger F545) */}
      <p>This version lets code outside React know when a React island has committed its tree, which <code>data-hydrated</code> never meant.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #493 (F545); packages/runtime-dom/src/island.ts (hydrateHost); packages/brust/src/build/bundle.ts (islandShim, __Commit); tests/server/island-committed.chromium.test.ts */}
        <li>
          <strong>A React island now tells you when its tree has committed (#493).</strong> <code>data-hydrated=&quot;1&quot;</code> is set as soon as the island&rsquo;s hydrate call returns, but <code>hydrateRoot</code> and <code>createRoot().render()</code> only schedule the render, so React may not have rendered yet. Once the island&rsquo;s root has committed, its <code>&lt;brust-island&gt;</code> host gets <code>data-committed=&quot;1&quot;</code> and dispatches a bubbling <code>brust:island</code> event with <code>detail: {'{'} id, phase: &apos;committed&apos; {'}'}</code>, where <code>id</code> is the host&rsquo;s <code>data-id</code>. It works for hydrated islands and for <code>client_only</code> ones that mount with <code>createRoot</code>. The signal fires once per host and never for a host that has left the page. <code>data-committed</code> always comes after <code>data-hydrated</code>; <code>data-hydrated</code> keeps its meaning and timing. brust renders the root inside a small wrapper that adds no element and does not change <code>useId</code> values, so server and client markup stay the same. See <a href="/docs/rendering-tiers">Rendering tiers</a>.
        </li>
        {/* source: PR #493 (F545); packages/runtime-dom/README.md; the Rendering tiers docs page, section When an island is ready */}
        <li>
          <strong>Code that may run late checks the attribute first (#493).</strong> The event fires once, so a listener added after it would never hear it. Test <code>host.getAttribute(&apos;data-committed&apos;) === &apos;1&apos;</code> and only otherwise listen with <code>host.addEventListener(&apos;brust:island&apos;, run, {'{'} once: true {'}'})</code>.
        </li>
        {/* source: PR #493 (F545); packages/runtime-dom/src/island.ts (IslandHydrate, IslandEventDetail); packages/runtime-dom/test/island.test.ts */}
        <li>
          <strong>A hand-written island hydrate function can take a third argument, <code>committed()</code> (#493).</strong> Call it when the island&rsquo;s tree has committed and the runtime sets the attribute and sends the event. A function with two arguments still works; it never signals. A <code>committed()</code> called while the hydrate function is still running waits until it has returned, and a hydrate function that throws never signals. The runtime exports the type of the event&rsquo;s <code>detail</code> as <code>IslandEventDetail</code>.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #493 (F545); the Rendering tiers docs page, section When an island is ready; packages/runtime-dom/README.md */}
        <li>
          <strong>The signal covers the island&rsquo;s root, not every <code>&lt;Suspense&gt;</code> boundary inside it (#493).</strong> React may hydrate the content of an inner boundary after the root has committed, and that later hydration sends no event. Do not read the event as &ldquo;every part of this island is interactive&rdquo; when the island holds a <code>&lt;Suspense&gt;</code> boundary.
        </li>
        {/* source: PR #493 (F545); docs/react-coverage.md; docs/runtime-budget.json */}
        <li>
          <strong>Pages that load an island carry about 0.2 KiB more client JavaScript (#493).</strong> The island part of the runtime grew by the signal above; the measured runtime for a React-tier page in the React coverage report went from 4.3 to 4.5 KiB (gzip). Nothing to rebuild beyond upgrading.
        </li>
      </ul>

      <h2 id="alpha-47">2.0.0-alpha.47 · 12 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.46: #491 (ledger F544) */}
      <p>This version closes the gaps that kept some apps from replacing a hand-written Content Security Policy with <code>[csp]</code>: more directives, <code>default-src &apos;none&apos;</code>, a per-request host, a per-deploy switch and a policy under <code>brust dev</code>. It also sends <code>form-action</code> whenever <code>[csp]</code> is on, which can block a form that posts to another origin.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #491 (F544); crates/brust-core/src/csp.rs (compose); packages/brust/src/config.ts (CSP_LISTS, checkCsp) */}
        <li>
          <strong><code>[csp]</code> has keys for the directives apps most often had to write by hand (#491).</strong> <code>form_action</code>, <code>frame_src</code>, <code>media_src</code>, <code>worker_src</code>, <code>manifest_src</code> and <code>object_src</code> are lists, and <code>default_src</code> and <code>base_uri</code> take <code>&quot;self&quot;</code> (the default) or <code>&quot;none&quot;</code>. The <code>frame_src</code>, <code>media_src</code>, <code>worker_src</code> and <code>manifest_src</code> directives are sent only when you set them, with <code>&apos;self&apos;</code> first. <code>object-src</code> stays <code>&apos;none&apos;</code> unless you list sources in <code>object_src</code>. A misspelt key or value is still a startup error. See <a href="/docs/csp">Content Security Policy</a>.
        </li>
        {/* source: PR #491 (F544); crates/brust-core/src/csp.rs (compose); tests/server/csp-gaps.chromium.test.ts */}
        <li>
          <strong><code>default_src = &quot;none&quot;</code> works without breaking brust&rsquo;s own scripts, fetches and assets (#491).</strong> With it, nothing falls back to your origin, so brust names what its runtime loads: <code>script-src</code> and <code>style-src-elem</code> as before, and <code>connect-src</code>, <code>img-src</code> and <code>font-src</code> with <code>&apos;self&apos;</code> (navigation and prefetch fetches, actions and your WebSockets; the images a navigation preloads and those brust-built CSS serves; the fonts it serves). Frames, media, workers and manifests stay closed until you list them, and then only what you list is allowed. A served browser test runs an island, an action, a WebSocket and SPA navigation with the progress bar under this policy with no violations.
        </li>
        {/* source: PR #491 (F544); crates/brust-core/src/csp.rs (safe_host, expand_host, stamp); crates/brust-server/src/server/mod.rs; crates/brust-wasm/src/entry.rs */}
        <li>
          <strong>A source can use <code>{'{host}'}</code>, the host the request was sent to (#491).</strong> <code>connect_src = [&quot;wss://{'{host}'}&quot;]</code> allows each page&rsquo;s socket on its own host name when one app answers to several. The value is the request&rsquo;s authority with its port, and it is used only when it is a plain host name or IP address with an optional port: any other <code>Host</code> header drops the source from that response and is never copied into the header. <code>{'{host}'}</code> is refused in <code>script_src</code> and in <code>object_src</code>, where a source taken from the request would let any host name that reaches your server serve script or plugins. A policy with a <code>{'{host}'}</code> source adds <code>Vary: Host</code>. A static page or the <code>public/</code> rule on Cloudflare has no request, so the build leaves those sources out and prints a warning (<code>ssg-csp-host</code>, <code>cf-csp-host</code>).
        </li>
        {/* source: PR #491 (F544); packages/brust/src/config.ts (withCspEnv); crates/brust-wasm/src/config.rs (parse_with_csp_mode); packages/brust/src/build/cf-entry.ts; packages/brust/src/build/cloudflare.ts */}
        <li>
          <strong><code>BRUST_CSP_MODE</code> switches the policy per deploy without editing <code>brust.toml</code> (#491).</strong> Read when <code>brust start</code> or the Worker starts: <code>off</code> sends no policy; <code>report-only</code> or <code>enforce</code> sends it in that mode, from your <code>[csp]</code> table even when <code>enabled</code> is not true (or the default policy when there is no table). Any other value stops startup. On Cloudflare it is a Worker variable, and the build now ships the <code>[csp]</code> table in the Worker&rsquo;s config even when it is off so the variable can turn it on. It reaches only pages a server or Worker renders: <code>--target static</code> pages and HTML files in <code>public/</code> keep the policy written at build, and the Cloudflare build prints <code>cf-csp-public</code> when <code>public/</code> holds HTML.
        </li>
        {/* source: PR #491 (F544); packages/brust/src/run.ts (cspOption); packages/brust/src/config.ts (dev, devMode) */}
        <li>
          <strong><code>[csp] dev = true</code> sends the policy under <code>brust dev</code> too (#491).</strong> It goes out in <code>dev_mode</code> (<code>report-only</code> by default) with <code>style-src-elem &apos;unsafe-inline&apos;</code> added for the error overlay&rsquo;s styles; the dev client, the devtools and their WebSocket are same-origin and already covered by <code>&apos;self&apos;</code>. <code>brust start</code> never gets that addition. Without <code>dev = true</code>, <code>brust dev</code> still sends no policy.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #491 (F544); crates/brust-core/src/csp.rs (compose) */}
        <li>
          <strong>With <code>[csp]</code> on, brust now always sends <code>form-action &apos;self&apos;</code>, so a form that posts to another origin is blocked (#491).</strong> <code>form-action</code> does not fall back to <code>default-src</code>, so an app with <code>[csp]</code> had no form restriction before. Forms that post to your own app, actions included, are unaffected. Add the other origin to <code>form_action</code>, for example <code>form_action = [&quot;https://pay.example.com&quot;]</code>, before upgrading; with <code>mode = &quot;report-only&quot;</code> the browser only reports it. The directive is part of the policy in every place brust sends it, static pages included.
        </li>
        {/* source: PR #491 (F544); crates/brust-core/src/csp.rs (Resolved::stamp) */}
        <li>
          <strong>A response that already has a <code>Content-Security-Policy-Report-Only</code> header now keeps brust from adding its own (#491).</strong> Before, only a response with the same kind of header was left alone, so a loader&rsquo;s report-only policy could end up beside brust&rsquo;s enforced one. Now a loader that sets either header owns the response&rsquo;s policy and brust adds neither.
        </li>
      </ul>

      <h2 id="alpha-46">2.0.0-alpha.46 · 12 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.45: #487, #489 (ledger F541, F543) */}
      <p>This version makes <code>[csp]</code> work for static builds and stops two servers that share an L2 cache from serving each other&rsquo;s pages when their runtime configuration differs.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #489 (F541); packages/brust/src/build/static.ts; crates/brust-core/src/csp.rs; packages/brust/test/static-csp.test.ts */}
        <li>
          <strong>With <code>[csp]</code> on, <code>brust build --target static</code> pages now carry the same policy as <code>brust start</code> (#489).</strong> Every page, the default 404 page included, opens its <code>&lt;head&gt;</code> with <code>&lt;meta http-equiv=&quot;Content-Security-Policy&quot;&gt;</code> (right after a <code>&lt;meta charset&gt;</code> that starts the head, otherwise first), with the same hashes for brust&rsquo;s own inline scripts. Browsers ignore <code>frame-ancestors</code>, <code>report-uri</code>, <code>report-to</code> and <code>sandbox</code> in a meta tag, so those go into the one <code>/*</code> rule of <code>dist/static/_headers</code> as a <code>Content-Security-Policy</code> header, which Cloudflare Pages and Workers Static Assets send for every path; on another host, send that header from its own configuration. A page without a <code>&lt;head&gt;</code> stops the build, so no page is left without a policy. See <a href="/docs/csp">Content Security Policy</a>.
        </li>
        {/* source: PR #489 (F541); packages/brust/src/build/cloudflare.ts; packages/brust/src/build/cf-assets.ts; packages/brust/test/cf-build.test.ts */}
        <li>
          <strong>With <code>--target cloudflare</code>, HTML files you put in <code>public/</code> get the policy too (#489).</strong> The Worker already sent the header for the pages it renders, but the platform serves <code>public/</code> HTML itself. When there is at least one such file, the build adds the same policy to the <code>/*</code> rule of <code>dist/cf/assets/_headers</code>; with no <code>.html</code> there, nothing is added.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #487 (F543); crates/brust-core/src/l2.rs; crates/brust-core/src/core.rs; crates/brust-server/tests/l2.rs */}
        <li>
          <strong>Two servers that share one L2 cache and run the same build with different runtime settings no longer serve each other&rsquo;s pages (#487).</strong> The shared key held only the build id, but each process writes its own values into a page: the actions prefix and client settings, the base path, and the <code>generator</code> meta (and, under <code>[csp]</code>, the hashes of those scripts). A config-only deploy, or staging and production on one Redis, could therefore read a body with the other&rsquo;s tags, and under <code>[csp]</code> a script whose hash was not in the serving process&rsquo;s header. The key now also carries an 8-character fingerprint of those values. Servers with the same settings still share entries.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #487 (F543); crates/brust-core/src/l2.rs */}
        <li>
          <strong>The first start after upgrading reads none of the old shared-cache entries (#487).</strong> The key format changed, so existing L2 entries are no longer read and are left to expire by their own TTL; pages are rendered once and cached again under the new key. Invalidation by tag, path or prefix still reaches the entries of the current fingerprint. Nothing to rebuild beyond upgrading.
        </li>
        {/* source: PR #489 (F541); packages/brust/src/build/static.ts; packages/brust/test/static-csp.test.ts */}
        <li>
          <strong>Limits of the static policy (#489).</strong> A meta tag cannot name a report URI, so violations of the meta policy are not reported anywhere; a report sent through the <code>_headers</code> header covers only the directives in it. <code>mode = &quot;report-only&quot;</code> cannot be a meta tag either: in that mode the pages get no meta and the whole policy goes into the <code>/*</code> rule as <code>Content-Security-Policy-Report-Only</code>. A policy that only one page sets (a loader&rsquo;s own header) is dropped from <code>_headers</code> with a build warning, and that page still gets its own meta. <code>brust dev</code> still sends no policy.
        </li>
      </ul>

      <h2 id="alpha-45">2.0.0-alpha.45 · 12 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.44: #484–#486 (ledger F538, F539, F542) */}
      <p>This version adds an opt-in, hash-based <code>Content-Security-Policy</code>, makes the facts <code>compileComponent</code> returns for each handler report what the handler writes, and stops <code>brust dev</code> from adding its scripts to HTML your own routes return.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #486 (F539); crates/brust-core/src/csp.rs; packages/brust/src/config.ts; the Content Security Policy page */}
        <li>
          <strong>A new <code>[csp]</code> section makes brust send a strict <code>Content-Security-Policy</code> header (#486).</strong> It is off by default; with <code>enabled = true</code> every HTML response of <code>brust start</code> (and every page a Cloudflare Worker renders with <code>--target cloudflare</code>) gets <code>script-src &apos;self&apos;</code> plus a <code>sha256</code> hash for each inline script brust itself writes, such as the base path and actions globals. <code>mode</code> is <code>&quot;enforce&quot;</code> or <code>&quot;report-only&quot;</code>, and <code>script_src</code>, <code>style_src</code>, <code>connect_src</code>, <code>img_src</code>, <code>font_src</code>, <code>frame_ancestors</code> and <code>report_uri</code> add sources. A loader that sets its own <code>Content-Security-Policy</code> keeps it. Inline scripts you write yourself are blocked in <code>enforce</code> mode; start in <code>report-only</code> on an existing app. See <a href="/docs/csp">Content Security Policy</a>.
        </li>
        {/* source: PR #486 (F539); crates/brust-core/src/csp.rs; packages/brust/src/config.ts */}
        <li>
          <strong><code>script_src</code> refuses the sources that would void the hashes, and a misspelt key is an error (#486).</strong> <code>&apos;unsafe-inline&apos;</code>, <code>&apos;unsafe-eval&apos;</code>, <code>&apos;unsafe-hashes&apos;</code>, a host of just <code>*</code> and bare schemes such as <code>https:</code>, <code>data:</code> and <code>blob:</code> are refused with an error that names the entry unless you also set <code>script_src_unsafe = true</code>; <code>&apos;strict-dynamic&apos;</code> is refused always, because it would block every script brust adds. The same applies to an unknown key under <code>[csp]</code>.
        </li>
        {/* source: PR #485 (F538); crates/brust-compiler/src/analyze/facts/effects.rs; packages/brust/src/compile/index.ts; the Runtime components page */}
        <li>
          <strong>The facts <code>compileComponent</code> returns now say what each handler writes, reads and reaches (#485).</strong> Before, a handler such as <code>{'{'}(e) =&gt; {'{'} e.currentTarget.innerHTML = html; setN(n + 1) {'}'}{'}'}</code> reported only the setter as a callee, so a check that allowed only setter and local callees accepted it. Each entry of <code>facts.handlers</code> now also has <code>writes</code> (every assignment, <code>++</code>, <code>delete</code> and destructuring or loop target, with a <code>target</code> and the written <code>path</code>), <code>readsParams</code>, <code>globals</code> and <code>reaches</code>, and <code>facts.functions</code> lists the same facts for each local function a handler reaches by call, by name or through an alias. A write&rsquo;s <code>target</code> is <code>local</code>, <code>param</code>, <code>param-member</code>, <code>prop-member</code>, <code>closure</code>, <code>closure-member</code>, <code>global</code>, <code>global-member</code> or <code>other</code>; what the walk cannot trace is <code>other</code> (or an <code>unknown</code> callee), never left out. The facts are still a report, not a sandbox: allow-list writes with target <code>local</code> and callees of kind <code>setter</code> or <code>local</code>. Writes inside <code>useEffect</code>, callback refs and module-level code are not listed; <code>hooks</code>, <code>attrs</code> and <code>globals</code> name them.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #484 (F542); packages/brust/src/dev/proxy.ts; packages/brust/test/dev-proxy-inject.test.ts */}
        <li>
          <strong><code>brust dev</code> no longer injects its client and devtools scripts into HTML that an action or an Elysia route returns (#484).</strong> Before, every <code>text/html</code> response got them, so a page of your own returned from such a route and shown in a sandboxed <code>&lt;iframe sandbox=&quot;allow-scripts&quot;&gt;</code> logged a cross-origin script error per frame. Now only a page <code>brust</code> itself rendered (including its 404 and error pages) is injected; the HTML your route returns passes through untouched. The pages the dev proxy writes itself, such as the 502 page, keep their scripts.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #485 (F538); crates/brust-compiler/src/analyze/facts/effects.rs; crates/brust-compiler/src/analyze/facts.rs; packages/brust/src/compile/index.ts */}
        <li>
          <strong>If your code reads <code>facts.handlers[].callees</code>, some <code>kind</code> values changed (#485).</strong> A call rooted at a global (<code>window.localStorage.getItem</code>, <code>navigator.sendBeacon</code>, <code>document.body.append</code>) is now <code>global-member</code>, and one rooted at a handler parameter or a name derived from it (<code>e.preventDefault</code>, <code>e.target.remove</code>) is <code>param-member</code>; both used to be <code>member</code>, which now means a chain rooted at anything else. A callback that came in from outside the component (a prop, its destructured name, a helper&rsquo;s argument) is <code>prop</code>, or <code>prop-member</code> through a member of it, where it used to be <code>local</code>; a parameter that is reassigned, handed to a call or written to is no longer claimed as <code>prop</code>. A class, an object the file built, a loop or catch variable and a name assigned more than once are <code>unknown</code> instead of <code>local</code>. A setter counts only when it comes from React&rsquo;s own <code>useState</code> or <code>useReducer</code> (a local function that happens to be called <code>useState</code> no longer does). A handler that is not a function written in the file, such as <code>onClick={'{'}props.go{'}'}</code>, is now itself listed as a callee. A check that allowed <code>setter</code> and <code>local</code> still works and is stricter; one that matched on <code>member</code> needs the new kinds.
        </li>
        {/* source: PR #486 (F539); packages/runtime-dom/src/nav/nav.ts */}
        <li>
          <strong>The navigation progress bar&rsquo;s styles are now an adopted stylesheet, and an app rule overrides them (#486).</strong> They used to be a runtime <code>&lt;style&gt;</code> element, which a strict <code>style-src</code> blocks. The bar now builds a constructable stylesheet and adds it to <code>document.adoptedStyleSheets</code>; a browser without that support gets the <code>&lt;style&gt;</code> as before. Every selector is wrapped in <code>:where()</code>, so any rule of yours on <code>div[data-brust-bar]</code> wins over the built-in one regardless of order. The bar looks the same unless you already style it.
        </li>
        {/* source: PR #486 (F539); the Content Security Policy page (Where it applies); crates/brust-core/src/csp.rs */}
        <li>
          <strong><code>[csp]</code> does not apply under <code>brust dev</code>, <code>--target static</code> pages or the static assets of the Cloudflare target (#486).</strong> The dev overlay adds <code>&lt;style&gt;</code> elements a strict policy would block, so check your policy with <code>brust start</code>; static pages and Cloudflare assets are served by the platform, so set the header in your host&rsquo;s configuration for those. Inline-script nonces for your own scripts are not added yet.
        </li>
      </ul>

      <h2 id="alpha-44">2.0.0-alpha.44 · 12 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.43: #482 (ledger F537) */}
      <p>This version fixes <code>slice</code> on a list in a server-rendered expression, which used to slice the list&rsquo;s printed text.</p>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #482 (F537); crates/brust-jinja/src/lib.rs; crates/brust-compiler/tests/array_slice.rs */}
        <li>
          <strong><code>items.slice(a, b)</code> in a server-rendered expression now slices the list (#482).</strong> Before, the list was printed and the characters of that text were sliced, so <code>items.slice(0, 1).map(...)</code> rendered empty items and <code>items.slice(1).length</code> printed the length of the text instead of the number of items, with no error. Now it behaves like <code>Array.prototype.slice</code>: a negative index counts from the end, an omitted end means the end of the list, an index past the end is clamped, and a start at or after the end gives an empty list. The result works with <code>.length</code> and <code>.map</code>. String <code>.slice</code> is unchanged. The generated templates are the same, so there is nothing to rebuild beyond upgrading.
        </li>
      </ul>

      <h2 id="alpha-43">2.0.0-alpha.43 · 12 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.42: #479–#480 (ledger F535, F536) */}
      <p>This version makes the compiler faster on apps with long component chains and stops concurrent builds of one app from breaking each other.</p>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #480 (F536); packages/brust/src/build/pkg-src.ts; packages/brust/test/pkg-src.test.ts; packages/brust/test/build-concurrent.test.ts */}
        <li>
          <strong>Running <code>brust build</code> and <code>brust dev</code> (or two builds) of one app at the same time no longer breaks either of them (#480).</strong> Before, each run emptied and rewrote <code>.brust/pkg-src</code>, so a second run could see a package source in one place and not in another, and the build failed with <code>component-compile-divergent</code> or an <code>ENOENT</code>. Now a package source is rewritten only when its text changed, through a temporary file renamed over it, so a reader sees the old file or the new one and never a partial one. A package directory that no build references any more is removed only after it has gone unused for 10 minutes. The generated output is the same as before.
        </li>
        {/* source: PR #480 (F536); packages/brust/src/build/pkg-src.ts */}
        <li>
          <strong>A package source that cannot be written now fails the build and names the file (#480).</strong> Before, a failed write was treated like an unusable package, so the build carried on and that package&rsquo;s components were rendered with React without a message. Now the build stops with a <code>BuildError</code> that names the file and the error code.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #479 (F535); crates/brust-compiler/src/parse/mod.rs; crates/brust-compiler/tests/compile_perf.rs */}
        <li>
          <strong>The compile step is faster on apps with many components that import each other (#479).</strong> Within one compile each module is now parsed once, and the check for whether an imported module can hold an element is remembered instead of repeated. On a large app we measured the compile phase going from about 10 s to about 1.8 s with byte-identical output; your result depends on how your components import each other, and a small app saw no real change. There is no API or output change and nothing to rebuild.
        </li>
        {/* source: PR #479 (F535); crates/brust-compiler/src/analyze/modules.rs */}
        <li>
          <strong>Two components of one file that render each other now stop at an explicit guard (#479).</strong> Before, the compiler kept cloning that chain until the parser ran out of stack. Now a call site that is already being cloned keeps the shared component. The output is the same as before.
        </li>
      </ul>

      <h2 id="alpha-42">2.0.0-alpha.42 · 12 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.41: #476 (ledger F533) */}
      <p>This version makes a client navigation show the same store values as a full load of the same URL, for the keys the destination&rsquo;s loader wrote.</p>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #476 (F533); docs/store.md; packages/runtime-dom/src/nav/nav.ts; packages/runtime-dom/src/store/registry.ts; packages/runtime-dom/test/nav-store-writes.test.ts; tests/server/spa-nav.chromium.test.ts */}
        <li>
          <strong>On a client navigation, a live store now takes the keys the destination&rsquo;s loader set (#476).</strong> Before, a store the tab already used kept every client value, so the new page could show new props next to old store values. Now a key the loader set with <code>.set()</code> in that request is applied to the live store, even when the value is equal to the current one. A key the loader did not set keeps its client value. A store the tab has not used yet seeds from the page as before, and a loader that sets nothing changes nothing. This replaces the earlier rule that a live store keeps its value across a navigation. See <a href="/docs/navigation">Navigation</a> and <a href="/docs/store">Store</a>.
        </li>
        {/* source: PR #476 (F533); packages/runtime-dom/src/nav/nav.ts; packages/runtime-dom/src/mount.ts; tests/server/spa-nav.chromium.test.ts */}
        <li>
          <strong>The swap runs in a fixed order (#476).</strong> First the old page&rsquo;s effect cleanups run (native <code>onCleanup</code> and island unmounts), so they read the old values. Then the loader&rsquo;s values are applied. Then the new page mounts or hydrates, and its effects run with the new values only. This holds for native pages and islands alike, with no hydration mismatch.
        </li>
        {/* source: PR #476 (F533); tests/server/spa-nav.chromium.test.ts */}
        <li>
          <strong>A cached, prefetched or back-navigated page applies the values from its own fetch (#476).</strong> Like its props, the store values belong to the response the page came from.
        </li>
        {/* source: PR #476 (F533); packages/runtime-dom/src/store/define-store.ts; docs/store.md */}
        <li>
          <strong>A store signal can no longer be named <code>~w</code> (#476).</strong> The name carries the list of written keys in the page snapshot, so <code>defineStore</code> refuses it.
        </li>
      </ul>

      <h2 id="alpha-41">2.0.0-alpha.41 · 12 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.40: #468–#474 (ledger F529, F532; plan 2026-11-11-websocket) */}
      <p>This version adds WebSocket support to actions: write <code>app.ws()</code> in <code>actions.ts</code> and the Rust server runs the connections. See <a href="/docs/websockets">WebSockets</a>.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #468, #470, #471, #472 (F529); docs/websockets.md */}
        <li>
          <strong><code>app.ws()</code> in <code>actions.ts</code> serves WebSockets under the actions prefix (#468, #470–#472).</strong> The server does the handshake, the frames, the pings and the limits, and your handlers run in a worker. A socket stays on the worker that accepted the upgrade for its whole life. <code>ws.subscribe(topic)</code> and <code>ws.publish(topic, data)</code> reach sockets on every worker.
        </li>
        {/* source: PR #468, #471 (F529); crates/brust-core/src/config.rs (DEFAULT_WS_*); docs/websockets.md */}
        <li>
          <strong>The new <code>[actions.ws]</code> table sets the limits (#468, #471).</strong> The defaults are a 1 MiB message (<code>max_payload_bytes</code>), 120 s without a frame from the client (<code>idle_timeout_s</code>), a ping every 30 s (<code>ping_interval_s</code>), 10000 open sockets (<code>max_connections</code>) and 1 MiB of unsent data per socket (<code>backpressure_bytes</code>). <code>enabled = false</code> turns the feature off.
        </li>
        {/* source: PR #474 (F532); docs/websockets.md */}
        <li>
          <strong><code>server.publish(topic, data)</code> works outside socket handlers (#474).</strong> It is available in an HTTP action as <code>server</code> in the Elysia context, and from module scope as <code>app.server</code> on the app you export. It sends to every subscriber on every worker. <code>app.server</code> is set when brust mounts the app, so use <code>app.server?.publish</code> and publish later. Module scope runs once in each worker, so a subscriber there runs once per worker.
        </li>
        {/* source: PR #469 (F529); packages/brust/test/dev-proxy-ws.test.ts */}
        <li>
          <strong><code>brust dev</code> relays WebSockets (#469).</strong> A refusal such as a guard&rsquo;s 401 reaches the browser as that status. When the app restarts, the browser socket closes with 1012 &ldquo;service restart&rdquo;.
        </li>
      </ul>

      <h3>Security</h3>
      <ul>
        {/* source: PR #468 (F529); crates/brust-core/tests/ws_upgrade.rs */}
        <li>
          <strong>A cross-site WebSocket upgrade is refused with 403 (#468).</strong> An upgrade is judged like a mutation under <code>[actions] cross_site = &quot;reject&quot;</code>: a foreign <code>Origin</code> is refused, a request without <code>Origin</code> is allowed, and the <code>[cors] origins</code> list is honoured.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #471 (F529); docs/websockets.md */}
        <li>
          <strong>On shutdown the server closes open sockets with 1001 &ldquo;going away&rdquo; (#471).</strong> Write the client to reconnect after 1001 and 1006, with a delay.
        </li>
        {/* source: PR #473 (F529); packages/brust/test/cf-build.test.ts; docs/actions.md */}
        <li>
          <strong><code>brust build --target cloudflare</code> refuses an app that calls <code>.ws()</code> (#473).</strong> The build warns and the app fails at startup with a message that names the target. Server-sent events are still not supported.
        </li>
      </ul>

      <h2 id="alpha-40">2.0.0-alpha.40 · 11 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.39: #466 (ledger F528) */}
      <p>This version keeps a wrapper component static when it passes its props to a list of components that render themselves.</p>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #466 (F528); crates/brust-compiler/src/analyze/passes/children.rs (fixed_droppable); crates/brust-compiler/tests/recursive_static.rs; tests/server/recursive.chromium.test.ts */}
        <li>
          <strong>A component that maps its props to a component that renders itself no longer renders with React when the route feeds it fixed props (#466).</strong> For example <code>Body({'{'} nodes {'}'})</code> returning <code>nodes.map(n =&gt; &lt;NodeView n={'{'}n{'}'} /&gt;)</code>, rendered by the route with loader data, was reported as <code>recursion-unsupported</code> and shipped client code, while the same list written inside the route was static. It now compiles to a static template, with no island and no <code>x-data</code>, and the HTML equals React&rsquo;s <code>renderToString</code>. This also holds when the wrapper is given an expression such as <code>nodes={'{'}s.nodes ?? []{'}'}</code>, which was reported as <code>island-prop</code>. A call site fed by state, and a child that is truly interactive, still render with React as before.
        </li>
      </ul>

      <h2 id="alpha-39">2.0.0-alpha.39 · 11 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.38: #456, #457, #459, #460, #461, #462, #463, #464 (ledger F517, F518, F519, F520, F521, F523, F524, F525; plan 2026-11-11-runtime-components) */}
      <p>This version can render a component whose source was stored after <code>brust build</code>: you expose some of your modules, compile a source text with <code>@brust/core/compile</code>, and place the result with <code>&lt;Dynamic&gt;</code>. A component that renders itself is now one server template, and a list wrapper that only looked interactive stays static.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #456 (F517); packages/brust/src/build/config.ts; tests/server/expose.chromium.test.ts */}
        <li>
          <strong><code>[build] expose</code> builds app modules once for runtime components (#456).</strong> A built component and a runtime component that import an exposed module share one instance in the browser, so both read and write the same store. The manifest gains a <code>runtime</code> block (<code>exposed</code> and <code>stores</code>); it is additive.
        </li>
        {/* source: PR #459 (F518); packages/brust/src/compile/index.ts; packages/brust/test/compile-component.test.ts */}
        <li>
          <strong><code>compileComponent</code> in <code>@brust/core/compile</code> compiles a source string into a runtime artifact (#459).</strong> It compiles as the build would, against the real <code>dist/</code>, and refuses what cannot be one template and one client module, with a rule name and a position.
        </li>
        {/* source: PR #460 (F520); packages/brust/src/compile/index.ts (Facts); packages/brust/test/compile-facts.test.ts */}
        <li>
          <strong><code>compileComponent</code> returns <code>facts</code> for a check of your own (#460).</strong> They list the imports, globals, hooks, tags, props, handlers with their calls, and risky constructs of the whole file, on a refused result too. They feed an allowlist; they do not prove isolation, so pair them with a Content-Security-Policy.
        </li>
        {/* source: PR #457 (F519); packages/brust/src/routes.ts (Dynamic, RuntimeComponents); tests/server/dynamic-slot.chromium.test.ts; tests/server/runtime-components.chromium.test.ts */}
        <li>
          <strong><code>&lt;Dynamic component={'{'}ref{'}'} props={'{'}…{'}'} /&gt;</code> renders a runtime component on the server (#457).</strong> The routes entry exports <code>components</code> with a <code>resolve(ref, {'{'} build {'}'})</code>. A missing, refused or failing component prints nothing and the page still answers 200. <code>brust build --target static</code>, the Cloudflare target and <code>--ssg</code> refuse an app that has a slot. New option: <code>[components] cache_entries</code>. See <a href="/docs/runtime-components">Runtime components</a>.
        </li>
        {/* source: PR #462 (F523); crates/brust-compiler/src/analyze/passes/recursion.rs (RULE, RECURSION_CAP); crates/brust-compiler/src/analyze/passes/children.rs (mutual recursion); crates/brust-jinja/src/lib.rs (recursion_limit); crates/brust-compiler/tests/recursive_static.rs */}
        <li>
          <strong>A component that renders itself compiles to one template macro, with no React island per node (#462).</strong> A tree, a menu or a comment thread that calls its own component prints on the server as a single macro, so the page carries no client code for it. It works for a component compiled with <code>compileComponent</code> and placed with <code>&lt;Dynamic&gt;</code> too. A tree nested deeper than 32 levels fails the whole render (the error names the component and the cap); it does not fall back to React. A component that cannot be one macro (it holds state, a handler, an effect, a ref or a store read, or its call to itself passes JSX children, a function, a <code>ref</code> or a spread of props) renders with React and reports the rule <code>recursion-unsupported</code> with the reason. Two components in one module that render each other are now reported as mutual recursion, not as an import cycle.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #463 (F524); crates/brust-compiler/tests/fixed_clone_static_shell.rs; tests/server/static-shell.chromium.test.ts */}
        <li>
          <strong>A static wrapper over a child that only the loader makes interactive stays static (#463).</strong> A wrapper such as a section <code>switch</code> that renders a component fed from its own props, which renders a list of switch components, is now specialised per call site, so the whole chain prints static with no client code. A repro of this shape went from a 30.6&nbsp;KB template to 5.4&nbsp;KB. The specialised copy is kept only when it makes something below it static.
        </li>
        {/* source: PR #464 (F525); packages/brust/package.json; packages/create-app/templates/blank/package.json.tmpl */}
        <li>
          <strong>brust is now tested with Elysia <code>2.0.0-rc.4</code> and <code>@elysia/eden</code> <code>2.0.0-rc.1</code> (#464).</strong> The peer range is unchanged (<code>^2.0.0-rc.0</code>), and apps from <code>create-app</code> pin the new pair.
        </li>
        {/* source: PR #461 (F521); tests/server/runtime-components.chromium.test.ts */}
        <li>
          <strong>The <a href="/docs/runtime-components">Runtime components</a> page describes the whole flow, and a served test covers it (#461).</strong> The test compiles source strings, renders them through <code>&lt;Dynamic&gt;</code>, and checks that a built component and a runtime one share one store across a client navigation.
        </li>
      </ul>

      <h2 id="alpha-38">2.0.0-alpha.38 · 5 November 2026</h2>
      {/* source: the pull request merged after v2.0.0-alpha.37: #454 (ledger F515, also F514; plan 2026-11-05-if-chain-blowup) */}
      <p>This version makes the rows of a list that never changes smaller: the server picks what each row shows, so the page no longer carries every hidden case for every row.</p>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #454 (F515); crates/brust-compiler/src/lower/template.rs (Frame.fixed); crates/brust-compiler/src/analyze/passes/children.rs (fixed_list); crates/brust-compiler/tests/fixed_rows.rs; tests/server/if-chain.chromium.test.ts */}
        <li>
          <strong>Rows of a list that never changes are decided on the server (#454).</strong> This covers a list from a module-level <code>const</code> (imported ones too, if nothing writes them), a literal, a fixed prop, or the rows of such a list. A <code>switch</code> or <code>if</code> chain in a row, or in a child rendered by it, now prints only the matching case for each row. Before, every row printed every case, hidden, so a 38-case icon <code>switch</code> over 36 rows put 36 &times; 38 icons in the page. A stateless child that is given only such row values stays static, with no <code>&lt;brust-host&gt;</code> and no client props. Other reads in the same row that follow state or a store still update in the browser. A list that can change (state, a store, a live prop, a module <code>let</code>, or a <code>const</code> written anywhere) is unchanged.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #454 (F515); crates/brust-compiler/tests/module_projection.rs (a_field_only_the_server_prints_is_not_projected) */}
        <li>
          <strong>The data sent to the browser for such a list holds only the fields the browser reads (#454).</strong> A field that only the server prints, such as <code>{'{'}it.name{'}'}</code> in a row, is no longer sent, while a field a handler reads, such as <code>id</code>, still is.
        </li>
        {/* source: PR #454 (F515); crates/brust-compiler/tests/transparent_root.rs (the finding says what makes the component interactive) */}
        <li>
          <strong>The <code>fragment-root</code> warning now says why the component is interactive (#454).</strong> The text names the cause: it holds state, handles events, runs an effect, takes a ref, reads a store, or is passed props that change in the browser.
        </li>
      </ul>

      <h2 id="alpha-37">2.0.0-alpha.37 · 5 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.36: #451–#452 (ledger F512, F511; plan 2026-11-05-if-chain-blowup) */}
      <p>This version fixes a build that never finished for a component with a long <code>if / else if</code> chain or <code>switch</code> that follows state, a store or a list row. It also stops a false &ldquo;no slot&rdquo; warning when a value is <code>undefined</code>.</p>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #452 (F511); crates/brust-compiler/src/lower/template.rs (Printer::if_chain); tests/server/if-chain.chromium.test.ts */}
        <li>
          <strong>A long <code>if / else if</code> chain, <code>switch</code> with a <code>return</code> per case, early-return chain or nested ternary no longer hangs the build (#452).</strong> When the tests followed state, a store or a row of a store-driven list, every case doubled the template, so a 38-case <code>switch</code> in such a list never finished building. Each case is now printed once, so the build time and the template grow in line with the number of cases. The page renders the same as before: one case is visible on first paint and a change shows the right case with no duplicate in the DOM.
        </li>
        {/* source: PR #451 (F512); packages/brust/src/build/bundle.ts (SLOTS_HELPER); crates/brust-core/src/pipeline.rs (note_missing_slots) */}
        <li>
          <strong>A value that is <code>undefined</code> renders like React and no longer logs <code>precompute result has no slot</code> (#451).</strong> For example, <code>arr.find(…)</code> that finds nothing on the server now renders nothing, or the falsy branch of <code>{'{'}x ? x.name : &lsquo;none&rsquo;{'}'}</code>, with no warning on every request. A genuinely missing slot still logs the warning, and its text no longer blames a stale <code>dist/jobs.js</code> as the only cause.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #452 (F511); crates/brust-compiler/src/lower/template.rs (TWICE_BUDGET, reactive-if-depth); website/pages/docs/ReactCoverage.tsx (control-flow) */}
        <li>
          <strong>Deeply nested reactive conditionals now stop the build with <code>reactive-if-depth</code> (#452).</strong> A conditional nested inside another one that follows state, a store or a list row still prints both branches, so what sits under it doubles. When one component would print more than 8 MiB of those copies, the build stops at once and names the component and the depth, instead of running out of memory. Turn the nesting into one <code>if / else if</code> chain or <code>switch</code>, or compute the choice into one value first. See <a href="/docs/react-coverage#control-flow">Early returns and switch</a>.
        </li>
      </ul>

      <h2 id="alpha-36">2.0.0-alpha.36 · 4 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.35: #441–#449 (ledger F481–F483, F492, F503–F508; plan 2026-11-04-open-rows) */}
      <p>This version adds a trailing-slash setting and closes the cache stats endpoint by default. It also fixes a form handler that rendered with React, the Cloudflare dev date, and stopping a server on Windows. If you read <code>/_brust/cache/stats</code>, see Changes before you upgrade.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #447 (F506); the Configuration docs page (trailing-slash) and the Routing docs page */}
        <li>
          <strong>Pick one trailing-slash policy with <code>[server] trailing_slash</code> (#447).</strong> <code>&quot;redirect&quot;</code> answers a GET or HEAD for <code>/about/</code> with a 308 to <code>/about</code>, keeping the query string and the base path, before route matching and the page cache. <code>&quot;ignore&quot;</code> serves both spellings from one cache entry. <code>&quot;strict&quot;</code>, the default, behaves as before: <code>/cart/</code> is a 404 and a <code>{'{*rest}'}</code> route also matches the slashed path. The value is baked in at build time, so <code>brust start</code> refuses a different one (<code>trailing-slash-mismatch</code>). See <a href="/docs/configuration#trailing-slash">Configuration</a>.
        </li>
        {/* source: PR #448 (F507), PR #449 (F508); the Configuration docs page (stats) */}
        <li>
          <strong>Control who can read <code>/_brust/cache/stats</code> with <code>[server] stats</code> (#448, #449).</strong> The setting takes <code>&quot;off&quot;</code>, <code>&quot;public&quot;</code> or <code>&quot;token&quot;</code>. With <code>&quot;token&quot;</code>, a request must send <code>Authorization: Bearer &lt;token&gt;</code>, where the token is read from <code>stats_token = &quot;env:NAME&quot;</code>. A wrong or missing token gets a 404, so the endpoint is not revealed. The response always carries <code>cache-control: no-store</code>. <code>/ping</code> stays public. On Cloudflare Workers the choice is <code>off</code> or <code>public</code>. See <a href="/docs/configuration#stats">Configuration</a>.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #445 (F483); the cookbook FormAction page */}
        <li>
          <strong>A handler written as <code>const submit = async (e) =&gt; {'{'}…{'}'}</code> builds native (#445).</strong> It used to render with React, with the warning <code>client-function-in-job … names setMsg</code>, although the same handler as an <code>async function</code> or written inline in <code>onSubmit</code> was native. The Form action cookbook page now builds as the page says.
        </li>
        {/* source: PR #443 (F482); the Cloudflare Workers docs page */}
        <li>
          <strong><code>brust dev --target cloudflare</code> starts without pinning a date (#443).</strong> The default <code>compatibility_date</code> could be newer than the workerd your wrangler installs, so <code>wrangler dev</code> refused to start. The default is now capped at the newest date your installed workerd supports. A date you set in <code>[cloudflare] compatibility_date</code> is used as written, with the warning <code>cf-compat-date</code> when workerd is older.
        </li>
        {/* source: PR #442 (F492); the Installation docs page */}
        <li>
          <strong>Windows: a server stops reliably with its launcher, and on Ctrl+Break (#442).</strong> If Windows gave the launcher&rsquo;s process id to another program, the server could keep running after the launcher died. It now compares the launcher&rsquo;s start time as well. Ctrl+Break in the console now drains the server the same way Ctrl+C does.
        </li>
        {/* source: PR #441 (F505); the Css docs page */}
        <li>
          <strong>Tailwind skips brust&rsquo;s build output in every layout (#441).</strong> Since alpha.35 Tailwind ignores <code>dist/</code> and <code>.brust/</code>, but it still scanned an out dir outside the app root, an out dir whose name holds glob characters, and, under <code>brust dev</code>, a production <code>dist/</code> left by an earlier build. All three are now skipped too.
        </li>
        {/* source: PR #446 (F481); packages/brust/src/build/bundle.ts */}
        <li>
          <strong>The <code>server-only-in-client</code> error names every island and writer (#446).</strong> When server-only code reached the browser through a loader&rsquo;s writer, the error named only the first island and writer. It now lists them all, sorted, up to three, followed by &ldquo;and N more&rdquo;.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #448 (F507); the Configuration docs page (stats) */}
        <li>
          <strong><code>/_brust/cache/stats</code> is off by default in <code>brust start</code> (#448).</strong> It used to answer any client, and behind an edge that forwards every path, every domain the app serves exposed the cache numbers. It now answers 404 unless you set <code>[server] stats = &quot;public&quot;</code> or <code>&quot;token&quot;</code>, or <code>BRUST_STATS</code>. If a monitor reads it, set one of these before you upgrade. <code>brust dev</code> keeps it public.
        </li>
      </ul>

      <h2 id="alpha-35">2.0.0-alpha.35 · 4 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.34: #433–#439 (ledger F493–F502; plan 2026-11-04-tenant-issues) */}
      <p>This version is for apps that serve many hosts, or that share one origin with another app. You can clear one host&rsquo;s cached pages, mount an app under a path, and pages built from loader data now ship less JavaScript. Two build checks are now stricter; see Changes.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #435 (F493); the Caching docs page */}
        <li>
          <strong>Clear the cached pages of one prefix only (#435).</strong> A route cached with <code>prefix: &apos;request(host)&apos;</code> keeps one copy of each page per host, but <code>cache.invalidate({'{'} path {'}'})</code> and <code>{'{'} tags {'}'}</code> cleared that page for every host. <code>cache.invalidate({'{'} prefix: &apos;a.test&apos;, path: &apos;/about&apos; {'}'})</code>, <code>{'{'} prefix, tags {'}'}</code> and <code>{'{'} prefix {'}'}</code> alone now clear only the pages stored under that exact prefix, in memory, in Redis/Dragonfly and in the Cloudflare KV and Durable Object adapters, and on every instance. <code>prefix</code> applies to pages only, so passing it together with <code>key</code> throws a <code>TypeError</code>. See <a href="/docs/caching#invalidate-prefix">Caching</a>.
        </li>
        {/* source: PR #434 (F495); the Configuration docs page */}
        <li>
          <strong>Mount an app under a path with <code>[server] base_path</code> (#434).</strong> <code>base_path = &quot;/portal&quot;</code> moves every URL brust owns under <code>/portal</code>: <code>/_brust/*</code> (client files, actions, cache), <code>/public</code>, <code>/ping</code>, the navigation and asset tags, and the <code>brust dev</code> channel. Two apps can then sit behind one path-routing proxy on one origin, in production and in dev, without merging their <code>dist/client</code> folders. Routes and the URLs you write stay real paths (<code>&apos;/portal/orders&apos;</code>). A request outside the base gets a 404, and a link outside it does a full page load. The value is baked in at build time and exported as <code>basePath</code> from <code>@brust/core</code>. See <a href="/docs/configuration#base-path">Configuration</a>.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #437 (F494), PR #439 (F502); the RenderingTiers docs page */}
        <li>
          <strong>A list over loader data renders as plain HTML, even when it is not in the page component (#437, #439).</strong> A stateless component that the page passes loader data to (<code>&lt;PageView sections={'{'}data.sections{'}'} /&gt;</code>) used to ship the runtime and <code>x-for</code>. If a row child formatted a prop with a helper (<code>formatPrice(Number(price))</code>), it rendered with React instead. Wherever every prop a stateless child receives is a value the browser never changes, brust now renders that call site as static HTML with no script, through nested components too. The same component keeps its interactive output where a parent passes state. A helper in a row now runs only for the rows whose branch renders it, so a helper that needs a field only some rows have no longer fails the page.
        </li>
        {/* source: PR #436 (F499); the ReactCoverage docs page */}
        <li>
          <strong>A <code>switch</code> that returns in every case no longer forces React (#436).</strong> <code>switch (s.type) {'{'} case &apos;hero&apos;: return &lt;Hero /&gt; … {'}'}</code> on a variable or property path, with literal cases, now compiles like an <code>if</code>/<code>return</code> chain, so the component stays static or native. Matching is strict: <code>&apos;1&apos;</code> does not match <code>1</code>. A <code>switch</code> that could fall through, uses <code>break</code>, or tests a non-literal still renders with React, and the build now names it <code>switch-fallthrough</code>.
        </li>
        {/* source: PR #433 (F497); packages/brust/src/build/tsconfig-paths.ts */}
        <li>
          <strong>No more <code>tsconfig-paths</code> warning when <code>paths</code> are in your own <code>tsconfig.json</code> (#433).</strong> The warning came up on every build whenever the file used <code>extends</code>. It now appears only when an extended file sets <code>baseUrl</code>, which changes how your aliases resolve, and it names that file.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #433 (F496); the Routing docs page */}
        <li>
          <strong>Conflicting route patterns now fail <code>brust build</code> instead of <code>brust start</code> (#433).</strong> A <code>{'{*rest}'}</code> route next to a <code>{'{slug}'}</code> route at the same level used to build and then stop the server at boot. The build now fails with <code>route-conflict</code> and names both routes. The Routing page now covers <code>{'{*rest}'}</code>, which matches the rest of the path at any depth with status 200, alongside the <code>&apos;*&apos;</code> 404 catch-all. See <a href="/docs/routing">Routing</a>.
        </li>
        {/* source: PR #438 (F501), PR #433 (F498); the Css docs page */}
        <li>
          <strong>Tailwind never scans brust&rsquo;s own build output (#438).</strong> Without a <code>.gitignore</code> covering <code>dist/</code> and <code>.brust/</code>, the second build read the first build&rsquo;s output and kept utilities your sources no longer use. Those stale utilities are now gone, which can make your stylesheet smaller. Tailwind scans the app root only: a <code>[build] source_roots</code> folder is scanned once your stylesheet names it with <code>@source</code>. See <a href="/docs/css">CSS</a>.
        </li>
        {/* source: PR #435 (F493), review note (pages stored before the upgrade) */}
        <li>
          <strong>Shared cache stores: pages stored before this version are not cleared by <code>prefix</code> (#435).</strong> With Redis, Dragonfly or the Cloudflare adapters, pages written by an earlier version were stored without a prefix, so <code>invalidate({'{'} prefix {'}'})</code> cannot find them. They expire with their TTL, or you can clear them once with <code>invalidate({'{'} path {'}'})</code> or <code>{'{'} tags {'}'}</code>.
        </li>
      </ul>

      <h2 id="alpha-34">2.0.0-alpha.34 · 3 November 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.33: #425–#431 (ledger F484–F486, F488–F491; plans 2026-11-03-windows-x64 and 2026-11-03-windows-followups) */}
      <p>brust now runs on Windows x64. Nothing changes on macOS or Linux, apart from one new CSS build error that catches a leaked local path. See <a href="/docs/installation">Installation</a>.</p>

      <h3>New</h3>
      <ul>
        {/* source: #425 (F484), #426 (F485), #427 (F486); npm/win32-x64-msvc */}
        <li>
          <strong>Windows x64 is supported (#425, #426, #427).</strong> <code>@brust/core</code> now lists <code>@brust/native-win32-x64-msvc</code>, so <code>bun create @brust/app</code>, <code>brust dev</code>, <code>brust build</code> and <code>brust start</code> work on 64-bit Windows with no Rust toolchain. Paths with backslashes, drive letters and non-ASCII folder names are handled throughout the build, so the server-only check applies on Windows exactly as on macOS and Linux. Every pull request now runs a Windows CI job: it scaffolds an app into a non-ASCII folder, builds it, serves it and checks that a client import of server-only code fails the build. Windows on ARM is not supported yet.
        </li>
        {/* source: #428 (F488); packages/brust/src/launcher-watch.ts */}
        <li>
          <strong>On Windows, a server whose launcher is killed now shuts down by itself (#428).</strong> Windows has no process groups, so killing <code>bun run start</code> from an IDE or a process manager used to leave the server running, still holding its port and the app folder. The server now checks its launcher every second, and when the launcher is gone it drains and exits, the same way it does on Ctrl+C. SIGTERM drain is still POSIX-only.
        </li>
      </ul>

      <h3>Fixes</h3>
      <ul>
        {/* source: #430 (F490) */}
        <li>
          <strong>Windows: CSS fonts and images are emitted as hashed files (#430).</strong> A <code>url()</code> in CSS used to keep the absolute local path (<code>C:\Users\…</code>) in the built stylesheet, and fonts and small images were not copied to <code>dist/client</code>. They are now copied as <code>&lt;name&gt;-&lt;hash&gt;.&lt;ext&gt;</code>, as on macOS and Linux.
        </li>
        {/* source: #430 (F490) */}
        <li>
          <strong>Windows: a dependency&rsquo;s source package resolves to the right file (#430).</strong> A package that brust builds from its source resolved to the wrong file on Windows. It now resolves to the same file the bundler uses.
        </li>
        {/* source: #431 (F491) */}
        <li>
          <strong>Windows: building from a symlinked folder works (#431).</strong> A build started inside a symlinked folder (or a link to another drive) failed with &ldquo;Cannot find module&rdquo;. The server-only and load-writer build errors now spell paths with <code>/</code> on every platform, and <code>bun create @brust/app</code> prints <code>cd ./my-app</code> on Windows instead of a full path.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: #430 (F490); docs/css.md */}
        <li>
          <strong>New build error <code>css-asset-path</code> (#430).</strong> If a CSS <code>url()</code> would still name a file on the build machine after the build (a <code>C:\…</code> or <code>\\host\…</code> path, or a path inside the app or <code>dist/</code>), the build now fails instead of shipping that path. Write the URL relative to the stylesheet, or as <code>/public/…</code>. See <a href="/docs/css">CSS</a>.
        </li>
        {/* source: #428 (F488), review note N3 */}
        <li>
          <strong>Windows: if your launcher exits after starting the server, start brust directly (#428).</strong> A server now exits when the process that started it goes away. If a process manager on Windows launches brust through a script that exits right after spawning it, point the manager at <code>brust start</code> itself.
        </li>
      </ul>

      <h2 id="alpha-33">2.0.0-alpha.33 · 29 October 2026</h2>
      {/* source: #421, #423 */}
      <p>Fixes for a build that failed on a server-only module and for streamed uploads on Cloudflare, and one small change to <code>brust dev</code>. Nothing breaks.</p>

      <h3>Fixes</h3>
      <ul>
        {/* source: #421 */}
        <li>
          <strong>Passing an imported function to other code no longer marks its module as written (#421).</strong> A call such as <code>use(addrsOf)</code> in a server module used to make the build treat that module as written, so a server-only module was pulled into the client islands that import it and the build failed with &ldquo;server-only code in a browser bundle&rdquo;. That no longer happens, and re-exports through barrels are followed. Writing to a function as an object (<code>fn.x = ...</code>, <code>Object.assign(fn, ...)</code>) still counts, and so do <code>let</code> and <code>class</code> exports. When server-only code does reach a browser bundle this way, the error now names the chain: the island, the writer, and the module judged written.
        </li>
        {/* source: #423 */}
        <li>
          <strong>Cloudflare: a streamed action answers 400 when the upload fails midway (#423).</strong> If the platform&apos;s request body stream fails mid-upload (the client went away, or the body was short), the action now answers 400, as on the native server, even when the app caught the read error. A chunk with no byte length now fails closed instead of slipping past <code>max_stream_bytes</code>.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: #423 */}
        <li>
          <strong><code>brust dev</code> reads the actions prefix once per build instead of once per request (#423).</strong>
        </li>
        {/* source: #423; docs/actions.md */}
        <li>
          <strong>Docs: echoing <code>request.body</code> on Cloudflare (#423).</strong> An action that echoes <code>request.body</code> past the ceiling sees its response fail mid-flight. Read the body first if you need the 413. See <a href="/docs/actions">Actions</a>.
        </li>
      </ul>

      <h2 id="alpha-32">2.0.0-alpha.32 · 28 October 2026</h2>
      {/* source: #419 (F479); docs/navigation.md sections 4 and 5 */}
      <p>Hovering links no longer sends a request on every hover. Nothing breaks. See <a href="/docs/navigation">Navigation</a>.</p>

      <h3>Changes</h3>
      <ul>
        {/* source: #419 (F479); docs/navigation.md sections 4 and 5 */}
        <li>
          <strong>A URL that was fetched a moment ago is not prefetched again (#419).</strong> A URL fetched less than 10 seconds ago, by a prefetch or by a navigation, is skipped by the next prefetch. <code>&lt;html data-brust-prefetch-gap=&quot;&lt;seconds&gt;&quot;&gt;</code> sets the gap and <code>0</code> turns it off. It matters for pages the cache does not keep: a response with <code>Cache-Control: no-store</code>, an error, or any page after a mutation cleared the cache, which used to be fetched again on every hover and then again on the click. Clicks, <code>navigate()</code> and back or forward are unchanged and always fetch what they need, and a <code>no-store</code> page is still never shown from memory. A link to the page you are on is no longer prefetched.
        </li>
      </ul>

      <h2 id="alpha-31">2.0.0-alpha.31 · 28 October 2026</h2>
      {/* source: #413, #414, #415; docs/actions.md (Limits and the stream keys) */}
      <p>An action can now take a streamed upload, so a large file no longer sits in memory. Two fixes come with it: an action sees the client&apos;s <code>Content-Length</code>, and an early answer reaches a client that is still sending. Nothing breaks. See <a href="/docs/actions">Actions</a>.</p>

      <h3>Changes</h3>
      <ul>
        {/* source: #414 (native server), #415 (Cloudflare Workers and brust dev); docs/actions.md */}
        <li>
          <strong>Streamed uploads for actions (#414, #415).</strong> List the route in <code>[actions] stream = [&quot;POST /upload&quot;, ...]</code>, with paths relative to the prefix, and give the route <code>{'{ parse: \'none\' }'}</code>. Its <code>request.body</code> is then a real stream, and memory does not grow with the size of the upload. The limits are keys under <code>[actions]</code>: <code>max_stream_bytes</code> (default 256 MiB, at most 4 GiB), <code>stream_idle_ms</code> (30 s), <code>stream_total_ms</code> (15 min) and <code>max_streams</code> (default max(1, slots/4)). Answers: 413 past the ceiling, whether declared or reached mid-stream; 408 on a timeout; 400 on a short or broken body; 503 with <code>Retry-After: 1</code> when <code>max_streams</code> is full. Boot fails for a listed entry with no matching <code>parse: &apos;none&apos;</code> route, and a <code>parse: &apos;none&apos;</code> route that is not listed warns and is buffered, capped at <code>max_body_bytes</code>. It works on the native server, on Cloudflare Workers (counted against <code>max_stream_bytes</code>; the platform&apos;s body limit for your plan still applies) and under <code>brust dev</code>, where the proxy now admits bodies up to 4 GiB and does not cut a paused upload.
        </li>
      </ul>

      <h3>Fixes</h3>
      <ul>
        {/* source: #413 */}
        <li>
          <strong>An action sees the client&apos;s <code>Content-Length</code> request header (#413).</strong> It was dropped, so <code>request.headers.get(&apos;content-length&apos;)</code> was <code>null</code>. It now arrives in <code>brust start</code>, <code>brust dev</code> and on Cloudflare.
        </li>
        {/* source: #414 */}
        <li>
          <strong>An answer sent before the upload was fully read reaches the client.</strong> A 413, a 503 or an early 401 used to reset a client that was still writing; the client now gets the answer (#414).
        </li>
      </ul>

      <h2 id="alpha-30">2.0.0-alpha.30 · 27 October 2026</h2>
      {/* source: #411 (F472) */}
      <p>A maintenance release: the compiler moves to the Bun 1.4.4 release. Nothing changes for apps, and nothing breaks.</p>

      <h3>Changes</h3>
      <ul>
        {/* source: #411 (F472) */}
        <li>
          <strong>The compiler builds on Bun&apos;s crates from the <code>bun-v1.4.4</code> release (#411).</strong> The parser and the React Compiler come from that release, in place of a Bun main snapshot from 8 October. CI and the release build run on Bun 1.4.4, and the templates from <code>create-app</code> pin <code>@types/bun</code> <code>^1.4.4</code>. Bun 1.4.4 is the version to use for apps.
        </li>
      </ul>

      <h3>Fixes</h3>
      <ul>
        {/* source: #411 (F472); the lazy-import fixture */}
        <li>
          <strong>The diagnostic for a dynamic <code>import()</code> that the compiler cannot lazy-load now points at the <code>import</code> keyword.</strong> Its column moved, taken from upstream; the compiled output is the same.
        </li>
      </ul>

      <h2 id="alpha-29">2.0.0-alpha.29 · 27 October 2026</h2>
      {/* source: the pull requests of the alpha.29 batch: #409 (F471), #407 (F470), #404 (F468), #403 (F469), #406 (F466, F467), #405 (F462, F463); behaviour in docs/actions.md, docs/navigation.md, docs/cache-adapters.md */}
      <p>The actions client can now renew a token and send a call again, a route can sit under the actions prefix, every page names the brust version that served it, and the navigation progress line is thinner by default. One behaviour change: a loader that sends <code>Vary: Accept</code> is no longer cached.</p>

      <h3>Changes</h3>
      <ul>
        {/* source: #409 (F471); docs/actions.md section 6 (Middleware, Typed routes); packages/brust/src/actions/client.ts */}
        <li>
          <strong>Action client middleware: <code>client&lt;App&gt;({'{ middleware: [...] }'})</code> (#409).</strong> A middleware is <code>(req, next) =&gt; Response</code> (<code>ActionMiddleware</code>), placed between Eden and the transport. <code>middleware[0]</code> is the outermost: <code>[a, b]</code> runs <code>a</code>, then <code>b</code>, then the transport, and the response comes back through <code>b</code>, then <code>a</code>. <code>next</code> may be called any number of times and each call sends its own copy of the request, so a retry sends the same JSON or multipart body again. A link can answer without calling <code>next</code>, and then nothing is sent. A link that throws is a network failure: the call resolves with <code>status: 503</code> (or throws, with <code>throwHttpError</code>). The same code runs in a page and in a loader. The docs carry a token-renewal recipe that renews once for all calls that fail together and then sends the failing call again, and a recipe that adds a custom header to every call. The new &ldquo;Typed routes&rdquo; example shows Elysia <code>t</code> schemas for the body and each response, and cookies set on a typed <code>status()</code> answer: every <code>Set-Cookie</code> reaches the client and <code>error.value</code> keeps its type. See <a href="/docs/actions">Actions</a>.
        </li>
        {/* source: #407 (F470); docs/actions.md (The prefix); packages/brust/src/build/index.ts, packages/brust/src/actions/load.ts */}
        <li>
          <strong>A page or loader route may sit under the actions prefix (#407).</strong> A <code>GET</code> or <code>HEAD</code> that a route whose own pattern is under the prefix matches is served by the route. Every other method, and a <code>GET</code> that no such route matches, still go to the actions app; the <code>*</code> catch-all never counts, and neither does a route outside the prefix. Build and boot now refuse only the prefix itself and a <code>{'{*rest}'}</code> route under it. A <code>GET</code> action that a route shadows is named in a warning at boot. Example: an OAuth <code>GET</code> callback at <code>/auth/{'{provider}'}/callback</code> is a loader that sets the session cookie and redirects, while Apple&apos;s <code>form_post</code> to the same path stays an action.
        </li>
        {/* source: #404 (F468); docs and tests on that PR */}
        <li>
          <strong>Every full document carries <code>&lt;meta name=&quot;generator&quot; content=&quot;brust/&lt;version&gt;&quot;&gt;</code> (#404).</strong> A tag the app writes itself wins. A fragment, such as a navigation payload, gets none. The default static 404 page has it too.
        </li>
        {/* source: #403 (F469); docs/navigation.md section 6 */}
        <li>
          <strong>The progress line is a 2px line that moves toward 80% (#403).</strong> It runs to the end and fades at <code>success</code> or <code>error</code>. Its height is <code>--brust-progress-height</code>, and your own CSS for the bar now wins over the built-in rule. <code>data-brust-progress=&quot;off&quot;</code> on <code>&lt;html&gt;</code> still turns it off.
        </li>
      </ul>

      <h3>Breaking</h3>
      <ul>
        {/* source: #406 (F467); docs/cache-adapters.md (What is stored); the Caching and Loaders docs pages */}
        <li>
          <strong>A response whose <code>Vary</code> names a field other than <code>Accept-Encoding</code> is no longer cached (#406).</strong> The cache key holds no request header, so a page that varies on <code>Cookie</code> or <code>Accept-Language</code> would have been served to everyone. A loader that sends <code>Vary: Accept</code> loses caching; drop the header if the page does not vary, or accept that it is rendered per request.
        </li>
      </ul>

      <h3>Fixes</h3>
      <ul>
        {/* source: #406 (F466); the Loaders docs page */}
        <li>
          <strong>The content type of <code>httpError()</code> reaches the wire.</strong> A string body is <code>text/plain; charset=utf-8</code> and an object body is <code>application/json; charset=utf-8</code> by default, and <code>{'{ contentType }'}</code> names another. A server-owned name in the <code>headers</code> of <code>httpError()</code> is dropped with a warning in <code>brust dev</code> as well, instead of failing the request with a 500 that hid the error the loader meant to send (#406).
        </li>
        {/* source: #405 (F462); packages/runtime-dom/src/nav/nav.ts */}
        <li>
          <strong>An old page&apos;s island no longer reads the next page&apos;s store seeds during a navigation.</strong> The seed tags of the next page wait until the old ones are done (#405).
        </li>
        {/* source: #405 (F463); docs/navigation.md section 7 */}
        <li>
          <strong>The transition&apos;s image preload scans only the level that is swapped.</strong> The eager images of a layout that stays are on screen already and no longer take part in the 100 ms decode wait (#405).
        </li>
      </ul>

      <h2 id="alpha-28">2.0.0-alpha.28 · 26 October 2026</h2>
      {/* source: lane f464-loader-headers, #401 (F464), not merged at the time of writing; the Loaders docs page and docs/navigation.md section 5 on that branch; #400 (F465) */}
      <p>A loader can now set response headers: cookies, caching, and security policies, on the page and on a redirect. One behaviour change comes with it: headers given to <code>httpError()</code> now reach the response.</p>

      <h3>Changes</h3>
      <ul>
        {/* source: #401 (F464); the Response headers section of the Loaders docs page on lane f464-loader-headers */}
        <li>
          <strong>Every loader gets <code>res.headers</code>, a standard <code>Headers</code> for the response (#401).</strong> There is one object per request, shared by the whole layout chain. Loaders run root to leaf, so a layout can set a header for every page under it and a page can add to it: <code>set</code> replaces a value (the deepest <code>set</code> wins) and <code>append</code> adds one, so two <code>Set-Cookie</code> stay two. The headers go on whatever the chain answers: the page, <code>notFound()</code>, <code>redirect()</code> and <code>httpError()</code>. A thrown plain <code>Error</code> is still a bare 500 without them. Typical uses: two <code>Set-Cookie</code> with <code>return redirect(&apos;/login&apos;, 303)</code> on logout; <code>Cache-Control: no-store</code> in a layout loader for every signed-in page; <code>Referrer-Policy</code>; and a real <code>Content-Security-Policy</code> header, so <code>frame-ancestors</code> works, which a <code>&lt;meta&gt;</code> tag cannot do. See <a href="/docs/loaders#headers">Response headers</a>.
        </li>
        {/* source: #401 (F464); the Loaders docs page on lane f464-loader-headers */}
        <li>
          <strong>Some header names belong to the server.</strong> <code>Content-Type</code>, <code>Content-Length</code>, <code>Transfer-Encoding</code>, <code>Connection</code> and <code>Location</code> cannot be set from a loader. In <code>brust dev</code> setting one throws and names it; in production it is dropped with a warning that names it; the Cloudflare target always drops it and warns. A static build (<code>--target static</code>) writes files, which carry no headers, so loader headers are dropped and the build warns with <code>ssg-headers</code>.
        </li>
        {/* source: #401 (F464); docs/navigation.md section 5 (Never cached) */}
        <li>
          <strong>A header can keep a page out of the caches.</strong> A response with <code>Set-Cookie</code>, a <code>Cache-Control</code> of <code>no-store</code> or <code>private</code>, or <code>Vary: *</code> is never stored by the server cache. The browser&rsquo;s navigation cache skips only <code>no-store</code>, so <code>Cache-Control: no-store</code> from a layout loader keeps every page under it out of both. See <a href="/docs/navigation#prefetch">Navigation</a>.
        </li>
      </ul>

      <h3>Fixes</h3>
      <ul>
        {/* source: #401 (F464); the Loaders docs page on lane f464-loader-headers */}
        <li>
          <strong>Headers passed to <code>httpError()</code> reach the response.</strong> The options&rsquo; <code>headers</code> were dropped before; now they are sent, together with the headers the loaders set.
        </li>
      </ul>

      <h3>Tests</h3>
      <ul>
        {/* source: PR #400 (F465); no behaviour change */}
        <li>A cross-site form post to an action is pinned to the documented 403 (<code>CrossSiteRejected</code>), so the rule cannot change unnoticed (#400). Nothing changes for apps.</li>
      </ul>

      <h2 id="alpha-27">2.0.0-alpha.27 · 26 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.26 (git log --merges --first-parent): #396 (F458, F459, F460), #397 (F461); behaviour in docs/navigation.md */}
      <p>Navigation gets faster and smoother. Pages you hovered or visited are shown from memory, a thin progress line shows while a slow page loads, and the swap between pages is a cross-fade in browsers that support it. A new built-in store, <code>navigation</code>, gives a component the navigation state without <code>addEventListener</code>. Cache, progress line and transition are on by default. See <a href="/docs/navigation">Navigation</a>.</p>

      <h3>Breaking</h3>
      <ul>
        {/* source: PR #396 (F458, F459, F460); packages/runtime-dom/src/nav/nav.ts; docs/navigation.md sections 4 to 7 */}
        <li>
          <strong>The page cache, the progress line and the page transition are on by default. Opt out with <code>data-brust-cache=&quot;0&quot;</code>, <code>data-brust-progress=&quot;off&quot;</code> and <code>data-brust-transition=&quot;off&quot;</code> on <code>&lt;html&gt;</code>.</strong> The cache means a page can be shown as it was up to five minutes ago, and a back or forward step shows the cached page at any age. A page that must never be shown from memory, such as an authenticated or sensitive one, has to send <code>Cache-Control: no-store</code>; that is the only thing that keeps a page out (<code>private</code>, <code>no-cache</code>, <code>max-age=0</code> and <code>must-revalidate</code> do not). If your own indicator is made of CSS on <code>html[data-brust-loading]</code>, delay it by about 150 ms: with a transition on, the old page is painted once more while the attribute is set, even for a cached page. Without a delay the indicator flashes.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #396 (F458); packages/runtime-dom/src/nav/nav.ts, packages/brust/src/actions/client.ts; docs/navigation.md section 5 */}
        <li>
          <strong>A page you hovered or visited is shown from memory, with no second request.</strong> In alpha.26 a prefetched page was held for 15 seconds and used once, so a click after that, a second click, or a back step fetched it again, and hovering again always fetched again. Now every page that is fetched, prefetched or navigated to, goes into a cache in the tab. An entry is fresh for 5 minutes: a hover, a click, <code>navigate()</code> or a link from anywhere uses it with zero requests, and after that the page is fetched again. Back and forward use an entry of any age. The cache holds 32 pages, least recently used out first, keyed by the URL without its <code>#hash</code>. It never holds a response with <code>Cache-Control: no-store</code>, a status of 400 or more, or a response that is not a brust page of this build. A click during a prefetch waits for that same request. <code>&lt;html data-brust-cache=&quot;60&quot;&gt;</code> sets the freshness in seconds, and <code>0</code> turns the cache off. A navigation served from the cache fires the same events, <code>click</code>, <code>load</code>, <code>success</code>, with the same <code>id</code> rules.
        </li>
        {/* source: PR #396 (F458); packages/brust/src/actions/client.ts; docs/navigation.md section 5 */}
        <li>
          <strong>A mutation clears the cache.</strong> A call through the actions client (<code>@brust/core/client</code>) with any method other than <code>GET</code> or <code>HEAD</code> clears the whole cache once it gets a response, so a page read after a change is never one from before it. If you change data another way (your own <code>fetch</code>, a form post, a logout), call <code>clearNavigationCache()</code>, exported from <code>@brust/core</code>; it does nothing on the server or on a page without the <code>nav</code> script.
        </li>
        {/* source: PR #396 (F459); packages/runtime-dom/src/nav/nav.ts; docs/navigation.md section 6 */}
        <li>
          <strong>A progress line along the top of the page while the next one loads.</strong> It appears only if a navigation is still loading 150 ms after <code>load</code>, so a cached or fast page never shows it. It moves on toward about 90%, runs to the end at <code>success</code> or <code>error</code>, and fades out. It is a <code>&lt;div data-brust-bar&gt;</code> on <code>&lt;html&gt;</code>, outside <code>&lt;body&gt;</code>, so no swap removes it. Set its colour with <code>--brust-progress-color</code> (default <code>#2f7cf6</code>). With <code>prefers-reduced-motion: reduce</code> it shows without the movement and the fade. <code>&lt;html data-brust-progress=&quot;off&quot;&gt;</code> turns it off, for an indicator of your own.
        </li>
        {/* source: PR #396 (F460); packages/runtime-dom/src/nav/nav.ts; docs/navigation.md section 7 */}
        <li>
          <strong>A cross-fade between pages, where the browser has view transitions.</strong> When <code>document.startViewTransition</code> exists, the swap runs inside a view transition whose default look is the browser&rsquo;s cross-fade of the page (opacity only, about 250 ms); a header or sidebar that stays does not visibly change, and nothing slides or scales. Everything slow (the fetch, the new page&rsquo;s scripts and styles) happens before the transition starts, so the old page is frozen for about one frame. The first eight eager images of the new page (not <code>loading=&quot;lazy&quot;</code>) get up to 100 ms to decode first, so a hero image does not pop in after the fade; mark below-the-fold images lazy. <code>success</code> fires when the new page is in the DOM, not when the animation ends, and a navigation that starts during a transition skips it. With reduced motion, without the API, or with <code>&lt;html data-brust-transition=&quot;off&quot;&gt;</code> the page swaps at once. Restyle it with <code>::view-transition-old(root)</code> and <code>::view-transition-new(root)</code>.
        </li>
        {/* source: #397 (F461); docs/navigation.md section 9 and docs/store.md; SPA navigation design section 11 */}
        <li>
          <strong>A <code>navigation</code> store: <code>useStore(navigation)</code> gives the navigation state with no <code>addEventListener</code> (#397).</strong> Import <code>navigation</code> from <code>@brust/core/navigation</code> and read it like any store, in a native component or a React island. Its keys: <code>state</code> (<code>&apos;idle&apos;</code> or <code>&apos;loading&apos;</code>, loading from <code>brust:nav:load</code> to <code>success</code> or <code>error</code>), <code>url</code> (path and query on screen), <code>to</code> (what is loading, else <code>null</code>), <code>trigger</code>, <code>status</code>, <code>error</code> (the message of the last failure; a swapped 404 reads <code>HTTP 404</code>) and <code>id</code>. The server paints <code>state: &apos;idle&apos;</code> and <code>url</code> as the request&rsquo;s path and query, so the first paint matches and hydration finds what it expects. The name <code>navigation</code> is reserved: your own <code>defineStore(&apos;navigation&apos;, …)</code> that a component reads is a build error (<code>store-name-reserved</code>). A layout that reads <code>url</code> renders different markup on every page, so it is replaced on every navigation instead of kept; read <code>to</code> and <code>state</code> in a layout. Do not write to it; the next event overwrites a write.
        </li>
      </ul>

      <h2 id="alpha-26">2.0.0-alpha.26 · 25 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.25 (git log --merges --first-parent v2.0.0-alpha.25..origin/main), written from the merged PRs and the lane branches before the cut: #391 (F455), #392 (F453), #393 (F454) and the navigation docs pull request (F456, #394); the SPA navigation design and plan */}
      <p>Links no longer reload the page. A click on a same-origin link fetches the target&rsquo;s HTML and swaps it in place, and the result is what a full load of that URL would show. Layouts whose markup did not change stay live, with their state, islands and scroll position, and a navigation that crosses layouts never reloads. There are four events to listen to, a <code>data-brust-loading</code> attribute for a preloader in pure CSS, and <code>navigate(url, {'{'} replace {'}'})</code> for code. The pages are described in <a href="/docs/navigation">Navigation</a>.</p>

      <h3>Breaking</h3>
      <ul>
        {/* source: the SPA navigation design section 5.1 (on by default, opt-out by attribute only; there is no config key); PR #393 (F454), packages/runtime-dom/src/nav/nav.ts */}
        <li>
          <strong>Navigation without a reload is on by default. To keep a normal page load, put <code>data-brust-reload</code> on a link, on a region, or on <code>&lt;html&gt;</code>.</strong> Every plain click on a same-origin <code>&lt;a href&gt;</code> now stays in the document. A click with Ctrl, Meta, Shift or Alt, a link with <code>target</code> other than <code>_self</code> or with <code>download</code>, a click that something already <code>preventDefault()</code>-ed, and a link that only changes the <code>#hash</code> are left to the browser, and forms still submit as before. If anything in your app assumed that a link click re-runs every script on the page, check it: a classic script in a layout that stays live does not run again. A script that must run once per tab can say so with <code>data-brust-once</code>. There is no config key; <code>data-brust-reload</code> on <code>&lt;html&gt;</code> turns the whole feature off.
        </li>
        {/* source: PR #392 (F453), crates/brust-core/src/render.rs render_chain_into and inject_document_assets_into; the dev markers were in packages/brust/src/dev/devtools.ts */}
        <li>
          <strong>Every full document now carries the <code>nav</code> script tag, and every layout level is wrapped in <code>&lt;!--brust-l:id:hash--&gt;</code> comments.</strong> The tag (<code>&lt;script type=&quot;module&quot; data-brust-nav&gt;</code>) is on all documents, also pages that are fully static and load no runtime, and in <code>--target static</code> output; fragments get none. The comments mark where each inner layout&rsquo;s output starts and ends, and carry a hash of that layout&rsquo;s own markup, which is how a layout is kept only when its markup is the same. The root layout&rsquo;s id and hash are on the tag. If you minify HTML (an adapter, a CDN setting), keep comments: when they are stripped, navigation still works, but it replaces the whole body instead of keeping layouts. The dev-only <code>&lt;!--brust:id--&gt;</code> markers are gone; the devtools highlighter uses the new ones. Golden files that print a page&rsquo;s HTML change by these comments and the tag.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #393 (F454), packages/runtime-dom/src/nav/ and tests/server/spa-nav.chromium.test.ts; the SPA navigation design sections 3 and 5.9 */}
        <li>
          <strong>A link click fetches the real HTML and swaps only the layout levels that changed.</strong> There is no new endpoint, so the server, the static target, Cloudflare and the adapters all work as they are. The new page&rsquo;s stylesheets and every module it needs (runtime features, behavior chunks, React island chunks) are loaded before anything is swapped, so a page never paints unstyled or before its code. The head ends up exactly as the new page&rsquo;s head, in the same order; an element that is identical in both is reused, not downloaded again, and an element a live component added at runtime (a CSS-in-JS style, a React hoisted link) is kept. Between two pages under the same layouts only the page is replaced; across sibling layouts the common ancestors stay and the rest is replaced; across root layouts the body and the attributes of <code>&lt;html&gt;</code> and <code>&lt;body&gt;</code> are replaced. Whenever a level cannot be swapped safely (an outlet in a <code>&lt;p&gt;</code> whose child is a block, or in a table, a React page level that is not marked, a response with no marks) the swap happens one level higher, in the end the whole body, and a response that is not a page of this build is loaded the normal way. It is never a wrong page. Back and forward restore the scroll position, a <code>#hash</code> scrolls to its target, and a link to the page already on screen re-fetches it without a new history entry. After a deploy the first navigation does a full load, so a tab never mixes two builds. The client is a standalone module of 3,522 bytes gzip (budget 3,730; the design estimate of 2.5 KB was too low once every behaviour above was in), built as its own content-hashed asset.
        </li>
        {/* source: PR #393 (F454), the SPA navigation design section 4 */}
        <li>
          <strong>Four events for a preloader, and <code>data-brust-loading</code> on <code>&lt;html&gt;</code>.</strong> They are plain <code>CustomEvent</code>s on <code>document</code> that bubble, so a native component, a React island or a plain script listens the same way. <code>brust:nav:click</code>: a qualifying link was clicked; it is cancelable, and <code>preventDefault()</code> leaves the click to the browser. <code>brust:nav:load</code>: a navigation started (a link, <code>navigate()</code>, or back and forward). <code>brust:nav:success</code>: the new page is in place and mounting. <code>brust:nav:error</code>: the navigation did not succeed. Each carries <code>id</code> (a per-tab counter that pairs the end with its start), <code>url</code> and <code>from</code>; the order is always <code>click</code>, <code>load</code>, then exactly one of <code>success</code> or <code>error</code>, and a navigation that a newer one aborts fires nothing more. An <code>error</code> for a 404 or another error page that brust rendered has <code>swapped: true</code>: the page is shown, as a full load would show it. An <code>error</code> where nothing could be swapped (network failure, a response of another build, a failed import) has <code>swapped: false</code> and loads the URL the normal way, unless you call <code>preventDefault()</code> to show your own message. While a navigation loads, <code>html[data-brust-loading]</code> matches, which is enough for a progress bar in CSS alone.
        </li>
        {/* source: PR #393 (F454), packages/runtime-dom/src/nav/nav.ts; ruling on challenge 9c2632d3 in the design */}
        <li>
          <strong>Prefetch on intent, <code>data-brust-persist</code>, and head scripts.</strong> A link is fetched after 65 ms of hover, on focus, or at once on touch, and the click uses that response (held for 15 seconds, used once); it is skipped when the browser asks to save data and for <code>data-brust-prefetch=&quot;false&quot;</code> and <code>data-brust-reload</code>. An element with <code>data-brust-persist=&quot;key&quot;</code> that both pages have is moved into the new page and never disposed (a playing video, an open chat widget). A classic script that is new in the head runs; after a swap of the whole body every classic head script runs again, in order, as on a full load, so a theme script that sets <code>&lt;html class&gt;</code> stays right, except those marked <code>data-brust-once</code>.
        </li>
        {/* source: PR #391 (F455), packages/runtime-dom/src/island.ts, packages/brust/src/build/bundle.ts islandShim and packages/runtime-dom/test/spa-nav.test.ts; PR #393 (F454) for the live-store rule; the SPA navigation design section 5.5 */}
        <li>
          <strong>What survives a navigation: live stores, and a React island is unmounted when its page leaves.</strong> A store that is already in use keeps its client value; the new page&rsquo;s snapshot only seeds a store the tab has not used yet, as client state does across a route change in a React app (this is the one place where a navigation differs from a full load). When an island&rsquo;s host leaves the document its React root is unmounted, so effects clean up once, as on a React route change, and the next page&rsquo;s islands hydrate when idle. The island chunk&rsquo;s hydrate function now returns the root&rsquo;s <code>unmount</code>, so island chunks built before alpha.26 should be rebuilt (a build always writes new ones). The dev first-paint warning no longer fires for a component that mounts after the page loaded (F301), and a page that first loads the runtime core while its body is later replaced by another page mounts the new page&rsquo;s components as late ones. The runtime grows by 182 bytes raw; the core is 3,557 bytes gzip of its 3,560 budget.
        </li>
        {/* source: the navigation docs pull request (F456, #394); the SPA navigation design section 5.3 */}
        <li>
          <strong><code>navigate(url, {'{'} replace {'}'})</code> is exported from <code>@brust/core</code>.</strong> It runs the same flow as a click with <code>trigger: &apos;navigate&apos;</code> and resolves after <code>success</code> or <code>error</code>. It is a browser function: on the server it throws <code>navigate is browser-only</code>, and on a page with no <code>nav</code> script it falls back to <code>location.assign</code>. The types of the event <code>detail</code> objects are exported too. <a href="/docs/navigation">Navigation</a> has the events table, the opt-outs, and a preloader example in JavaScript and in CSS.
        </li>
      </ul>

      <h2 id="alpha-25">2.0.0-alpha.25 · 24 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.24 (git log --merges --first-parent v2.0.0-alpha.24..origin/main), written from the merged PRs and the lane branches before the cut: #382 (F402), #383 (F437), #384 (F432, F434), #385 (F431, F446 guard), #386 (F369b, F369c), #387 (F428, F427), #388 (F442 part 1 and W3) and #389 (F372, F375); nothing else is merged, and no pull request is open at the cut */}
      <p>A patch that stops silent wrong output. A React island page that reads a context a layout provides now fails the build with a message and a workaround, where it used to show the context&rsquo;s default. The JavaScript operators <code>-</code>, <code>*</code>, the comparisons and <code>==</code> / <code>===</code> follow JavaScript on the server and no longer answer 500, a controlled <code>&lt;select&gt;</code> behind a spread paints its value, and more Radix components compile to native code.</p>

      <h3>Breaking</h3>
      <ul>
        {/* source: PR #383 (F437; pre-existing: wrong value with no diagnostic); compile.ts checkLayoutContexts and the error text; native resolution is F439 (literal values) and F440 (state values) */}
        <li>
          <strong>A React island page that reads a context a layout provides now fails the build (<code>island-layout-context</code>).</strong> In alpha.24 and earlier, a page that imported a context from another module (<code>useContext(Ctx)</code>, or <code>useTheme()</code> from a theme module) could not be compiled to native code, so it was sent as a React island, and an island is rendered on its own: it never sees the Provider that a layout puts around <code>&lt;Outlet /&gt;</code>. It painted the <code>createContext</code> default, on the server and after the page loaded, where React shows the layout&rsquo;s value. The build now refuses it, naming the module, the context and the layout. The rule is deliberately wide: it applies to the page and to every component in its compiled tree that is an island, and it refuses when the component imports <em>anything</em> (the context, a hook, a helper) from a module that declares a context a layout above the route provides, directly or through re-exporting modules; css, json and image imports are not scripts and are not checked. To fix it, pass the value to the page through its loader (as a prop), or render the Provider inside the page&rsquo;s own tree. Reading such a context natively is planned (F439 for literal values, F440 for values that are state).
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #387 (F428, F427; pre-existing, HTTP 500 or wrong text); the filters are in crates/brust-jinja/src/lib.rs, the printer in crates/brust-compiler/src/lower/server_expr.rs; the 5,460-row table is crates/brust-jinja/tests/js_operators_table.rs, generated by gen-js-operators.ts from JavaScript itself */}
        <li>
          <strong>Subtraction, multiplication, comparisons and equality in a template expression follow JavaScript and no longer answer 500.</strong> The template engine&rsquo;s <code>-</code> and <code>*</code> fail on a string or <code>null</code> (<code>&apos;5&apos; - 1</code>, <code>-s</code>), its <code>&lt;</code> and <code>&gt;</code> fail when a string meets a number, and its <code>==</code> follows Python, so <code>1 == &apos;1&apos;</code> and <code>null == undefined</code> were wrong and <code>true === 1</code> was true. An operator whose two sides are not both known to be numbers (or both strings) now does what JavaScript does: text and <code>null</code> become numbers as <code>Number()</code> does, <code>undefined</code> is <code>NaN</code>, strings compare by UTF-16 code unit, <code>==</code> coerces and <code>===</code> is strict. <code>NaN</code> and <code>Infinity</code> print as JavaScript prints them and <code>-0</code> prints as <code>0</code>. Two numbers, two strings, and <code>===</code> against a string literal keep the plain operator. A loop index (<code>i</code> in <code>items.map((x, i) =&gt; …)</code>) and <code>.length</code> count as numbers, so <code>i + 1</code> is a plain addition again (alpha.24 made it a function call). Two arrays or two objects are never equal here, because a template cannot see whether they are the same object. A list item that is destructured and has the name of an outer loop&rsquo;s index is not yet told apart from that index (F452).
        </li>
        {/* source: PR #384 (F432, F434); spread_control_value and spread_attrs_control in the server lowering, packages/runtime-dom (x-model, x-bind-value); the size change is recorded in runtime-budget.json */}
        <li>
          <strong>A controlled <code>&lt;select&gt;</code> or <code>&lt;textarea&gt;</code> behind a spread paints its value, and a <code>multiple</code> select keeps its picks when the page loads.</strong> <code>&lt;select {'{'}...props{'}'} value={'{'}v{'}'}&gt;</code> and the same for a textarea, the shape of the shadcn wrappers, still wrote a <code>value</code> attribute with no selected option (alpha.24 fixed the shape without a spread). The server now takes the value from the spread when no prop after the last spread gives one, and a textarea whose value is <code>null</code> or <code>undefined</code> shows its children, as React does. In the browser, <code>x-model</code> and <code>x-bind-value</code> on a <code>select multiple</code> used to bind one string and cleared the server&rsquo;s picks on load; they now read and write each option&rsquo;s <code>selected</code>. The model runtime grows from 648 to 720 bytes (655 measured). Not covered yet: a live value bound through a spread by a parent (F445).
        </li>
        {/* source: PR #385 (F431; F446 is the follow-up row for the guard); ComponentIR.ctx_object_defaults, tests/server/ctx-object-defaults.chromium.test.ts */}
        <li>
          <strong>An object <code>createContext</code> default stays native, and a page&rsquo;s own inline Provider no longer paints the default.</strong> In alpha.24 a page that read <code>useContext(Ctx).a</code> or <code>const {'{'} a, b {'}'} = useContext(Ctx)</code> with no Provider, when <code>Ctx</code> was <code>createContext({'{'} a: &apos;x&apos;, b: 2 {'}'})</code>, fell back to a React island. The literal fields now become the defaults of the fields the page reads, for the page and for the components it inlines. A spread, a getter, a computed key, a value that is not a literal, or a read of a field the default does not have still falls back, by name. Separately, a page that rendered <code>&lt;Ctx.Provider&gt;</code> in its own JSX and read the context in a component inside it painted the default where React paints the Provider&rsquo;s value. That is now refused by name (<code>context-no-provider</code>), and the page is rendered by React; framing it natively is F446.
        </li>
        {/* source: PR #382 (F402; pre-existing, the component was refused); rebase_sources in crates/brust-compiler/src/analyze/passes/children.rs; test crates/brust-compiler/tests/foreign_scope_rebase.rs */}
        <li>
          <strong>A <code>Primitive.&lt;tag&gt;</code> from another package scope inside a copied component now resolves.</strong> The Radix <code>Presence</code> of the tabs content is copied into the component that uses it, and the <code>&lt;Primitive.div&gt;</code> it renders comes from <code>@radix-ui/react-primitive</code>, which the copied module cannot import from its own place in a package manager that isolates packages. brust looked for it from the copy and refused the component. It now resolves the factory from the module that wrote the JSX, so the node becomes its element and <code>asChild</code> works as before. A namespace import or a member chain longer than one name is still refused, and so is a component brust cannot resolve at all; the message now names the module that wrote it. In the shadcn coverage the checkbox goes from two React components to one.
        </li>
        {/* source: PR #386 (F369b, F369c); the remaining walls are F448 to F451 in the PR description; packages/runtime-dom bind.ts */}
        <li>
          <strong><code>asChild</code> under a native parent, and handlers passed through a native child&rsquo;s spread.</strong> A native component that takes <code>asChild</code> and renders one element is now copied around that element, so the parent no longer has to be static; the same holds when the child is a native component, and its attributes become props, its event handlers are combined, and its ref carries over. And an <code>on…</code> prop that reaches a native child&rsquo;s rest spread is now bound on the child&rsquo;s element and read from the child&rsquo;s live props when the event fires, so a parent that swaps the handler is honoured, and <code>onChange</code> on a text input listens to <code>input</code> as in React. It refuses (and the component stays React) when the child reads or combines the same key, when a later spread may replace it, or when the order of the element&rsquo;s own handler for that event cannot be proven. The shadcn toggle group does not turn native yet; the next obstacles are F448 to F450.
        </li>
        {/* source: PR #388 (F442 part 1 and W3; the held W2 is not part of it); radix_id.rs and radix_id.shape.js, hook_in_jsx.rs, tests/server/radix-id.test.ts */}
        <li>
          <strong>A hook called inside JSX attributes and a method on an array literal compile natively, and Radix <code>useId</code> ids equal React&rsquo;s.</strong> A built-in method on an array literal of plain values, such as <code>[&apos;mounted&apos;, &apos;unmountSuspended&apos;].includes(state)</code> in Radix&rsquo;s <code>Presence</code>, is now a plain read; it used to make the component a React island. <code>&lt;input id={'{'}useThing(){'}'} /&gt;</code> and a hook whose result is written straight into the JSX are lifted to the top of the component, only when the call is unconditional (not in a condition, a loop or a callback). Radix&rsquo;s own <code>useId</code> (<code>@radix-ui/react-id</code>) is recognised by its printed source, token for token, and by nothing else, and on React 19 it is lowered to the same server-seeded id <code>useId()</code> gives: <code>radix-</code> plus the id, or the id you pass in. Any other shape stays an ordinary custom hook, and with another React version the old path is used, so a change in Radix&rsquo;s hook falls back to a React island and does not paint a wrong id. The ids of a form field, its label and its description match the HTML React renders for the same page.
        </li>
        {/* source: PR #389 (F372, F375; they replace the two refusals of F371 and F374 from alpha.18, which kept these shapes React); crates/brust-compiler/src/analyze/passes/children.rs, tests/clone_cache.rs, tests/server/clone-cache.chromium.test.ts */}
        <li>
          <strong>A native Provider copied for its content can contain another Provider, and a rest forwarder can sit around a native Provider.</strong> Alpha.18 kept these two shapes in React so that they would not paint a wrong value; they are native now, and still paint what React paints. When a component such as a tabs root is copied around its children, a child that reads a context now reads the Provider nearest to it: the one inside the copied template when the child sits under it, the child&rsquo;s own Provider when it has one, and the outer one otherwise. A child that sits beside the inner Provider (next to <code>{'{'}children{'}'}</code>) and reads its context is refused by name and the component stays React, because it would have read the wrong Provider. A wrapper that spreads its own <code>{'{'}...rest{'}'}</code> exactly once into a native Provider is copied for each place that calls it, with its children, or with none; a wrapper with any other spread stays React. A forwarder that is itself a Provider (the shape of <code>RovingFocusGroup</code>) is not covered yet: it needs F446 first, then F447.
        </li>
        {/* source: PR #372 (F386) and the lane js-operators; for people who work on brust */}
        <li>
          <strong>For people who work on brust: the JavaScript operator filters are checked against JavaScript itself.</strong> <code>crates/brust-jinja/tests/gen-js-operators.ts</code> computes the expected result of each operator over 26 operands (undefined, null, booleans, numbers, strings, arrays, objects) with JavaScript and writes a 5,460-row table that a Rust test runs through the filters; the battery has three new rows for the operator families, and <code>tests/server/js-operators.test.ts</code> prints 37 expressions through <code>brust start</code> and compares them with <code>String()</code> of the JavaScript value.
        </li>
      </ul>

      <h2 id="alpha-24">2.0.0-alpha.24 · 24 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.23 (git log --merges --first-parent v2.0.0-alpha.23..origin/main): #371 (F404), #372 (F386), #373 (F415, F416), #374 (F424), #375 (F423), #376 (F425), #377 (F420, F421), #378 (F418, F419), #379 (F438, CI only; one sentence in the contributor entry) and #380 (F288 phase B PR 2); the merge list is re-checked against main before the tag. F418 to F425 were found by the new server-HTML comparison (#372) */}
      <p>A patch of wrong output and crashes, most of them found by comparing the HTML that brust serves with React&rsquo;s own render of every battery row. A local named <code>loop</code> no longer stops the server from starting, a sibling module&rsquo;s JSX constant no longer answers 500, <code>string + number</code> follows JavaScript, and a controlled <code>&lt;select&gt;</code> or <code>&lt;textarea&gt;</code>, a lazily initialised state and a page&rsquo;s own context default now paint their value on the first load.</p>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #375 (F423; found by #372; the server did not boot); the names are from the PR description, Printer::local_var in crates/brust-compiler/src/lower/template.rs is where locals are named */}
        <li>
          <strong>A state or list variable named <code>loop</code>, <code>self</code>, <code>none</code>, <code>True</code> and similar no longer stops <code>brust start</code> for the whole app.</strong> A <code>useState</code>, list item or list index with such a name was written into the template as <code>{'{'}% set loop %{'}'}</code> or <code>{'{'}% for loop in … %{'}'}</code>, which the template engine refuses, so the server did not start at all. Such a name now gets another name in the template. The names covered are the engine&rsquo;s reserved words (<code>loop</code>, <code>self</code>, <code>none</code>, <code>None</code>, <code>True</code>, <code>False</code> and others) and every function brust&rsquo;s templates call. A variable named <code>not</code> also read wrongly and is fixed. Props are not affected: a prop with such a name was already refused with a message.
        </li>
        {/* source: PR #376 (F425; found by #372; pre-existing; the test harnesses set NODE_ENV=production, so no test caught it); installProductionJsxDev in packages/brust/src/build/server-only.ts */}
        <li>
          <strong>A sibling module&rsquo;s JSX constant no longer answers 500 under <code>brust start</code>.</strong> A page that imported <code>export const el = &lt;b /&gt;</code> from another module failed with <code>jsxDEV is not a function</code> when you ran <code>brust start</code> from a shell that has no <code>NODE_ENV</code>: Bun then compiles the JSX for development, and React&rsquo;s production runtime has no <code>jsxDEV</code>. Only JSX that runs when the module is imported was affected. In production mode the workers now map <code>jsxDEV</code> onto the app&rsquo;s own production JSX functions, so there is still one copy of React. <code>brust dev</code> keeps React&rsquo;s development runtime, and a static build or a Cloudflare bundle was never affected.
        </li>
        {/* source: PR #374 (F424; found by #372; pre-existing, HTTP 500); the new filter js_add is in crates/brust-jinja/src/lib.rs, the lowering in crates/brust-compiler/src/lower/server_expr.rs */}
        <li>
          <strong><code>string + number</code> in a template expression follows JavaScript and no longer answers 500.</strong> <code>tone={'{'}t + n{'}'}</code> in a list, with <code>t</code> a string and <code>n</code> an index, failed with &ldquo;tried to use + on string and number&rdquo;, because the template engine&rsquo;s <code>+</code> does not join a string and a number. A <code>+</code> whose two sides are not both known to be numbers now does what JavaScript does: it joins as text when either side is a string (<code>undefined + &apos;x&apos;</code> is <code>&apos;undefinedx&apos;</code>), and adds otherwise. Two numbers still add as before.
        </li>
        {/* source: PR #377 (F420, F421; found by #372); the limits are the new ledger rows F432 and F434 in the PR description; the filters selected_in and textarea_text are in crates/brust-jinja/src/lib.rs */}
        <li>
          <strong>A controlled <code>&lt;select&gt;</code> and <code>&lt;textarea&gt;</code> show their value on the first load.</strong> <code>&lt;select value=&quot;b&quot;&gt;</code> was written with a <code>value</code> attribute and no selected option, so the first option showed until the page loaded; <code>&lt;textarea value=&quot;hi&quot;&gt;</code> was written with a <code>value</code> attribute, which browsers ignore, so it was empty until the page loaded. They now match React: the option whose value equals the select&rsquo;s value (or its text, when it has no <code>value</code>) is <code>selected</code>, and the textarea&rsquo;s value is its text. It works for a string, a number, an array on a <code>multiple</code> select, and <code>defaultValue</code>, and for options written directly, in a <code>.map</code>, in an <code>&lt;optgroup&gt;</code> or in an inlined child component. An <code>&lt;option&gt;</code> that has no <code>value</code> and an element as a child is refused by name (<code>select-option</code>). Not covered yet: a select whose props arrive through a spread (the shadcn wrapper shape; F432), and a <code>multiple</code> select, whose picks the browser still clears when the page loads (F434).
        </li>
        {/* source: PR #378 (F418; found by #372); is_module_fn in crates/brust-compiler/src/lower/common.rs is the shared rule */}
        <li>
          <strong><code>useState(load)</code> with a module-level function paints its value.</strong> <code>const [n] = useState(load)</code>, where <code>load</code> is a function declared in the module or a <code>const</code> arrow or function expression, painted nothing on the server, because the server seeded the function itself and not its result. The server and the client now both call it. An <code>async</code> initialiser keeps its existing fallback to React.
        </li>
        {/* source: PR #378 (F419; found by #372); F431 and F437 are the follow-up ledger rows named in the PR description */}
        <li>
          <strong>A page&rsquo;s own <code>useContext</code> with no Provider paints the context&rsquo;s default.</strong> A page that read a context itself, with nothing providing it, painted nothing; the default given to <code>createContext</code> now shows. When that default is not a plain literal (an object, an array or an expression) and nothing provides the context, the component now falls back to a React island by name (<code>context-no-provider</code>) and does not paint an empty value. Still open: a page that is a React island under a layout&rsquo;s Provider paints the default and not the provided value (F437).
        </li>
        {/* source: PR #371 (F404; pre-existing: wrong output with no diagnostic); crates/brust-compiler/src/analyze/passes/state_children.rs. The only entry in this version that refuses something that compiled before, so it is a change and not a break: the component paints correctly as an island */}
        <li>
          <strong>A state whose initial value reads <code>children</code> now falls back to a React island by name.</strong> <code>const [c] = useState(children)</code> compiled as a native component and printed nothing where React prints the child. It is now refused as <code>state-from-children</code> with the component&rsquo;s file and line, and the component renders as an island, which paints correctly. This covers <code>props.children</code>, a destructured or renamed <code>children</code>, an expression over it, a lazy initialiser, an alias, the whole props object, rest props, <code>useReducer</code> and an inlined custom hook. A component that does not read <code>children</code> into state is unchanged.
        </li>
        {/* source: PR #373 (F415, F416; F288 phase B PR1; both pre-existing); packages/runtime-dom, the capture sink in the core */}
        <li>
          <strong>A conditional branch in the browser disposes its effects and refs when it closes.</strong> The effects and cleanups of an <code>x-if</code> branch (and of a replaced <code>x-for</code> row) were kept on the component, so a branch that you removed kept running: after 20 toggles, one change ran 21 text updates on detached nodes. A ref inside a removed branch also kept the detached element, where React sets it to <code>null</code>. Each branch now owns its effects and refs, and drops them before it leaves the page. The core runtime budget grows by the size of this one hook.
        </li>
        {/* source: PR #380 (F288 phase B PR 2); the order of attaching and detaching is from the PR description; the sentence on what stays React is from the lane's commit message */}
        <li>
          <strong>Radix <code>Presence</code> with an element child now compiles to native code.</strong> The checkbox and radio indicators are the case: <code>Presence</code> renders its element child while it is present, and nothing when it is not. brust now turns that into a conditional branch, and a callback ref inside a branch is attached once the branch is on the page and detached before it leaves, in React 19&rsquo;s order. A callback that changes between renders, a ref inside a list row and a component&rsquo;s <code>children</code> still render with React.
        </li>
        {/* source: PR #372 (F386; a test, not a change in output); scripts/battery/ssr-compare.ts, ssr-normalise.ts and ssr-allowlist.ts; PR #379 (F438) for the last sentence. For people who work on brust */}
        <li>
          <strong>For people who work on brust: CI now compares the HTML of every battery row with React.</strong> <code>bun scripts/battery/ssr-compare.ts --check</code> builds one app with a route for each row, starts it, and compares each row&rsquo;s served HTML with React&rsquo;s <code>renderToString</code> of the same source and props, after a normaliser whose rules are listed in its header. It fails on a difference, and on an allowlisted difference that is no longer there. It found the wrong outputs above (F418 to F425). CI also runs eight served test files that were on main but in no CI step, and a test (<code>scripts/ci-wiring.test.ts</code>) now fails when a file under <code>tests/server</code> is named neither in <code>ci.yml</code> nor in the <code>server-test</code> script.
        </li>
      </ul>

      <h2 id="alpha-23">2.0.0-alpha.23 · 24 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.22 (git log --merges --first-parent v2.0.0-alpha.22..origin/main), written from the lane branches before the cut: #364 (F406), #365 (F407), #366 (F408), F411 (lane aac-font-preload), F413 (lane aac-island-box) and F412 (lane aac-list-first-paint, tests only, so no entry); the merge list is re-checked against main before the tag. The issues were filed by the Assets Art team (B-6 to B-11) */}
      <p>A patch from the Assets Art team&rsquo;s second round of issues. It adds one feature: importing a font or an image file gives its served URL, so a stylesheet font can be preloaded. It fixes a list inside a list row in a native component, a lucide icon under a condition, a line break written before every native component, and a gap that a React island added in a flex or grid row.</p>

      <h3>Changes</h3>
      <ul>
        {/* source: lane aac-font-preload (F411, Assets Art B-9; a feature); packages/brust/src/build/css.ts cssPlugin and docs/css.md "Preload a stylesheet font"; the types, the targets and the reason for not preloading every font are from the lane's READY note and docs */}
        <li>
          <strong>Importing a font or an image gives its served URL, so you can preload a stylesheet font.</strong> <code>import nunito from &apos;./fonts/nunito.woff2&apos;</code> is the string <code>/_brust/client/nunito-&lt;hash&gt;.woff2</code>, the same file and name that a <code>url()</code> of it in a stylesheet is rewritten to, so the file is shipped once. It works for every type brust serves from <code>client/</code>: <code>.woff2 .woff .ttf .otf .eot .png .jpg .jpeg .gif .webp .avif .svg .ico</code>. Put it in a layout as <code>&lt;link rel=&quot;preload&quot; as=&quot;font&quot; type=&quot;font/woff2&quot; crossOrigin=&quot;&quot; href={'{'}nunito{'}'} /&gt;</code> and it lands in <code>&lt;head&gt;</code>. The string is a build-time constant, so it works in a native component, in a React island, on the server, on Cloudflare Workers and in <code>--target static</code>; <code>@brust/core</code> now carries the TypeScript declarations for these imports. brust does not preload the stylesheet&rsquo;s fonts by itself, because a package such as <code>@fontsource-variable/nunito</code> has one file for each <code>unicode-range</code> subset and the browser should fetch only the subsets a page uses. See <a href="/docs/css#preload">Preload a stylesheet font</a>.
        </li>
        {/* source: PR #364 (F406, Assets Art B-6; pre-existing, the server HTML was right) */}
        <li>
          <strong>A list inside a list row in a native component works in the browser.</strong> In alpha.22 and earlier, the inner rows of <code>items.map(item =&gt; &lt;li&gt;{'{'}item.tags.map(…){'}'}&lt;/li&gt;)</code> had their text bound but were not a list. After the page loaded, every inner row was empty, rows were copied into the next outer row, and the console warned of a first-paint mismatch. The inner list is now a client list of its own, keyed by its own <code>key</code>, with the outer row&rsquo;s item in scope. It matches React on load, when you reorder it and when it reads the outer item.
        </li>
        {/* source: PR #365 (F407, Assets Art B-7; pre-existing); a real nested-instance is still an error and now names its cause */}
        <li>
          <strong>A lucide icon in a component under a condition no longer fails the build with <code>nested-instance</code>.</strong> <code>{'{'}post.interactive &amp;&amp; &lt;TryBadge /&gt;{'}'}</code>, where <code>TryBadge</code> holds an icon and no job, was refused with &ldquo;has a job&rdquo;. The first compile sees an icon as a server-rendered island, and icons become static SVG only in the final compile; the first compile&rsquo;s refusal is now a warning. A real <code>nested-instance</code> still stops the build, and its message names the cause, for example that <code>&lt;TryBadge&gt;</code> holds the server-rendered React island <code>&lt;Hand&gt;</code>, with its position.
        </li>
        {/* source: PR #366 (F408, Assets Art B-8; wrong output, pre-existing); crates/brust-compiler/src/lower/template.rs is where the break was written */}
        <li>
          <strong>No line break is written before a native component&rsquo;s root.</strong> In alpha.22 and earlier, brust wrote a line break before every native component&rsquo;s root, whatever the JSX around it, so <code>&lt;p&gt;the end.&lt;Mark /&gt; after&lt;/p&gt;</code> was built as <code>the end.</code>, a line break, then the element, and an inline native component showed a space before it. The break is gone, and JSX&rsquo;s whitespace rule applies at a native component as at any element: a line break between text and the component is dropped, and a space on the same line is kept. The HTML of a native component now equals what React&rsquo;s <code>renderToString</code> gives for its surroundings. The built <code>.jinja</code> templates also lose the line break after their header comment and after each <code>{'{'}% set %{'}'}</code> line of the preamble, so a test that pins their exact text sees the change.
        </li>
        {/* source: lane aac-island-box (F413, Assets Art B-11; pre-existing); crates/brust-compiler/src/lower/mod.rs island_host is the single emit site; the wording about CSS and exact-markup tests is the lead's instruction */}
        <li>
          <strong>A React island no longer adds a gap in a flex or grid row.</strong> In alpha.22 and earlier, <code>&lt;brust-island&gt;</code> was an element with a box, so in a row with <code>gap: 24px</code> an island that rendered nothing still counted as an item and added a second gap. Every <code>&lt;brust-island&gt;</code> now carries <code>style=&quot;display:contents&quot;</code>, as <code>&lt;brust-host&gt;</code>, <code>&lt;brust-row&gt;</code> and <code>&lt;brust-if&gt;</code> already did, so it takes no box and the layout matches the same page written with plain React. Check two things when you upgrade: CSS of yours that gave <code>brust-island</code> a box (a width, a margin, a border) no longer applies to it, and a test that compares the exact markup of an island sees the new attribute.
        </li>
      </ul>

      <h2 id="alpha-22">2.0.0-alpha.22 · 23 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.21 (git log --merges --first-parent v2.0.0-alpha.21..origin/main): #359 (F384), #360 (elysia-rc), #361 (F399, Assets Art B-5) and #362 (F288 phase A); nothing else is merged */}
      <p>Elysia moves from the 2 beta to the 2 release candidate, which is a breaking change for apps that use brust&rsquo;s actions. A <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code> or <code>&lt;link&gt;</code> rendered inside a page now goes into <code>&lt;head&gt;</code>, as in React 19, and the Radix <code>Presence</code> now compiles to native code.</p>

      <h3>Breaking</h3>
      <ul>
        {/* source: PR #360 (elysia-rc; requested by the human); the peer range, the install command, extension() and the top-level wire members are from the PR description and docs/actions.md */}
        <li>
          <strong>Actions now need Elysia 2 release candidate 0 (<code>2.0.0-rc.0</code>) instead of the beta.</strong> <code>@brust/core</code> lists <code>elysia</code> and <code>@elysia/eden</code> as optional peers at <code>^2.0.0-rc.0</code>, so install them with <code>bun add elysia@rc @elysia/eden@rc</code>; keep one copy of Elysia in the app, because <code>mountActions</code> checks <code>instanceof Elysia</code>. Two things change for your code. An <code>HTTPError</code> subclass now sets its extra members with an <code>extension()</code> method; the <code>detail()</code> method is gone. And extra members of an error response are now top-level in the response body (<code>body.max</code>, not <code>body.detail.max</code>). Elysia rc also requires <code>typebox</code>, <code>exact-mirror</code> and <code>openapi-types</code> as peers; bun installs them with the two packages, and with another package manager you add them yourself. The create-app template, the pokedex example and the docs are updated to the same version.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #361 (F399, Assets Art B-5; pre-existing, in alpha.21 and earlier); the React 19 order, the skipped cases, the link rule, the per-route title advice and F405 are from the PR description */}
        <li>
          <strong>A <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code> or <code>&lt;link&gt;</code> rendered inside a page now goes into <code>&lt;head&gt;</code>.</strong> In alpha.21 and earlier it stayed in <code>&lt;body&gt;</code>, so a route could not set its own title. brust now moves it as React 19 does, in the server&rsquo;s HTML, in the adapters and in a <code>--target static</code> build: the head&rsquo;s own elements first, then the moved ones in the order they were rendered. A <code>&lt;link&gt;</code> moves only when it has a <code>rel</code> other than <code>stylesheet</code> and a non-empty <code>href</code>. Elements inside <code>svg</code>, <code>math</code>, <code>template</code> or an island, elements with an <code>itemprop</code>, and elements that carry a client binding or sit in a conditional or list stay where they are rendered. To give each route its own title, drop the <code>&lt;title&gt;</code> from the layout&rsquo;s <code>&lt;head&gt;</code>, as in React. A title that changes in the browser is not handled yet (F405).
        </li>
        {/* source: PR #362 (F288 phase A); the Presence behaviour, the layout-effect order and the 106 B are from the PR description; collapsible is not yet native past Presence (next wall F382), so the entry says only what Presence does */}
        <li>
          <strong>Radix <code>Presence</code> now compiles to native code.</strong> Before, the content of a Collapsible was an island at <code>Presence</code>. brust now compiles the published <code>@radix-ui/react-presence</code> source, with React 19&rsquo;s behaviour, including holding the content in place until <code>animationend</code> when it closes. It needs React 19: with another major version the component renders with React. Collapsible as a whole is not native yet, and Tabs content is still an island.
        </li>
        {/* source: PR #362 (layout effects, amended ruling 94404307; runtime +147 B gzip, budget reason: core +168 / basics -21) */}
        <li>
          <strong><code>useLayoutEffect</code> now runs after the DOM bindings and before <code>useEffect</code>, as in React.</strong> When an update re-runs effects, the order is: the page&rsquo;s bindings, then layout effects, then passive effects. The runtime grows by 147 bytes gzipped in total.
        </li>
        {/* source: PR #362 (F403, pre-existing); the PR says the caller's ref stayed null */}
        <li>
          <strong>A ref passed to a native child now reaches the caller.</strong> The ref a caller put on a native child&rsquo;s host element was bound by the child itself, so the caller&rsquo;s <code>ref.current</code> stayed <code>null</code>. It now holds the element.
        </li>
        {/* source: PR #359 (F384, collapsible wall W10; pre-existing) */}
        <li>
          <strong>A conditional <code>{'{'}children{'}'}</code> inside a specialised component compiles.</strong> <code>{'{'}isOpen &amp;&amp; children{'}'}</code> or <code>cond ? children : null</code> in a component that brust specialises per call site (Radix&rsquo;s <code>CollapsibleContentImpl</code> is one) was refused with a message that named an empty value. It is now a conditional slot, and the refusal, where one remains, names the value.
        </li>
      </ul>

      <h2 id="alpha-21">2.0.0-alpha.21 · 23 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.20 (git log --merges --first-parent v2.0.0-alpha.20..origin/main): #353 (F332, tests and doc comments only: the compiler logic is unchanged, so no entry), #354 (F396), #355 (F392, F393), #356 (F394, F395) and #357 (F388): both listed here on the lead's ruling and both must be merged before the cut. F332 aside, the Assets Art issues were filed by the Assets Art team (B-1 to B-4) */}
      <p>A patch that starts from problems found while building a production site: every full page now starts with a doctype, small fonts and images in <code>url()</code> are copied instead of inlined, a prop named <code>req</code> compiles, build errors name the right file and component, and a child component in a native list row no longer throws on load. It also fixes a wrong output: a falsy number left of <code>&amp;&amp;</code> renders as React renders it.</p>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #355 (F392, Assets Art B-1; pre-existing, in alpha.20 and earlier); the check is in the shared render step, so the server, the adapters and a static build all get it */}
        <li>
          <strong>Every full page now starts with <code>&lt;!doctype html&gt;</code>.</strong> In alpha.20 and earlier, a root layout that returned <code>&lt;html&gt;</code> was sent without a doctype, because JSX cannot write one, and browsers rendered the page in quirks mode (<code>document.compatMode</code> was <code>BackCompat</code>), which changes table sizing, the line height of inline images and the height of <code>body</code>. A response whose first element, after whitespace and comments, is <code>&lt;html</code> and that has no doctype now gets one in front. It applies to <code>brust start</code>, to the adapters and to the pages <code>brust build --target static</code> writes. A page that already has a doctype, and a fragment, are unchanged.
        </li>
        {/* source: PR #355 (F393, Assets Art B-2; pre-existing, in alpha.20 and earlier); ?query and #fragment kept verbatim and an author-written data: URI left alone are from the PR description and its tests */}
        <li>
          <strong>A relative <code>url()</code> in a stylesheet is always copied, never inlined.</strong> In alpha.20 and earlier, a font or image under the bundler&rsquo;s size threshold became a <code>data:</code> URI in the CSS, so importing a package such as <code>@fontsource-variable/nunito</code> produced one large stylesheet that carried every subset, and the browser could not choose a subset by <code>unicode-range</code>. Every relative <code>url()</code> asset is now written as <code>client/&lt;name&gt;-&lt;hash&gt;.&lt;ext&gt;</code> at any size, with or without minification, and the URL is rewritten to it. A <code>?query</code> or <code>#fragment</code> on the URL (<code>?v=3</code>, <code>?#iefix</code>, an SVG font&rsquo;s <code>#id</code>) is kept. A <code>data:</code> URI you wrote yourself stays as written.
        </li>
        {/* source: PR #356 (F394, Assets Art B-3 part 1; pre-existing, in alpha.20 and earlier) */}
        <li>
          <strong>A component prop named <code>req</code>, <code>request</code>, <code>cookies</code> or <code>headers</code> now compiles.</strong> In alpha.20 and earlier, any such prop was refused with <code>request-state-in-render</code>, even for plain data such as <code>&lt;Count req=&quot;18,420&quot; /&gt;</code>. Request state is now judged by where the value comes from, not by the prop&rsquo;s name: only the props the router passes to a route component can carry it. A route page that reads <code>req</code> while rendering is still refused.
        </li>
        {/* source: PR #356 (F395, Assets Art B-3 part 2; pre-existing, in alpha.20 and earlier) */}
        <li>
          <strong>Build errors name the file and the component that cause them.</strong> In alpha.20 and earlier, an error raised inside a component imported from another file printed the page&rsquo;s file name with the other file&rsquo;s line and column, and <code>nested-instance</code> could name an unrelated sibling. Each error now names the file its line and column point into, and <code>nested-instance</code> names the component that has the job or <code>useId</code>.
        </li>
        {/* source: PR #354 (F396, Assets Art B-4; HIGH, pre-existing in every alpha with a row root of hidden={cond}; the server HTML was right); F397 (a literal hidden on a row root is lost on client-added rows) is open and not fixed here */}
        <li>
          <strong>A child component in a native list row no longer throws <code>TypeError</code> on load.</strong> In alpha.20 and earlier, a native list whose row root was <code>hidden={'{'}cond{'}'}</code> and held a child component logged <code>Cannot read properties of undefined</code> when the page loaded: the server&rsquo;s row was not adopted and was cloned again without its item. The server HTML was already right. The row now keeps the server&rsquo;s markup, the child receives its row&rsquo;s item, and clicking a button that changes <code>hidden</code> behaves as it does in React.
        </li>
        {/* source: PR #357 (F388, wrong output with no diagnostic, pre-existing in every alpha); the table/select fallback name and the JavaScript-disabled paint are from the PR description and its tests */}
        <li>
          <strong>A falsy number left of <code>&amp;&amp;</code> now renders as React renders it.</strong> In alpha.20 and earlier, <code>{'{'}n &amp;&amp; &lt;X /&gt;{'}'}</code> with <code>n = 0</code> rendered nothing where React renders <code>0</code>, with no error. When the left side is not provably a boolean, the value is now printed when it is falsy, both in the server&rsquo;s first paint (also with JavaScript disabled) and in the browser. A left side that is provably a boolean is unchanged. Inside a table or a <code>select</code>, where that markup is not allowed, a non-boolean left side is rendered with React and the build names the reason <code>and-falsy-in-table</code>.
        </li>
      </ul>

      <h2 id="alpha-20">2.0.0-alpha.20 · 17 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.19 (be29ef27): #348–#350 (f337-progress-live, toggle-group F329b, collapsible-flip F385); #346 (F329 part a) was merged before the alpha.19 tag, so it is listed under alpha.19; ledger-only commits have no entry */}
      <p>A native Radix Progress follows a changing value, and live values reach the elements of a native child&rsquo;s rest spread. Two HIGH wrong outputs are fixed: a first-click <code>ReferenceError</code> from a prop default, and an <code>undefined</code> argument in a custom hook&rsquo;s first paint.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #348 (F337 PR1); the shadcn wrapper (PR2) is not part of it: ledger F377 */}
        <li>
          <strong>A native Radix <code>Progress</code> root follows a changing <code>value</code>.</strong> A bare Radix Progress Root whose <code>value</code> changes in the browser compiles to native code, and the server and the browser paint the same for every kind of value (a non-integer, <code>-0</code>, a large number, <code>null</code> or <code>undefined</code>, a boolean). The shadcn <code>Progress</code> wrapper is not part of this change.
        </li>
        {/* source: PR #349 (F329 part b; part a is PR #346, shipped in alpha.19); measured: the served test presses one Item and checks the other Items' aria-checked and tabindex against React */}
        <li>
          <strong>Live values now reach the elements of a native child&rsquo;s rest spread.</strong> A value that changes at the call site and lands in a native child&rsquo;s <code>{'{'}...rest{'}'}</code> used to make the call site render with React. It now stays native: pressing one item of a roving group updates the other items&rsquo; <code>aria-checked</code> and <code>tabindex</code>, equal to React. <code>className</code>, <code>style</code>, event handlers, URL attributes, <code>value</code>, attributes with no known mapping, camelCase SVG attributes and list rows still render with React.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #348 (F376, HIGH, present in alpha.18 and alpha.19) */}
        <li>
          <strong>A prop default that names a module function no longer throws on the first click.</strong> In alpha.18 and alpha.19 the default was printed in the page&rsquo;s script without declaring what it reads, so a Radix <code>getValueLabel = defaultGetValueLabel</code> default gave a <code>ReferenceError</code> on the first click. The script now declares the module names and imports that prop defaults read.
        </li>
        {/* source: PR #350 (F385, HIGH, pre-existing; in alpha.19 and earlier; the example is the PR's repro) */}
        <li>
          <strong>A custom hook that takes an argument no longer paints the server&rsquo;s first paint with that argument <code>undefined</code>.</strong> In alpha.19 and earlier, a hook such as <code>function useLabel(n) {'{'} return &apos;L&apos; + n {'}'}</code> called as <code>useLabel(1)</code> rendered <code>title=&quot;Lundefined&quot;</code> where React renders <code>L1</code>, and a static attribute never recovers after hydration. The server template, the server job module and the page&rsquo;s script now order their values by what each one reads.
        </li>
      </ul>

      <h2 id="alpha-19">2.0.0-alpha.19 · 17 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.18: #335–#346 (#346 added to this list by the alpha.20 notes; host-specialise-f344, f362-projection PR1–PR2, toggle-group F363a/F364/F369a, clone-cache F371/F374, ledger-knock12, F356/F351; ledger-only and test-only PRs #336, #340 have no entry) */}
      <p>Rows that run in the browser ship only the fields they read from a module-level list, and a page whose derived value was read only by a ref or an effect no longer throws on load. <code>asChild</code> over a plain static component child, and through a static wrapper that passes its rest props on, compile to native code. Two wrong outputs from alpha.18 now render with React instead.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #339 (F362 PR1), PR #341 (F362 PR2); size from PR #339's fixtures; unrecognised uses ship the list whole, which is what alpha.18 did */}
        <li>
          <strong>Rows that run in the browser ship only the fields they read from a module-level list.</strong> The list is a <code>const</code> array of object literals with literal values, declared in the file or imported from a plain data file in the project. A field that no row cell, key, handler, ref initial value or effect dependency reads stays out of the page&rsquo;s scripts. The page chunk is 4 to 11% smaller on the test pages, and the saving grows with the unread fields. Any use brust does not recognise ships the list whole, as before.
        </li>
        {/* source: PR #342 (F363a, task toggle-group-f328) */}
        <li>
          <strong><code>asChild</code> over a static component child now compiles to native code when the child only takes the slot&rsquo;s props.</strong> The child must spread its props onto one host element, as a plain link component does in <code>&lt;XTrigger asChild&gt;&lt;Link href=&quot;/a&quot; /&gt;&lt;/XTrigger&gt;</code>. The child&rsquo;s own props win and <code>className</code> is joined, the slot&rsquo;s first, as Radix&rsquo;s <code>Slot</code> does. A child that brings a handler or a <code>style</code>, that has state of its own, that is itself polymorphic, or that does not spread its props onto its one element, or a parent whose replaced element carries a handler or a ref, still renders with React.
        </li>
        {/* source: PR #344 (F369a, ledger F369 part a) */}
        <li>
          <strong><code>asChild</code> now works through a static wrapper that hands its rest props to one polymorphic child.</strong> A static component that passes all its remaining props to one polymorphic child (for example a package leaf that spreads them into a <code>Primitive</code> element) now counts as polymorphic itself, so <code>asChild</code> at its call site is resolved at build time. A native component such as a Radix item still renders with React. A wrapper that gives that child children of its own, passes the rest to a second place, or spreads it at run time keeps rendering with React.
        </li>
        {/* source: PR #338 (F364) */}
        <li>
          <strong>A ref that nothing reads no longer forces a forwardRef call site to render with React.</strong> If a <code>useRef</code> value is only passed as <code>ref</code> to a static or native component, and that component never reads its forwarded ref, the ref is dropped. A child that reads it, composes it or passes it to something that reads it, or a spread in the props, keeps the React fallback.
        </li>
        {/* source: PR #343 (F133) */}
        <li>
          <strong><code>brust dev</code> no longer prints a <code>change detected</code> line when it starts.</strong> Before, the first build was reported as a change to the project folder. The line now appears only for a real edit, and it names the file.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #339 (F368, ledger row; HIGH, wrong output on valid React; present in alpha.18 and earlier: git log of lower/client.rs chunk roots) */}
        <li>
          <strong>A derived value that only a ref&rsquo;s initial value or an effect&rsquo;s dependencies read is now declared in the page&rsquo;s script.</strong> In alpha.18 and earlier the page threw <code>ReferenceError</code> on load for code such as <code>const first = ITEMS[0]?.name; const r = useRef(first)</code>, with <code>first</code> used nowhere else. Ref initial values and effect dependencies now count as roots, so the value is declared and the page loads.
        </li>
        {/* source: PR #345 (F371, HIGH, present in alpha.18 and earlier) */}
        <li>
          <strong>Content that reads a context provided inside a cloned component now gets the provided value.</strong> In alpha.18 and earlier, when a Provider sat inside a component that brust cloned for one call site, content reading that context got the default value instead. That call site now renders with React, so the output is correct.
        </li>
        {/* source: PR #345 (F374, HIGH, present in alpha.18 and earlier) */}
        <li>
          <strong>A component that spreads its rest props into a native Provider no longer loses its children.</strong> In alpha.18 and earlier the area the Provider renders its children in came out empty. That call site now renders with React and shows them. The same wrapper used with no children also renders with React (a spread may carry children brust cannot see).
        </li>
        {/* source: PR #335 (F344; many call sites pinned, spliced-offset guard; 156 B gzip per clone for identical sites, about 334 B for distinct sites: Dew's READY note on host-specialise-f344; ledger F359) */}
        <li>
          <strong>A page can use a copy of a child made for its host element at many call sites.</strong> Pages with 20 identical and with 20 distinct call sites are native, give the same bytes on every request and behave like React after each click. A copy costs about 156 B gzip when the sites are identical and about 330 B when they differ. Content spliced in from another module whose source position equals another call site&rsquo;s is refused by name.
        </li>
        {/* source: PR #337 (F356) */}
        <li>
          <strong>A written literal <code>undefined</code> for a Radix <code>__scope</code> prop no longer makes the page render with React.</strong> brust reads it as an absent value, the reading it already used elsewhere. Only the literal is exempt.
        </li>
        {/* source: PR #343 (F292) */}
        <li>
          <strong>An object built in a template ignores an own <code>__proto__</code> key, as <code>Object.assign</code> does.</strong> Before, a key with that name was copied as an ordinary key. No wrong output was known, because style printing dropped the key.
        </li>
        {/* source: PR #343 (F137) */}
        <li>
          <strong>The hover lift on the docs site&rsquo;s loader demo and benchmark cards now eases.</strong> The transition named <code>transform</code> while the lift moves the <code>translate</code> property, so it jumped. Both now transition <code>translate</code>.
        </li>
        {/* source: PR #346 (F329 part a; merged before the v2.0.0-alpha.19 tag but not listed when the alpha.19 notes were written) */}
        <li>
          <strong>A prop written after a spread of unknown keys now wins, as in React, and stays native.</strong> A function or live prop written after the last spread cannot be replaced by it, so the call site no longer renders with React for that reason. A key written twice, or between spreads, still renders with React. A <code>useMemo</code> that returns an array of plain values, as Radix <code>ToggleGroup</code> does, can now be a derived value of a native Provider.
        </li>
      </ul>

      <h2 id="alpha-18">2.0.0-alpha.18 · 17 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.17: #318–#331 (switch-provider-chain PR1–PR3, toggle-group F328, clone-carry F305/F306, F345, F340, F347, F290, F316; test and ledger-only PRs #319, #322, #323, #327, #330 have no entry) */}
      <p>The shadcn <code>Switch</code> page now compiles with no React and loads a tenth of the JavaScript. A few more Radix building blocks compile to native code, and two diagnostics are clearer.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #326 (switch-provider-chain PR1), PR #329 (PR2), PR #331 (PR3); docs/shadcn-coverage.md switch row (0 islands, 10 KiB gzip); before from PR #331's body (1 island, 89 KiB) */}
        <li>
          <strong>The shadcn <code>Switch</code> page compiles with no React.</strong> It was one React island with 89 KiB of JavaScript. It now has no island and 10 KiB, and it toggles the same way React does. Radix <code>Switch.Root</code> and <code>Switch.Thumb</code> compile to native code: the thumb&rsquo;s <code>data-state</code> and the root&rsquo;s <code>aria-checked</code> follow each toggle. A Radix render prop that is called with a local object now reads that object&rsquo;s members. A <code>Switch</code> in a list whose rows come from state renders with React (see Changes).
        </li>
        {/* source: PR #328 (toggle-group F328); the shadcn toggle-group page itself still renders with React (docs/shadcn-coverage.md) */}
        <li>
          <strong>Radix <code>RovingFocusGroup</code> (<code>Root</code>, <code>Impl</code> and <code>Item</code>) compiles to native code.</strong> <code>composeEventHandlers(user, handler)</code> from a package counts as a function prop, so these components no longer render with React because of &ldquo;render reads document&rdquo;. A <code>useId</code> inside a native child is fused into its native parent, and two siblings get different, stable ids. The shadcn toggle-group page still renders with React; other blockers remain. A page that uses such a child inside a list row renders with React.
        </li>
        {/* source: PR #320 (F305, F306) */}
        <li>
          <strong>Content that moves into a Provider&rsquo;s copy can read an import from the page&rsquo;s module.</strong> The shadcn wrapper&rsquo;s <code>className={'{'}cn(…){'}'}</code> is the example. A component imported from another package scope that is declared in the same module as the Provider (Radix <code>Switch.Thumb</code> beside <code>Switch.Root</code>) is read as the local one. A really foreign scope still renders with React.
        </li>
        {/* source: PR #318 (F340, F341); relaxes a refusal from alpha.17's progress page work */}
        <li>
          <strong>A <code>className</code> passed through <code>{'{'}...props{'}'}</code> no longer sends the page to React when the component also takes a function prop with a default.</strong> Only the function prop&rsquo;s own name is checked now, so <code>className={'{'}expr{'}'}</code> stays native.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #321 (F345) */}
        <li>
          <strong>Props that a call site passes as constants stay fixed in every copy of a Provider.</strong> A copy made for the Provider, for children carried in its rest, or for a host element now pins the constant props its call site gives it, so a constant is no longer mistaken for a value that changes. The <code>Progress</code> page keeps 0 islands.
        </li>
        {/* source: PR #324 (F347) */}
        <li>
          <strong>A function prop is no longer assumed to travel through a path spread.</strong> <code>{'{'}...props.cfg{'}'}</code> delivers the members of <code>cfg</code>, not a prop named after the function, so the requirement that the caller may not pass a function now applies where the spread is written.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #331 (F358, ledger row; the wrong output needed PR #329, merged after v2.0.0-alpha.17, so no published version printed it: git merge-base, Dew's note on switch-provider-chain) */}
        <li>
          <strong>In a list built from state, a Radix-style root that spreads its rest renders with React when a row gives it a value.</strong> The case is a <code>Switch.Root</code>, or a component shaped like it, in <code>items.map(…)</code> over <code>useState</code> with a per-row <code>id</code>, <code>aria-label</code> or <code>data-*</code>. Compiled to native code, a row added in the browser showed the first row&rsquo;s value for those props. brust now refuses it by name (<code>frozen-prop</code>), so the page renders with React and shows each row&rsquo;s own value. No published version had this wrong output.
        </li>
        {/* source: PR #333 (F360; on main since PR #321, merged after the v2.0.0-alpha.17 tag, so no published version had it) */}
        <li>
          <strong>In a list built from state, a copy of a child made for its host element never keeps one row&rsquo;s value for another row.</strong> A row added in the browser could show the first row&rsquo;s value for a prop that differs per row. It was found and fixed before any release, so no published version printed it.
        </li>
        {/* source: PR #325 (F290, F316) */}
        <li>
          <strong>Two diagnostics are clearer.</strong> A diagnostic about a local that a custom hook creates names the variable you wrote and the hook it came from (<code>stylesRef</code>, from <code>usePresence</code>), not the generated name. The <code>snapshot-remount</code> hint lists every reason a component must mount once, not only the first.
        </li>
      </ul>

      <h2 id="alpha-17">2.0.0-alpha.17 · 17 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.16: #287–#316 (ledger rows F274, F276, F280, F282, F284–F287, F289, F293–F299, F304, F308, F309, F311, F318, F319, F324, F331, F333–F335; lanes roving-collection W1a–W1c, switch-native, presence-general, spread-live, carry-live, w1d-context-scope, w1d-root-type, specialise-children) */}
      <p>This version closes several cases where a compiled component showed stale or missing output, including a regression from 2.0.0-alpha.16, and it compiles more Radix patterns to native code, including the first shadcn page to move from a React island to static markup. Upgrade if you use a Provider that spreads its props or a component whose props change while the page is open.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #316 (progress-flip; READY notes @dd338fcd, ruling on callable props and prop-derived Provider members); docs/shadcn-coverage.md progress row (before: 1 island, 86 KiB gzip client JS; after: 0 islands, no client JS). The live member for a changing value is a follow-up. */}
        <li>
          <strong>The shadcn <code>Progress</code> page compiles with no React when its value is constant.</strong> It was one React island, about 86 KiB gzipped; it is now static markup with no client JavaScript, and its first paint equals React&rsquo;s. Radix Progress calls <code>getValueLabel</code>, a prop whose default is a plain function in its own module, while rendering, and brust now does the same when the call site passes none. The Provider&rsquo;s <code>value</code> and <code>max</code> are computed from the props through plain functions that return a string, number or boolean. A value that changes while the page is open (the animated demo) renders with React, and the output equals React&rsquo;s. A call site that passes its own function for <code>getValueLabel</code>, or forwards it through a spread, also renders with React.
        </li>
        {/* source: PR #288 (W1a); code: Radix's useId and useCallbackRef React-version checks */}
        <li>
          <strong>A context with a literal default value, and Radix&rsquo;s React-version checks in <code>useId</code> and <code>useCallbackRef</code>, compile.</strong> A context created with a literal default is read as that value. The check that picks the hook by React version is decided when brust builds, for React&rsquo;s own hooks only. A context declared in a hook module is read the same way.
        </li>
        {/* source: PR #292 (F284–F287) */}
        <li>
          <strong><code>useReducer</code>, arrow-function components, hooks inside a returned expression and <code>[literals].includes(x)</code> compile.</strong> <code>const X = (props) =&gt; {'{'}…{'}'}</code> is read like a function declaration. <code>useReducer</code> becomes a state value and one dispatch handler when the reducer is an inline function or a function in the same module that brust can prove has no side effects; otherwise the call site renders with React. An unconditional <code>useCallback</code>, <code>useMemo</code>, <code>useRef</code> or <code>useId</code> anywhere in the returned expression runs before it, in source order. <code>[&quot;a&quot;, &quot;b&quot;].includes(x)</code> on a literal array of at most 16 members compiles to a chain of equality tests.
        </li>
        {/* source: PR #294 (F296, F299); reviewed by Mellow */}
        <li>
          <strong>A live <code>style</code> or <code>className</code> passed through a component that spreads its props reaches the element.</strong> A parent that changes <code>style</code> or <code>className</code> on a wrapper that forwards <code>{'{'}...props{'}'}</code> no longer keeps the component from compiling. A wrapper that may render a <code>Slot</code> still renders with React, because a Slot merges both. The first paint of <code>style</code> matches react-dom: declarations in source order, React&rsquo;s unitless properties, and no attribute at all for an empty style.
        </li>
        {/* source: PR #295 (W1c, R34.140–R34.141) */}
        <li>
          <strong><code>@radix-ui/react-collection</code> 1.2.0 compiles to a small browser feature.</strong> brust recognises that exact version by the hash of its published file, so any other version, or a changed file, stays a React island. The items of a collection are the elements in the page, read when they are needed, so they are always current. Items inside an island or raw markup are left out, so a foreign widget never joins the focus order. The feature loads only on pages that use it.
        </li>
        {/* source: PR #297 (F304); reviewed by Mellow */}
        <li>
          <strong>A context field read inside an event handler or an effect compiles.</strong> <code>context.onItemActivate(…)</code> in a handler no longer sends the component to React. The context may appear only as a field read (<code>c.f</code>, <code>c?.f</code>, <code>c.f(…)</code>). Assigning through it, a computed key, destructuring it, or passing it on as a value still renders with React.
        </li>
        {/* source: PR #301 (W1d PR 2); reviewed by Mellow */}
        <li>
          <strong>Radix scoped context hooks compile.</strong> A context hook called with <code>props.__scope&lt;Name&gt;</code> is read from the scope that Radix&rsquo;s <code>createXScope()</code> made, identified by where it comes from and never by its name. Nested frames of the same name under a scope, and call sites whose scope brust cannot prove, render with React.
        </li>
        {/* source: PR #290 (W1b, R34.143, R34.144) */}
        <li>
          <strong><code>useIsHydrated</code> and a context destructured in the component body compile.</strong> <code>useSyncExternalStore(subscribe, () =&gt; true, () =&gt; false)</code> with an empty <code>subscribe</code> is <code>false</code> in the server HTML and in the first hydrated render, then <code>true</code> after mount, and the component&rsquo;s other effects see <code>false</code> first, as in React. <code>const {'{'} on, flip {'}'} = context</code> is read field by field. Every other <code>useSyncExternalStore</code> still renders with React.
        </li>
        {/* source: PR #308 (W1d PR 3) */}
        <li>
          <strong>Early-return chains compile.</strong> <code>if (a) return &lt;A /&gt;; if (b) return &lt;B /&gt;; …</code> becomes one nested conditional, and a <code>forwardRef</code> component with such a chain is read the same way.
        </li>
        {/* source: PR #291 (F293, F295) and PR #305 (F300) */}
        <li>
          <strong>A ref that nothing writes, seeded from a live value, is bound once per mount.</strong> Radix&rsquo;s hidden checkbox input (<code>useRef(checked)</code>) reaches the element through a forwarding spread, and <code>defaultChecked</code> or <code>defaultValue</code> are bound on the element so the first value equals React&rsquo;s. A component that mounts later than its parent, under a condition for example, is seeded from the parent&rsquo;s current props.
        </li>
        {/* source: PR #298 (F298) */}
        <li>
          <strong>Children passed to a component that spreads <code>...rest</code> are placed under the specialised Provider.</strong> The children can then read the Provider&rsquo;s context. This covers an unlinked static trigger; a native or linked trigger keeps rendering with React.
        </li>
        {/* source: PR #312 (W1d PR 4a, F326) */}
        <li>
          <strong>A local object that spreads the props can itself be spread onto a component.</strong> <code>const commonProps = {'{'} ...props, pressed {'}'}</code> followed by <code>&lt;Item {'{'}...commonProps{'}'} /&gt;</code> is read as the props spread plus the named entries, under the same rules as props written out. A local object that is reassigned or mutated, or that has an entry that is not a plain value, still renders with React.
        </li>
        {/* source: PR #313 (W1d PR 4b, F327) */}
        <li>
          <strong>A local object built from the rest props and used only as a spread compiles.</strong> <code>const commonProps = {'{'} role: &quot;group&quot;, dir, ...groupProps {'}'}</code>, where every use is <code>{'{'}...commonProps{'}'}</code> on a JSX element, is not read as a value. It is expanded where it is spread, and the children travel with the rest under the same rules as before.
        </li>
        {/* source: PR #316 (plan section 23 item 1, F324 real fix; battery row c-spec-rest-children, tests/server/spec-children.test.ts) */}
        <li>
          <strong>Children given to a Provider that spreads its rest are placed in the element that receives the rest.</strong> <code>&lt;Root&gt;&lt;span&gt;hello&lt;/span&gt;&lt;/Root&gt;</code>, with <code>Root</code> a Provider that writes <code>&lt;button {'{'}...rest{'}'} /&gt;</code>, compiles with <code>hello</code> inside the button and no React island. This holds when the rest is spread onto exactly one element and the Provider writes no children of its own; otherwise the call site renders with React.
        </li>
        {/* source: PR #315 (F307, host-specialise PR 1); cost range from the PR's measured pages */}
        <li>
          <strong>Slot content that uses the calling component&rsquo;s values, placed inside a child&rsquo;s root element, compiles with its own copy of the child.</strong> The content&rsquo;s bindings resolve to the caller, as in React, so <code>&lt;Label on={'{'}on{'}'}&gt;&lt;Thumb on={'{'}on{'}'} /&gt;&lt;/Label&gt;</code> stays live instead of rendering with React. Each such call site adds one clone of the child, measured at 193–396 bytes gzipped on the pages checked. Content that arrives through the child&rsquo;s <code>...rest</code> spread, and text-only content that cannot be proven equal to React&rsquo;s, still render with React.
        </li>
        {/* source: PR #289 (F297) */}
        <li>
          <strong>A condition on a state value whose server value is a known literal no longer needs a per-request computation.</strong> <code>const [control] = useState(null)</code> followed by <code>control ? control.closest(&quot;form&quot;) : true</code> compiles without the dead branch, while the browser still evaluates both branches live.
        </li>
        {/* source: PR #287 (F280) */}
        <li>
          <strong>A spread object may contain a conditional and calls of plain functions.</strong> A call of a function that brust has proven free of side effects, over plain reads, is read like a literal value.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #302 (F324, fail closed) and PR #316 (F324 real fix, battery row c-spec-rest-children); regression since alpha.16 (PR #265, call-site specialisation) */}
        <li>
          <strong>A Provider that spreads its props no longer drops the children you pass it.</strong> In 2.0.0-alpha.16, <code>&lt;Root&gt;&lt;span&gt;hello&lt;/span&gt;&lt;/Root&gt;</code> printed an empty <code>&lt;button&gt;</code> when <code>Root</code> is a Provider that spreads its rest props onto the button. The children now show. When the rest is spread onto one element and the Provider writes no children of its own, the Provider stays native and the children are placed inside that element; in other cases the call site renders with React. If you used this pattern on alpha.16, upgrade.
        </li>
        {/* source: PR #300 (F319) and PR #304 (F320); the bug is present in every alpha since 2.0.0-alpha.1 (bisected on the published addons) */}
        <li>
          <strong>A prop that changes while the page is open no longer stays stale in a compiled component.</strong> The old value stayed in the rows of a list that is printed once, in a child component that brust does not link to its parent, and in a prop forwarded through a component&rsquo;s <code>{'{'}...props{'}'}</code> spread. It has been present since alpha.1 and printed no warning. A component with state, effects, handlers or refs now follows its changing props in all three places and stays native. For a component without state, and for <code>children</code> or the whole props object, a call site that passes a changing value (state, a store value or a function) renders with React; a constant is unaffected. A list whose source is an imported value or a module constant keeps that rule too.
        </li>
        {/* source: PR #293 (F309), then PR #315 (host-specialise makes the same example native) */}
        <li>
          <strong>Slot content inside a static child that is linked to its parent no longer keeps its first value.</strong> <code>&lt;Label on={'{'}on{'}'}&gt;&lt;Thumb on={'{'}on{'}'} /&gt;&lt;/Label&gt;</code> kept the first <code>Thumb</code> after <code>on</code> changed; the only sign was a console warning. This version first made such a call site render with React, and it now compiles with its own copy of the <code>Label</code> (see Slot content that uses the calling component&rsquo;s values, under New).
        </li>
        {/* source: PR #314 (F342); the bug was already on main before this version, from when it began is not measured */}
        <li>
          <strong>Slot content that reaches a child&rsquo;s element through the child&rsquo;s <code>...rest</code> spread no longer shows a stale or wrong value.</strong> A value of the calling component, used in content placed on the child&rsquo;s root element this way, stayed at its first value or was looked up on the child&rsquo;s instance, with no warning. Such a call site now renders with React.
        </li>
        {/* source: PR #309 (F289, F290) and PR #310 (F331) */}
        <li>
          <strong>A custom hook that returns an object with a handler no longer answers 500.</strong> <code>const t = useToggle()</code>, where the hook returns <code>{'{'} on, toggle {'}'}</code>, threw <code>ReferenceError: toggle_useToggle1 is not defined</code>. The object is now read member by member (<code>t.on</code>, <code>t.toggle</code>), as a destructuring is. A value the component computes from a handler a hook created, such as <code>{'{'} cb: t.toggle {'}'}</code> built per request, and a handler returned inside a computed result, render with React instead of answering 500. An object that holds the component&rsquo;s own arrow function or function declaration stays native.
        </li>
        {/* source: PR #296 (F282), PR #299 (F318), PR #311 (F333) */}
        <li>
          <strong>Objects keep JavaScript&rsquo;s key order.</strong> Keys were sorted in a style object handed to a React island, in an object read at request time (<code>Object.keys</code> and <code>Object.entries</code> over loader, job or store data), and in an object literal passed to a compiled child. <code>{'{'} marginTop: 5, margin: 0 {'}'}</code> printed <code>margin:0;margin-top:5px</code>, so the longhand won where React ends with <code>margin-top: 0</code>. The order now follows the source, and the first paint equals React&rsquo;s.
        </li>
        {/* source: PR #306 (F321, F322) */}
        <li>
          <strong>Two requests whose objects differ only in key order no longer share a cached render, and integer-like keys come first.</strong> The cache key sorted the keys, so a second request with the same keys in another order could be answered with the page printed in the first order. The cache key now includes the order when it matters. Keys such as <code>&quot;2&quot;</code> and <code>&quot;10&quot;</code> are listed first in ascending order, then the others in the order written, as JavaScript lists them.
        </li>
        {/* source: PR #296 (F311) */}
        <li>
          <strong><code>className</code> or <code>style</code> set to <code>undefined</code> or <code>null</code> leaves no attribute.</strong> The browser binder wrote <code>class=&quot;&quot;</code> and <code>style=&quot;&quot;</code>. An explicit <code>className=&quot;&quot;</code> keeps its empty class.
        </li>
        {/* source: PR #305 (F300, children-rest) */}
        <li>
          <strong>JSX children given to a component that passes its whole rest to a specialised Provider are no longer lost.</strong> They vanished, and an island child threw in a server job, which answered 500. Where the whole rest is handed to the Provider as data, those call sites render with React.
        </li>
        {/* source: PR #288 (W1a) */}
        <li>
          <strong>A prop named like a template word (<code>loop</code>, <code>range</code>) no longer collides.</strong> Radix&rsquo;s <code>loop</code> prop clashed with a name in the server template.
        </li>
      </ul>

      <h3>Security</h3>
      <ul>
        {/* source: PR #287 (F274, F276); reviewed by Mellow and Afrojack */}
        <li>
          <strong>The check for modules that write other modules at load time covers <code>[build] source_roots</code> and top-level calls.</strong> A write to another module from a file in a shared source root, or from a function the module calls at its top level (<code>function init() {'{'} B.x = 1 {'}'}; init()</code>), was missed. Both are now seen.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #303 (F308, F334) and PR #307 (F335); reviewed by Mellow and Afrojack */}
        <li>
          <strong>A <code>key</code> that changes, written outside a list, renders the component with React.</strong> React remounts the element when its key changes, which resets its state and effects; brust kept the instance. This covers a key written on an element or component, a call-site spread that may carry one (<code>{'{'}...{'{'} key: id {'}'}{'}'}</code>), and a path spread on a component tag (<code>{'{'}...props.cfg{'}'}</code>) that may carry one. A constant <code>key</code> and the keys of a list are unchanged. A spread on a plain HTML element stays as before, because React itself warns when a spread carries a key.
        </li>
        {/* source: PR #308 (W1d PR 3, render_error) */}
        <li>
          <strong>A literal <code>throw</code> in a compiled component answers 500, as React&rsquo;s server render does.</strong> The production response body carries no message; the server log does. Where the value that selects the throw is a literal at the call site, the throwing branch is dropped. A value that changes after mount renders with React.
        </li>
      </ul>

      <h2 id="alpha-16">2.0.0-alpha.16 · 16 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.15: #260–#285 (wave A 2c-1, 2c-2a, 2c-2b, 3a, 3b, S2; switch blockers F266/F269/F278/F279/F277; resolver F241–F245, F256, F272, F273; F205, F230, F232–F234, F147, F213, F223, F237, F248, F255; shadcn init F192/F193, F226–F228, F249, F251–F253, F261) */}
      <p>Relative imports are now confined to the app root, with a new setting for monorepos, and context Providers that hold state compile to native code. Several cases where the compiled JavaScript broke in the browser are fixed.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #265 (wave A PR 2c-2a, call-site specialisation) and PR #278 (F262, S2 hidden inputs) */}
        <li>
          <strong>A context Provider whose value holds state compiles to native code.</strong> A Provider built with <code>createContext</code>, <code>useState</code>, handlers and <code>useId</code> gets its own copy for each place it is used, so the components that read it bind to that copy, with no React island. The content you pass inside the Provider can read the calling component&rsquo;s props, state, locals and handlers. When brust cannot prove a case, the Provider stays a React island and the build prints <code>specialise-unsupported</code> with the reason; the rest of the page is unaffected.
        </li>
        {/* source: PR #270 (wave A PR 2c-2b, ruling Q5) */}
        <li>
          <strong><code>asChild</code> works on a component that reads the enclosing native Provider.</strong> In <code>&lt;CollapsibleTrigger asChild&gt;&lt;a /&gt;&lt;/CollapsibleTrigger&gt;</code>, the trigger&rsquo;s toggle handler, <code>aria-expanded</code> and <code>data-state</code> move onto the <code>&lt;a&gt;</code>, and the child&rsquo;s own props win, as in Radix&rsquo;s Slot. A handler written on the trigger or on the child, an <code>asChild</code> component outside any Provider, and a component child that spreads its props render with React.
        </li>
        {/* source: PR #263 (wave A PR 2c-1, R34.120); PR #268 (F235, F236) */}
        <li>
          <strong><code>useId()</code> inside an expression compiles.</strong> A call that runs on every render, such as <code>contentId={'{'}useId(){'}'}</code> in a JSX prop, now compiles. A call that runs only sometimes (a ternary branch, the right side of <code>&amp;&amp;</code>, <code>||</code>, <code>??</code> or <code>||=</code>, a <code>.map</code> callback, a nested function) or a call in a <code>key</code> renders with React.
        </li>
        {/* source: PRs #273 (F268), #276 (wave A PR 3a, B1–B5), #277 (PR 3b, B7), #281 (F266, F269), #282 (F278, F279), #285 (F277); docs/shadcn-coverage.md switch row unchanged */}
        <li>
          <strong>More of Radix&rsquo;s Switch compiles as written.</strong> Callback refs, render props, object spreads in values, an exported <code>useLayoutEffect</code> alias guarded by a <code>document</code> check, a spread of a local constant object into a Provider, Provider values derived from its state, and calls to module helpers that only return a plain value now compile, and state that nothing ever sets is read as a constant. The shadcn <code>switch</code> page itself does not change yet: it still loads one React island (89 KiB).
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #284 (F230, closes F219) */}
        <li>
          <strong>A value another module changes at load time renders like React.</strong> If one app module changed another module&rsquo;s exported object when it loaded (<code>LABELS.a = &quot;patched&quot;</code>), the page showed the declared value with no warning. Components that read such a value now render with React, and the output is the same as React&rsquo;s. Modules that only read the value stay compiled.
        </li>
        {/* source: PR #285 (F277) */}
        <li>
          <strong>A style object built from a parent&rsquo;s props stays up to date.</strong> A child element with <code>style={'{'}{'{'} ...props.style, k: v {'}'}{'}'}</code> or <code>Object.assign({'{'}{'}'}, ...)</code> could keep an old style after the parent changed. It now updates in the browser, and keys keep JavaScript&rsquo;s order, so in <code>{'{'} marginTop: 5, margin: 0 {'}'}</code> the later key wins, as in React. An element that appears later (under a condition or in a list) starts from the parent&rsquo;s current values.
        </li>
        {/* source: PR #272 (F233, F247, F257) */}
        <li>
          <strong>Components with names like brust&rsquo;s generated code work in the browser.</strong> A binding such as <code>signal</code>, <code>computed</code>, <code>props</code> or <code>_c1</code> clashed with a name brust generates, so the server page looked right but the component did nothing in the browser. Generated names now avoid every name the component uses.
        </li>
        {/* source: PR #267 (F147) */}
        <li>
          <strong>A variable named like a generated handler (<code>_h1</code>) no longer breaks the page.</strong> The wrong handler could run, or the JavaScript failed with a <code>SyntaxError</code>.
        </li>
        {/* source: PR #264 (F232) */}
        <li>
          <strong>A component variable named <code>a</code> works inside an event handler.</strong> The generated handler wrapper hid it (for example <code>const a = useRef(null)</code>).
        </li>
        {/* source: PR #264 (F234) */}
        <li>
          <strong>A prop you leave out takes its default.</strong> In a compiled child component, <code>{'{'} defaultOpen = false {'}'}</code> did not apply after hydration when the caller omitted <code>defaultOpen</code>, so an attribute such as <code>aria-expanded</code> disappeared. An omitted prop and an explicit <code>undefined</code> now take the default, as in React. An explicit <code>null</code> stays <code>null</code>.
        </li>
        {/* source: PR #265 (F248) */}
        <li>
          <strong>A context value used inside an effect or a handler no longer throws a <code>ReferenceError</code>.</strong> Such a component now renders with React.
        </li>
        {/* source: PR #268 (F237) and PR #283 (F255) */}
        <li>
          <strong>Hooks called in unusual ways no longer produce broken JavaScript.</strong> <code>(0, useId)()</code> and <code>(0, useState)(...)</code> compile as the hook. <code>useId.call(null)</code>, <code>.apply(...)</code> and any other use of a React hook that is not a direct call render with React.
        </li>
        {/* source: PR #264 (F223) */}
        <li>
          <strong>Cloudflare Worker builds resolve packages for Workers.</strong> The Worker bundle resolved packages with Bun&rsquo;s conditions instead of the <code>browser</code> and <code>workerd</code> ones, so it could pick the wrong build of a package.
        </li>
        {/* source: PR #269 (F244) */}
        <li>
          <strong>A package that imports <code>.</code> or <code>..</code> resolves to the directory&rsquo;s index file.</strong> It resolved to the package&rsquo;s own entry.
        </li>
        {/* source: PR #261 (F213) */}
        <li>
          <strong>Boolean attributes on custom elements match React.</strong> On a tag with a <code>-</code>, the server HTML and the browser now pass attributes through the way React does.
        </li>
      </ul>

      <h3>Security</h3>
      <ul>
        {/* source: PR #261 (F192, F193), #266 (F226–F228), #271 (F249, F251, F253), #275 (F261); reviewed by Mellow */}
        <li>
          <strong><code>brust shadcn init</code> checks where the shadcn CLI will write before it runs it.</strong> It reads the <code>components.json</code> aliases the way the CLI does, through the <code>tsconfig.json</code> <code>extends</code> chain, and refuses a target outside the project or behind a symbolic link. A registry URL item is fetched and checked the same way first, and resolver variables such as <code>TS_NODE_PROJECT</code> are removed from the CLI&rsquo;s environment. A URL item&rsquo;s <code>registryDependencies</code> and npm <code>dependencies</code> are not checked.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #269 (F243, behaviour change), #274 (F256), #283 (F272), #280 (F273); the Configuration page documents the key */}
        <li>
          <strong>Relative imports that leave the app root fail the build. Monorepos list shared directories in <code>[build] source_roots</code>.</strong> An import such as <code>../../shared/Button</code> now fails with <code>unresolved-import</code> (&ldquo;it leaves the app root&rdquo;). Add <code>source_roots = [&quot;../shared&quot;]</code> under <code>[build]</code> in <code>brust.toml</code>, and both the compiler and the bundler read that directory. An entry that is the app root or contains it (<code>.</code>, <code>..</code>) is refused: list the shared directory itself. <code>brust dev</code> rebuilds when a file in a listed directory changes. See <a href="/docs/configuration">Configuration</a>.
        </li>
        {/* source: PR #269 (F242) */}
        <li>
          <strong>The client and Cloudflare Worker bundles fail the build when brust cannot resolve a package import for the browser.</strong> Before, brust fell back to Bun&rsquo;s resolver, which could pick a Node-only build of the package. The <code>resolve-fallback</code> error names the import, the file that imports it and the reason. Builds for Bun keep the warning.
        </li>
        {/* source: PR #275 (F261) and #271 (F251); code: packages/brust/src/shadcn/init.ts resolveAlias */}
        <li>
          <strong><code>brust shadcn init</code> accepts only <code>@/...</code> and <code>~/...</code> aliases.</strong> Any other alias in <code>components.json</code>, including one shaped like a package name (<code>@scope/name</code>), is refused with the reason, because the shadcn CLI can resolve it to a workspace package instead of your <code>tsconfig.json</code> paths. Rename such aliases to <code>@/...</code> or <code>~/...</code>.
        </li>
        {/* source: PR #266 (F226), #271 (F252) */}
        <li>
          <strong>New dependency: <code>tsconfig-paths</code> 4.2.0</strong>, pinned exactly in <code>@brust/core</code>. It is the resolver the shadcn CLI uses, and only <code>brust shadcn</code> loads it.
        </li>
        {/* source: PR #262 */}
        <li>
          <strong>The pokedex template uses a global <code>app.css</code>, like the blank template.</strong> The layout imports <code>app.css</code> (Tailwind CSS v4), and brust builds it into one hashed stylesheet that each page links once. The prebuilt <code>public/app.css</code> and the step that regenerated it are gone, and <code>brust dev</code> swaps the stylesheet without a reload. The pages look the same.
        </li>
        {/* source: PR #260 (F205) */}
        <li>
          <strong>More children under plain wrappers compile again.</strong> Some children that rendered with React since alpha.14 compile again when brust can prove they are plain values: expressions over strings, numbers and booleans, fields of a module constant that is never changed, and calls to built-in methods that do not change their value.
        </li>
        {/* source: PR #265 (not in this PR: collapsible), ledger F229 (Presence); docs/shadcn-coverage.md collapsible row: react */}
        <li>
          <strong>The shadcn <code>collapsible</code> page still renders with React.</strong> Radix&rsquo;s <code>Presence</code> component, which mounts and unmounts the collapsible content, does not compile yet, so it stays a React island for now.
        </li>
      </ul>

      <h2 id="alpha-15">2.0.0-alpha.15 · 15 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.14: #253–#258 (F200/F203, F198/F199, F197, F214, F188/F189, F215/F219) */}
      <p>Four fixes for pages whose server HTML could differ from React, plus components from packages that compile in more places.</p>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #258 (F215, found by Mellow), allowlist + invariant ruled on the task */}
        <li>
          <strong>Code that runs when a module loads is no longer skipped on the server.</strong> If a component&rsquo;s file changed a value at the top level (<code>items.push(&quot;b&quot;)</code>, or a call that registers something), the server could render the value as it was before that line ran. Such a component now renders with React. Files that only declare values, components and functions are unaffected. Values wrapped in React&rsquo;s <code>forwardRef</code>, <code>memo</code> or <code>cache</code>, or in brust&rsquo;s <code>cache</code>, keep compiling.
        </li>
        {/* source: PR #256 (F214) */}
        <li>
          <strong>Children that show the parent&rsquo;s state update again.</strong> When a component passed children that read its own state to a child component that brust compiles to native code, the children did not update when the state changed. Such a component now renders with React.
        </li>
        {/* source: PR #254 (F198, F199) */}
        <li>
          <strong>Elements are no longer dropped from the server HTML.</strong> An element placed directly in a component&rsquo;s output, or an element passed as a prop, could be missing or wrong in the server-rendered page. brust now renders these itself only when it can prove the result, and otherwise renders with React.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #255 (F197) */}
        <li>
          <strong>Helpers imported from packages compile as children.</strong> A call such as <code>{'{'}formatDate(d){'}'}</code>, where <code>formatDate</code> comes from an npm package, compiles again when brust can prove from the package&rsquo;s source that the helper returns a string, number or boolean, including through re-exports in the package. In alpha.14 these rendered with React.
        </li>
        {/* source: PR #257 (F188, F189) */}
        <li>
          <strong>Package components that render as React islands use the package&rsquo;s published files.</strong> They were bundled from the package&rsquo;s source maps since alpha.12. The build now resolves packages with the same conditions as Bun&rsquo;s bundler, including production builds, and a context Provider and the components that read it always share one copy of the package.
        </li>
      </ul>

      <h2 id="alpha-14">2.0.0-alpha.14 · 15 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.13: #247–#251 (wave A 2b-hooks and 2b-handlers, F173/F190, F204, F201–F202, F206–F209) */}
      <p>The shadcn Toggle compiles to a static page, children that disappeared under plain wrappers render again, and attributes updated in the browser now match the server.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #250 (2b-handlers) and #247 (2b-hooks): Radix's own useControllableState and Toggle, compiled as written */}
        <li>
          <strong>The shadcn Toggle page is static: 87 KB → 5 KB of JavaScript, no React island.</strong> Radix&rsquo;s <code>useControllableState</code> hook and its <code>Toggle</code> now compile as written. When a component spreads its props onto an element and also sets values that change with state (<code>aria-pressed</code>, <code>data-state</code>) or an <code>onClick</code>, the parent binds them in the browser. Hooks that take an options object, call plain helper functions, use <code>useLayoutEffect</code> or <code>useInsertionEffect</code>, or log development-only warnings now compile too.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #248 (F173, F190): plain wrappers on the total child predicate */}
        <li>
          <strong>Children of a plain wrapper no longer disappear.</strong> A child such as <code>{'{'}icons.home{'}'}</code>, <code>{'{'}list[0]{'}'}</code> or a call to an imported helper that returns JSX could render as nothing on the server. brust now renders a child itself only when it can prove the value is plain data, which still covers common cases such as <code>{'{'}price.toLocaleString(){'}'}</code> and <code>{'{'}new Date(d).toLocaleDateString(){'}'}</code>. Anything else renders with React.
        </li>
        {/* source: PR #250 (F206) */}
        <li>
          <strong><code>useRef(initialValue)</code> keeps its initial value</strong> in compiled components. It started as <code>undefined</code>, so an effect that compared against the previous value ran its change logic on mount.
        </li>
        {/* source: PR #251 (F201, F202) */}
        <li>
          <strong>Attributes updated in the browser match the server&rsquo;s HTML.</strong> Boolean and enumerated attributes such as <code>hidden</code>, <code>aria-*</code> and <code>data-*</code> follow the same table on both sides, and the safe-URL check now covers links inside SVG.
        </li>
        {/* source: PR #250 (F207, F208) */}
        <li>
          <strong>Two cases that broke the compiled JavaScript are fixed:</strong> reading the whole <code>props</code> object in a handler of a component that also spreads <code>...rest</code>, and a hook whose arguments are computed from other values.
        </li>
      </ul>

      <h3>Security</h3>
      <ul>
        {/* source: PR #249 (F204), reviewed by Mellow */}
        <li>
          <strong>Loader data cannot overwrite internal per-component values.</strong> A key returned by a loader with the shape of brust&rsquo;s per-instance data is dropped, as job results already were in alpha.13.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #248 (F197, F205) */}
        <li>
          <strong>Some children now render with React instead of being compiled:</strong> calls to helpers imported from packages, and method calls on state or list items that brust cannot prove are plain values. The output is the same.
        </li>
      </ul>

      <h2 id="alpha-13">2.0.0-alpha.13 · 15 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.12: #242–#245 (R42.2–R42.3, wave A PR 2a, F195–F196, F186–F187) */}
      <p>Fixes for attributes and event handlers that did not behave like React, plus internal hardening.</p>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #244 (F196, found by knock2 in the bubble-input spike); one classifier from React 19's table, checked against react-dom */}
        <li>
          <strong><code>aria-*</code> and <code>data-*</code> attributes set to <code>false</code> render like React.</strong> A dynamic <code>aria-pressed={'{'}false{'}'}</code>, <code>data-state</code> or another attribute that React prints as text was dropped from the HTML. It is now printed as <code>&quot;false&quot;</code>, on the server and when the value changes in the browser.
        </li>
        {/* source: PR #244 (F195) */}
        <li>
          <strong>Event handlers can call <code>isPropagationStopped()</code>.</strong> Compiled handlers receive the browser&rsquo;s event, which lacked the methods React adds. <code>event.isPropagationStopped()</code> threw a <code>TypeError</code>. The event now has React&rsquo;s <code>isPropagationStopped</code>, <code>isDefaultPrevented</code>, <code>persist</code>, <code>nativeEvent</code> and <code>isPersistent</code>.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #243 (wave A PR 2a): ctx_pkg fail-closed rule */}
        <li>
          <strong>The shadcn <code>select</code> page renders as a React page with one island</strong> (117 KB, was 118 KB), because more Radix package sources are now read for compilation (switch, checkbox, controllable state), and a context consumer from a package source inside an island keeps its caller in React.
        </li>
        {/* source: PR #242 (R42.3; R42.1 measured, not shipped) */}
        <li>
          <strong>The docs explain when islands become interactive.</strong> The time between the first paint and hydration equals a React server-rendered page, and islands keep loading right away by default. Preloading the React chunks was measured and not shipped: it made hydration slightly earlier but the first paint later on slow connections.
        </li>
        {/* source: PR #245 (F186, F187), reviewed by Mellow */}
        <li>
          <strong>Internal hardening.</strong> Server job modules can only be imported by the build&rsquo;s own job files, and job results live under a reserved prefix that loader data cannot overwrite.
        </li>
      </ul>

      <h2 id="alpha-12">2.0.0-alpha.12 · 15 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.11: #236–#240 (context lowering 1a and 1c, F181, F155 tests, F183) */}
      <p>Context Providers that brust can lower, shadcn setup in <code>bun create</code>, no idle workers for static shadcn apps, and fixes for children that disappeared.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #237 (F181 + the F175 later row) */}
        <li>
          <strong><code>bun create @brust/app my-app --shadcn button card</code></strong> creates the project and runs <code>brust shadcn init</code> in it, in one command.
        </li>
        {/* source: PR #236 and #239 (S2 wave A PR 1a and 1c, plan 2026-10-14-shadcn-context-lowering) */}
        <li>
          <strong>Context Providers compile.</strong> A component that provides a value with <code>createContext</code> (or Radix&rsquo;s <code>createContextScope</code>) and the components that read it now compile without React when the Provider&rsquo;s value is literal data and the children under it read only props, locals, constants, or module helpers that brust can prove return a string, number or boolean. Anything else keeps the Provider as a React island, with a named reason in the build output. The Radix Progress pages still render as islands.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #236 (jsx-const-child guard, found in review by Mellow) */}
        <li>
          <strong>A JSX constant used as children no longer disappears.</strong> <code>const icon = &lt;Star /&gt;</code> (in the same file or imported), passed as <code>{'{'}icon{'}'}</code> to a component that brust compiles, could render as an empty element on the server. It now renders, using React where brust cannot prove what the value is.
        </li>
        {/* source: PR #236 (integration with #229) */}
        <li>
          <strong>A context consumer with server work inside a React island no longer fails the build.</strong> The component that renders it stays React. The shadcn collapsible, dialog and sheet pages are affected: each now renders as a React page with one island, at about the same size as before (89, 101 and 101 KB).
        </li>
      </ul>

      <h3>Security</h3>
      <ul>
        {/* source: PR #237, reviewed by Mellow */}
        <li>
          <strong><code>brust shadcn init</code> is safer to run and to copy from.</strong> It no longer writes through a symlinked <code>tsconfig.json</code> or <code>components.json</code>. It installs the exact package versions it was tested with, and it warns that a component given as a registry URL installs third-party code. Every command it prints for you to run quotes the folder and component names, so pasting them into a shell cannot run anything else.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #240 (F183) */}
        <li>
          <strong>Static shadcn apps start with no worker processes.</strong> Server code that no page uses is no longer written to <code>jobs.js</code>, and it no longer counts when <code>brust start</code> decides whether it needs workers. The pages are served the same.
        </li>
        {/* source: PR #236 (lead ruling on Provider frame values) */}
        <li>
          <strong>A context Provider whose value comes from props, state or a function call stays a React island.</strong> brust lowers a Provider only when its value is literal data; any other value keeps the React behaviour exactly.
        </li>
      </ul>

      <h2 id="alpha-11">2.0.0-alpha.11 · 15 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.10: #228–#234 (F165, F164 PR 2a + F169, F148a, F175, F182, F178, F164 PR 2b) */}
      <p>A one-command shadcn/ui setup, fewer worker processes for static apps, more components that compile, and fixes for builds that failed on valid React.</p>

      <h3>New</h3>
      <ul>
        {/* source: PR #231 (F175, human request; plan 2026-10-14-shadcn-init-command, R41.1–R41.10) */}
        <li>
          <strong><code>brust shadcn init</code> sets up shadcn/ui in one command.</strong> Run <code>bunx brust shadcn init button card dialog</code> in a project. It writes <code>components.json</code>, adds the <code>@/*</code> path to <code>tsconfig.json</code> (your comments are kept) and installs the four packages the components use. Then it runs the shadcn CLI, at a pinned version, to add the theme and the components you named. A second run skips every step that is already done. <a href="/docs/guides/shadcn-setup">Set up shadcn/ui</a> is rewritten around it.
        </li>
      </ul>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #232 (F182): #229 re-based instance records only for static wrappers */}
        <li>
          <strong>A native component that holds a component with its own server work no longer fails the build.</strong> A component with state and a handler that renders a child with a server job or <code>useId</code> stopped <code>brust build</code> with <code>nested-instance</code>. The component that renders it now stays React.
        </li>
        {/* source: PR #233 (F178, found by knock2 in the wave B spike) */}
        <li>
          <strong>An object constant used in an event handler no longer breaks the build.</strong> <code>const step = {'{'} up: 1, down: -1 {'}'}</code> inside a component, read in an <code>onClick</code>, was printed as invalid JavaScript and stopped <code>brust build</code>. It now compiles and behaves as in React.
        </li>
        {/* source: PR #229 (F169, Mellow N1) */}
        <li>
          <strong><code>useId</code> no longer repeats the same id.</strong> A child that calls <code>useId</code>, passed through a component that renders its children in every row of a list, printed the same id in each row. Such a child now renders with React.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #228 (F165, R40.1): manifest needs_workers */}
        <li>
          <strong>An app whose pages are all static no longer starts worker processes.</strong> If no page has a loader, a server job, an action, a React island to render on the server or a cache adapter, <code>brust start</code> serves without workers. It therefore no longer imports your route modules: top-level code in them runs during <code>brust build</code>, not at start.
        </li>
        {/* source: PR #229 (F164 PR 2a, R34.83 + static-wrapper re-base) */}
        <li>
          <strong>Props spread into a component that does server work now compile.</strong> A wrapper that spreads its props into such a child (<code>{'{'}...props{'}'}</code>) used to keep the page in React. It now compiles, and the shadcn <code>aspect-ratio</code> page goes from 74 KB of JavaScript to none.
        </li>
        {/* source: PR #234 (F164 PR 2b, R34.96 job fusion), served parity with React folded and per request */}
        <li>
          <strong>Components whose children need their own server work run as one job.</strong> When a component computes something on the server and so does a child it renders (shadcn&rsquo;s pagination link inside a button, an input group&rsquo;s addon), the child now runs inside the parent&rsquo;s job instead of keeping the page in React. Client JavaScript on the shadcn pages: pagination 87 → 0 KB, button-group 86 → 0 KB, separator 84 → 0 KB, input-group 87 → 4 KB, field 86 → 4 KB.
        </li>
        {/* source: PR #230 (F148a, R34.116–R34.125), reviewed for the data path (Afrojack) and security (Mellow) */}
        <li>
          <strong>A component that passes its own props into a React island compiles.</strong> If a wrapper renders an island and passes it <code>{'{'}title{'}'}</code>, <code>{'{'}children{'}'}</code> or a condition over its props, the page stays static and only the island loads React. Values from a request are only ever rendered as text or as attribute values, never as markup. A <code>style</code> object, a list over props and a wrapper that also spreads props into the island still render with React.
        </li>
      </ul>

      <h2 id="alpha-10">2.0.0-alpha.10 · 14 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.9: #222–#226 (F153b parts 3–4, hardening batch, F149, F164 PR 1) */}
      <p>Mostly fixes: pages that rendered the wrong classes or text, builds that failed on valid React, and one security hardening. Upgrading is recommended.</p>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #225 (F149 + challenge 9b2a99a9): brust-core projected a missing job input as null; cva treats null as "no variant" */}
        <li>
          <strong>A component built with <code>cva</code> gets its default classes when you omit a variant.</strong> A shadcn-style <code>&lt;Alert&gt;</code> or <code>&lt;Badge&gt;</code> without a <code>variant</code> prop was rendered by the server without its <code>defaultVariants</code> classes, because a missing prop reached the class function as <code>null</code> instead of <code>undefined</code>. It now matches React, including nested props, explicit <code>null</code>, default parameters and <code>??</code>.
        </li>
        {/* source: PR #223 (F168, found by Afrojack in review) */}
        <li>
          <strong>A prop named <code>loop</code>, <code>range</code>, <code>namespace</code>, <code>caller</code> or <code>self</code> renders its value.</strong> Read as <code>props.loop</code> (or <code>rest.self</code>), it printed the server template&rsquo;s own object, such as <code>&lt;loop 0/2&gt;</code>. Those reads now render with React.
        </li>
        {/* source: PR #226 (F164 PR 1, R34.97) */}
        <li>
          <strong>Valid React no longer stops the build with <code>nested-instance</code> or <code>instance-prop-path</code>.</strong> Shapes such as <code>&lt;Button className={'{'}cn('a', props.x){'}'} /&gt;</code> in a page, a component with server-computed props inside another inlined component, or an island with per-row props in nested lists now render with React instead of failing <code>brust build</code>.
        </li>
      </ul>

      <h3>Security</h3>
      <ul>
        {/* source: PR #223 (hardening batch item 1, F163), signed off by Mellow */}
        <li>
          <strong><code>server-only</code> modules stay on the server.</strong> A module that imports <code>server-only</code> and is reached from code that runs in the browser is refused with brust&rsquo;s own error, including through re-exports and dynamic imports. The build also checks that <code>.brust</code> and <code>.brust/pkg-src</code> stay inside your app before deleting anything there.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #225 (F149, R34.88–R34.95): evaluated once at build with the real packages, no port */}
        <li>
          <strong>Class names built from constants are computed at build time.</strong> <code>cn(…)</code>, <code>cva(…)</code>, <code>clsx</code> and <code>tailwind-merge</code> calls whose inputs are constants run once during <code>brust build</code> (with the real packages) and the page carries the resulting class string, so the server does less work per request. <code>brust dev</code> keeps computing them per request; the output is the same.
        </li>
        {/* source: PR #224 (F153b part 4) and PR #222 (F153b part 3) */}
        <li>
          <strong>More prop shapes compile.</strong> A prop default that reads a module constant (<code>orientation = DEFAULT_ORIENTATION</code>), and a spread onto an HTML element of a constant whose value is chosen by a condition (<code>const attrs = vertical ? a : b</code>, then <code>{'{'}...attrs{'}'}</code>).
        </li>
      </ul>

      <h2 id="alpha-9">2.0.0-alpha.9 · 14 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.8: #216–#220 (F153b part 2, L35, F153c, F161, F159); docs/shadcn-coverage.json */}
      <p>
        brust now compiles published library source, more shadcn/ui pages ship no JavaScript, and there is a guide for setting up shadcn/ui. See <a href="/docs/guides/shadcn-setup">Set up shadcn/ui</a> and <a href="/docs/shadcn">shadcn/ui and libraries</a>.
      </p>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #219 lane/props-pattern-fix (F161): found by Mellow; the template read `data-x` as `data - x` */}
        <li>
          <strong>A props pattern with a quoted key no longer breaks every render.</strong> <code>function C({'{'} 'data-x': dx, ...rest {'}'})</code> compiled, but each render of that component failed and the page answered 500. A default that is an immediately called function, <code>{'{'} a = (() =&gt; 1)() {'}'}</code>, rendered empty. Both, and the related defaults that could not be printed, now render with React (a named fallback), in parameter and body patterns.
        </li>
      </ul>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #218 lane/package-source (F153c): sourcesContent extracted to .brust/pkg-src, integrity-checked against the dist, never executed */}
        <li>
          <strong>Published packages are compiled from their own source.</strong> When a package ships its original TypeScript in its source maps (every <code>@radix-ui/*</code> package does), brust compiles the components you use instead of shipping them as a React island. The first one is Radix Label: the label page goes from 85 KB to 4 KB of JavaScript. A package without its source stays an island, as before.
        </li>
        {/* source: PR #220 lane/icon-shapes (F159, R34.76–R34.78) */}
        <li>
          <strong><code>@/</code> imports, icons that receive props, and <code>??</code> fallbacks compile.</strong> <code>tsconfig.json</code> <code>paths</code> (such as <code>"@/*": ["./*"]</code>, which the shadcn CLI writes) resolve like relative imports; a lucide icon that receives <code>{'{'}...props{'}'}</code> renders as plain SVG; <code>{'{'}children ?? &lt;ChevronRight /&gt;{'}'}</code> renders without React. The spinner, breadcrumb and button pages ship no JavaScript.
        </li>
        {/* source: PR #216 lane/forwardref-body-destructure (F153b part 2, R34.66) */}
        <li>
          <strong>Props destructured in the component body.</strong> <code>const {'{'} a, b = 1, ...rest {'}'} = props</code> compiles like the same pattern in the parameter list.
        </li>
        {/* source: PR #217 lane/shadcn-setup-guide (L35), verified with the real shadcn CLI on a fresh project */}
        <li>
          <strong>Guide: set up shadcn/ui.</strong> A step-by-step guide from <code>bun create @brust/app</code> to shadcn/ui components, and a new &ldquo;React &amp; libraries&rdquo; section in these docs.
        </li>
      </ul>

      <h2 id="alpha-8">2.0.0-alpha.8 · 14 October 2026</h2>
      {/* source: PR #214 lane/revive-hardening (F158, R34.69–R34.75); the HTTP 500 was reproduced by Mellow on 2.0.0-alpha.6 and alpha.7 (React error #31 thrown by the SSR job) */}
      <p>A fix release. Upgrade if your app uses 2.0.0-alpha.6 or alpha.7.</p>

      <h3>Fixed</h3>
      <ul>
        {/* source: PR #214: nestedOf returned undefined for element-only lowered children, so the island had no revive code */}
        <li>
          <strong>A page no longer answers HTTP 500 when a React island gets plain HTML elements as children.</strong> In 2.0.0-alpha.6 and alpha.7, an island whose JSX children (or element-valued props) were only plain elements, such as <code>&lt;TooltipTrigger&gt;&lt;span&gt;…&lt;/span&gt;&lt;/TooltipTrigger&gt;</code>, made the server render fail with React error #31 and the whole page returned 500. Those children now render as React elements.
        </li>
      </ul>

      <h3>Security</h3>
      <ul>
        {/* source: PR #214 (R34.69–R34.72); the revive-hardening plan §2 threat model */}
        <li>
          <strong>Request data can no longer be turned into elements by the island revive.</strong> In 2.0.0-alpha.7, when one component was both a page or layout and a React island that received JSX children from another file, data returned by its loader could reach the code that rebuilds those children, so a loader value shaped like brust&rsquo;s internal markers could add elements to the page. React&rsquo;s escaping, the removal of <code>dangerouslySetInnerHTML</code> and the island&rsquo;s own component list still applied. Now a page or layout is never such a host (the caller falls back to React with <code>revive-host-route-root</code>), only names the compiler declared are rebuilt, and a server render rejects reserved <code>$</code> keys in a host&rsquo;s inputs.
        </li>
      </ul>

      <h2 id="alpha-7">2.0.0-alpha.7 · 14 October 2026</h2>
      {/* source: the pull requests merged after v2.0.0-alpha.6: #206–#212 (F142 PR1 and PR2, F138h, F153a, F157, F155, F153b part 1); docs/shadcn-coverage.json (64 of 64 pages build) */}
      <p>
        Every page of the shadcn/ui fixture now builds, lists and conditions made of constants no longer force a React island, and the largest page is smaller. See <a href="/docs/shadcn">shadcn/ui and React libraries</a> for the current numbers.
      </p>

      <h3>Upgrade note</h3>
      {/* source: PR #210 (F142 PR 2): MANIFEST_VERSION 2 to 3 in crates/brust-core/src/manifest.rs; the refusal text is that file's Version error, produced by starting a version 2 manifest with that build (Dew, task per-instance-jobs). */}
      <p>
        <strong>Rebuild your app after you upgrade.</strong> The build output (<code>dist/manifest.json</code>) changed format, from version 2 to 3. A build made with an earlier brust is refused when it starts:
      </p>
      <CodeBlock code={blocks.refusal.code} lang={blocks.refusal.lang} cwd={blocks.refusal.cwd} html={blocks.refusal.html} />
      <p>Run <code>brust build</code> again with the new version; nothing else changes in your project.</p>

      <h3>Changes</h3>
      <ul>
        {/* source: PR #207 lane/island-prop-demotion (F138h, R34.56–R34.60): island-prop is a fallback, not a build error */}
        <li>
          <strong>A function or a changing value passed to a React island no longer fails the build.</strong> The component that passes it renders with React, like every other shape brust does not lower, and the build prints <code>island-prop</code> as a fallback. Before, such a page stopped with <code>error island-prop</code>.
        </li>
        {/* source: PR #206 lane/per-instance-jobs PR 1 (F142, R34.42): a fed instance whose job inputs are the same in every row of a list over a module constant or an inline array */}
        <li>
          <strong>Lists over a constant.</strong> A component rendered in a <code>.map</code> over a module constant or an inline array, whose props do not depend on the row, is rendered once per page instead of making the page a React island (<code>instance-list-path</code>). A table of rows built from a constant array is static.
        </li>
        {/* source: PR #210 lane/per-instance-jobs PR 2 (F142, R34.43): rows of a constant list ride the manifest (per-row-literal), hence manifest version 3 */}
        <li>
          <strong>A component fed by the row of a constant list.</strong> A component rendered in a <code>.map</code> over a module constant or inline array, whose props read the row, gets one job call per row from the literal instead of falling back. The served HTML of the started page equals the React build&rsquo;s.
        </li>
        {/* source: PR #209 lane/constant-slots (F157, R34.49–R34.55): a closed-subset folder, never runs your code */}
        <li>
          <strong>Constant lists, conditions and element props inside an island&rsquo;s children.</strong> <code>[1, 2, 3].map(n =&gt; &lt;li&gt;{'{'}n{'}'}&lt;/li&gt;)</code>, <code>Array.from({'{'} length: 4 {'}'}, …)</code>, a constant condition, and an element passed as a prop (<code>content={'{'}&lt;Tooltip /&gt;{'}'}</code>) are worked out at build time. The scroll-area, carousel, sidebar and chart pages stop being React pages, each keeping only its library island. A prop named <code>$…</code> on an island fails closed.
        </li>
        {/* source: PR #211 lane/esm-resolve (F155, R37.1–R37.4): staged bare imports resolve natively; one React copy across chunks is a test */}
        <li>
          <strong>Smaller island bundles.</strong> A package imported by a staged island is now resolved the way your own source is, so it is tree-shaken: the dialog page goes from 114 to 102 KB gzip, and the chart page stays at 240 KB now that it is a static page (without this change it would have grown to 324 KB). One copy of React is bundled across island, runtime and job chunks, for the Bun build, the Cloudflare build and <code>--target static</code>.
        </li>
        {/* source: PR #212 lane/forwardref-components (F153b part 1, R34.63, R34.64): forwardRef components compile; refs drop on hosts */}
        <li>
          <strong><code>forwardRef</code> components.</strong> <code>const X = React.forwardRef(function X(props, ref) {'{'} … {'}'})</code>, an arrow callback, <code>export default forwardRef(…)</code> and alias exports (<code>export {'{'} X, X as Root {'}'}</code>) compile like any component. A forwarded <code>ref={'{'}ref{'}'}</code> on an HTML element is dropped; any other use of the ref (reading it, passing <code>ref</code> to a component, <code>useImperativeHandle</code>) keeps the component on React (<code>forwardref-ref</code>).
        </li>
        {/* source: PR #208 lane/jsx-runtime-call (F153a, R34.67): hand-written jsx() calls fall back */}
        <li>
          <strong>A hand-written <code>jsx()</code> call is no longer printed as an object.</strong> A call to <code>jsx</code>, <code>jsxs</code> or <code>jsxDEV</code> from <code>react/jsx-runtime</code> now falls back to React (<code>jsx-runtime-call</code>). Before, the page compiled static with the element object in its HTML.
        </li>
      </ul>

      <h2 id="alpha-6">2.0.0-alpha.6 · 14 October 2026</h2>
      {/* source: tag v2.0.0-alpha.6 (22675c21), the pull requests merged since v2.0.0-alpha.5: #196–#205 */}
      <p>
        This release is about React code you did not write for brust. The compiler now reads what shadcn/ui components are made of, so more of them render as static markup or a native component instead of a React island.
        See <a href="/docs/shadcn">shadcn/ui and React libraries</a> for what compiles and what does not, with the numbers from the build.
      </p>

      <h3>You can now write</h3>
      <ul>
        {/* source: PR #200 lane/rest-props (shadcn S1.2, R34.14–R34.19): rest props in the props pattern and {...props} spreads */}
        <li>
          <strong>Rest props and JSX spread.</strong> <code>function Card({'{'} className, ...props {'}'})</code> followed by <code>&lt;div {'{'}...props{'}'} /&gt;</code> compiles. It used to be a React island (<code>prop-pattern</code>, <code>spread-props</code>).
        </li>
        {/* source: PR #202 lane/spread-handlers (shadcn S1.3, R34.18–R34.20): the parent binds the forwarded function on the child's element */}
        <li>
          <strong>A handler through a child&rsquo;s rest spread.</strong> <code>&lt;Button onClick={'{'}add{'}'}&gt;</code> where <code>Button</code> spreads its props onto a <code>&lt;button&gt;</code>: the parent binds the handler on that element and becomes a native component, instead of the pair falling back to React. A handler that closes over the child&rsquo;s own state, and render props, still keep the component a React island.
        </li>
        {/* source: PR #204 lane/local-component (R34.28–R34.34): const Comp = asChild ? Slot : "button" resolved at the call site */}
        <li>
          <strong><code>asChild</code> and <code>Slot</code>.</strong> <code>const Comp = asChild ? Slot.Root : 'button'</code> is resolved where the component is used: <code>&lt;Button&gt;</code> is a button, <code>&lt;Button asChild&gt;&lt;a href="/x"&gt;…&lt;/a&gt;&lt;/Button&gt;</code> is the link carrying the button&rsquo;s props. A value that is not known when you build still makes the component an island.
        </li>
        {/* source: PR #205 lane/member-tag (R34.35–R34.41): <Pkg.Member> and const aliases resolve to the package export */}
        <li>
          <strong><code>&lt;Pkg.Member&gt;</code> tags.</strong> <code>&lt;DialogPrimitive.Root&gt;</code> and a <code>const Root = DialogPrimitive.Root</code> alias resolve to the package&rsquo;s export, which renders as an island like any package component. A member that the package does not have fails with <code>brust: &lt;package&gt; has no export &lt;path&gt;</code> when the island loads.
        </li>
        {/* source: PR #203 lane/island-children (R34.21–R34.27): constant JSX children travel into the island as JSON */}
        <li>
          <strong>Constant children inside an island.</strong> Markup between the tags of a React island, when it is constant, is handed to the island as data. The page around it stays static; before, one such island made the whole page one island.
        </li>
        {/* source: PR #198 lane/named-export-islands (S1.1): an island whose component is a named export of its file */}
        <li>
          <strong>Components exported by name.</strong> A file that exports several components (<code>Card</code>, <code>CardHeader</code>, …) can have any of them rendered as an island. Before, building such a page failed with <code>No matching export … for import &quot;default&quot;</code>.
        </li>
      </ul>

      <h3>What got smaller</h3>
      <ul>
        {/* source: PR #201 lane/runtime-split (L33); packages/brust/src/build/features.ts:8 (the feature modules), crates/brust-core/src/render.rs (the modulepreload links) */}
        <li>
          <strong>A page loads only the browser runtime it uses.</strong> The runtime is a small core plus feature files (<code>basics</code>, <code>if</code>, <code>for</code>, <code>model</code>, <code>html</code>, <code>island</code>, <code>store</code>). The build records which a page needs and the page links exactly those, with <code>modulepreload</code>. Before, every page with a native component loaded the whole runtime. See <a href="/docs/rendering-tiers">Rendering tiers</a>.
        </li>
      </ul>

      <h3>CSS</h3>
      <ul>
        {/* source: PR #196 lane/tailwind-compiler (L32, F135): the app's own Tailwind version compiles the app's CSS; 4.1 is the floor with a clear error */}
        <li>
          <strong>Your Tailwind compiles your CSS.</strong> The Tailwind version installed in your app builds your stylesheet, not a copy bundled with brust. Tailwind 4.1 is the minimum; an older version stops the build with an error that says so. See <a href="/docs/css">CSS</a>.
        </li>
      </ul>

      <h3>Measuring shadcn/ui</h3>
      <ul>
        {/* source: PRs #197 lane/shadcn-survey and #199 lane/shadcn-measured: scripts/shadcn, docs/shadcn-coverage.md and .json */}
        <li>
          A fixture app with the shadcn/ui components, built page by page, writes <code>docs/shadcn-coverage.md</code> and <code>docs/shadcn-coverage.json</code>: tier, islands and client JavaScript per page, and the ranked list of what still blocks. CI fails when the committed copy is stale.
        </li>
      </ul>

      <h2 id="earlier">Earlier versions</h2>
      <ul>
        {/* source: tag v2.0.0-alpha.5 (f3ec0349) and PRs #181–#195 */}
        <li>
          <strong>2.0.0-alpha.5</strong> · 13 October 2026. The documentation site on Tailwind (#191–#195), its stylesheet through the brust CSS pipeline (#186), <code>create-app</code> writes the current version (#187), and fixes for two flaky tests (server start-up logging #181, a 413 on chunked bodies #183).
        </li>
        {/* source: tag v2.0.0-alpha.4 (c7d937e0) and PRs #156–#180 */}
        <li>
          <strong>2.0.0-alpha.4</strong> · 13 October 2026. Static export (<code>--target static</code>, #159), the CSS pipeline and Tailwind (#163, #167), components from packages as islands (#161), build-time evaluation of constant slots (#164, #174), lucide icons as inline SVG (#178), CSS Modules folded into class names (#177), standalone actions (#172), the dev tools panel (#166), and a blank template with Tailwind (#168, #180).
        </li>
        {/* source: tag v2.0.0-alpha.3 annotation: "M4-CF: Cloudflare Workers runtime (workers-rs, @brust/core-cf) + cache adapters (@brust/core/cache-adapter, @brust/cache-redis, @brust/cache-cloudflare)" */}
        <li>
          <strong>2.0.0-alpha.3</strong> · 12 October 2026. The Cloudflare Workers runtime (<code>@brust/core-cf</code>) and cache adapters: <code>@brust/core/cache-adapter</code>, <code>@brust/cache-redis</code>, <code>@brust/cache-cloudflare</code>.
        </li>
        {/* source: tag v2.0.0-alpha.2 and PR #143 (beta1 follow-ups F81–F91) */}
        <li>
          <strong>2.0.0-alpha.2</strong> · 12 October 2026. Follow-ups to the first alpha: cache read stamps for the L1 and job caches, the cross-site guard for actions, large action bodies.
        </li>
        {/* source: tag v2.0.0-alpha.1 and PRs #140–#142 (M3-F, M3-P) */}
        <li>
          <strong>2.0.0-alpha.1</strong> · 12 October 2026. The first v2 release: the unified store, Actions served as an Elysia app behind the Rust HTTP server, <code>bun create @brust/app</code>, and the performance work with its benchmark suite.
        </li>
      </ul>
    </section>
  )
}
