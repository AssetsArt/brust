// React coverage — what each React API becomes in brust (native, static, island, partial), one table per group.
// Everything on this page is read from docs/react-coverage.json, the report the coverage battery regenerates; the page
// holds no number of its own. source: docs/react-coverage.json (summary, groups, entries), docs/react-coverage.md.
import coverage from '../../../docs/react-coverage.json'
import type { TocItem } from '../../lib/nav'
import Lead from '../../components/docs/Lead'
import TableWrap from '../../components/docs/TableWrap'

type Status = 'native' | 'static' | 'island' | 'partial' | 'n/a'

interface Entry {
  name: string
  url: string
  status: Status
  note: string
  diagnostics: string[]
}

interface Group {
  id: string
  title: string
  entries: Entry[]
}

export interface ReactCoverageData {
  toc: TocItem[]
  reference: string
  summary: Record<'entries' | 'native' | 'static' | 'island' | 'partial' | 'n/a', number>
  groups: Group[]
}

const TIER: Record<Status, string> = {
  native: 'Native',
  static: 'Static',
  island: 'React island',
  partial: 'Partial',
  'n/a': 'Not applicable',
}

/** The report's note without its internal spec reference ("spec §4.3 useRef" → "useRef"); empty when nothing is left. */
function plainNote(e: Entry): string {
  const n = e.note
    .replace(/^spec §[\d.]+(?: react tier)?:?\s*/, '')
    .replace(/outside §[\d.]+/g, 'outside the supported hooks')
    .replace(/\b(spec §[\d.]+|F\d+)\b:?\s*/g, '')
    .replace(/\s*§[\d.]+/g, '')
    .trim()
  return n === e.name || n === `<${e.name}>` ? '' : n
}

export async function reactCoverageLoader(): Promise<ReactCoverageData> {
  const groups: Group[] = Object.entries(coverage.groups).map(([id, title]) => ({
    id,
    title: title as string,
    entries: (coverage.entries as Entry[]).filter((e) => (e as Entry & { group: string }).group === id),
  }))
  return {
    toc: [{ id: 'summary', title: 'Summary' }, ...groups.map((g) => ({ id: g.id, title: g.title }))],
    reference: `react.dev, fetched ${coverage.reference.fetched}`,
    summary: coverage.summary as ReactCoverageData['summary'],
    groups,
  }
}

export default function ReactCoverage({ reference, summary, groups }: ReactCoverageData) {
  return (
    <section style={{ display: 'contents' }}>
      <h1>React coverage</h1>
      <Lead>
        Each React API, and what brust does with it: lowered to native code, rendered once as static markup, or left to React as an island. Every row is a case the test battery builds and checks.
      </Lead>

      <h2 id="summary">Summary</h2>
      <p>
        {summary.entries} entries from the React reference ({reference}): <strong data-testid="count-native">{summary.native}</strong> native,{' '}
        <strong data-testid="count-static">{summary.static}</strong> static, <strong data-testid="count-island">{summary.island}</strong> island,{' '}
        <strong data-testid="count-partial">{summary.partial}</strong> partial, <strong data-testid="count-na">{summary['n/a']}</strong> not applicable.
      </p>
      <ul>
        <li>
          <strong>Native</strong>: compiled to a template the server fills and a binding the browser updates; no React in the browser.
        </li>
        <li>
          <strong>Static</strong>: rendered once; the page ships the markup and nothing else.
        </li>
        <li>
          <strong>React island</strong>: the component runs in React, rendered by the worker and hydrated in the browser. The rest of the page keeps its tier.
        </li>
        <li>
          <strong>Partial</strong>: some shapes of the API are native or static and others are islands; the note says which.
        </li>
        <li>
          <strong>Not applicable</strong>: the API has no meaning in brust (there is no Server Components runtime).
        </li>
      </ul>

      <h2 id="control-flow">Early returns and switch</h2>
      {/* source: crates/brust-compiler/src/analyze/hooks.rs:4484 (read_switch_chain: stacked cases, default last, a literal-message throw as the default, the refusals);
          crates/brust-compiler/tests/hooks_reader.rs:919 (accepted forms and each refusal); tests/server/switch-return.chromium.test.ts:59-74 (static page equals React's markup, strict ===, native on state). */}
      <p>
        A component body may choose what it returns with an early-return chain, <code>if (a) return A</code> and so on down to a last return, or with a <code>switch</code> on a prop, a state value or a member path such as <code>item.type</code>, when every case
        ends in <code>return</code>. Stacked cases (<code>case 'a': case 'b':</code>) and a <code>default</code> are fine, and a <code>default</code> may throw <code>new Error</code> with a literal message. Cases compare with <code>===</code>, so the string <code>'1'</code> does not
        match the number <code>1</code>. The tier follows the discriminant like any condition: props only keeps the page static, state makes the choice follow the clicks.
      </p>
      <p>
        A <code>switch</code> that could fall through, leave with <code>break</code>, declare a <code>const</code> outside braces, or test something that is not a literal stays a React island, and the build names it <code>switch-fallthrough</code>. End every case with <code>return</code> to keep it native or static.
      </p>
      {/* source: crates/brust-compiler/src/lower/template.rs (Printer::if_chain: one branch per case; Printer::twice: TWICE_BUDGET, reactive-if-depth);
          crates/brust-compiler/tests/if_chain.rs; tests/server/if-chain.chromium.test.ts (a 38-case switch in the rows of a store-reactive list). */}
      <p>
        However long the chain, each case is printed once. Conditionals nested inside one another are different: a level that follows state, a store or a list row
        prints both of its branches, so what sits under it doubles. A component whose nested conditionals and lists print more than 8 MiB of such copies stops the
        build with <code>reactive-if-depth</code>, naming the component and the depth. Turn the nesting into one <code>if / else if</code> chain or{' '}
        <code>switch</code>, or compute the choice into one value first.
      </p>

      <h2 id="lists">Lists</h2>
      {/* source: crates/brust-compiler/src/analyze/jsx.rs (read_list: item patterns, row statements, the list-shape reasons);
          crates/brust-compiler/tests/list_shapes.rs (accepted shapes and each refusal); tests/server/list-shapes.chromium.test.ts (a state list: served == React, clicks per row). */}
      <p>
        A list is <code>items.map(callback)</code> or <code>Array.from(items, callback)</code>, where the callback returns JSX with a <code>key</code>. The item may be a name or a flat
        pattern, <code>{'({ id, name: label }) =>'}</code> or <code>{'([key, , value]) =>'}</code>; the index, when there is one, is a name. The body may be one expression, or a block of{' '}
        <code>const name = value;</code>, <code>if (cond) return &lt;li …/&gt;;</code> and <code>if (cond) return null;</code> statements before one last{' '}
        <code>return &lt;li …/&gt;</code> (or <code>return null</code>). A row const may read the item, the index, props, state, the consts above it and helper functions.
      </p>
      <p>
        A list may sit under a condition: <code>{'{items && items.map(…)}'}</code>, <code>{'{open ? items.map(…) : null}'}</code>, and <code>{'{path.items?.map(…)}'}</code> when what is
        left of <code>?.map</code> is a plain path (<code>a.b.c</code>). A longer optional chain (<code>a?.items.map(…)</code>) stays a React island.
      </p>
      <p>
        brust does not keep a row const as a variable: each place that reads it reads its value. React computes the value once per row, brust where it is read, so a const read twice calls
        its helper twice. For a render that is pure and does not throw, the output is the same.
      </p>
      <p>
        Four kinds of callback stay a React island, and the build names them <code>list-shape</code> with the reason: an item pattern with a default value, a nested pattern, a rest
        element or a computed key, or a pattern as the index; a row binding that is <code>let</code>, <code>var</code> or a pattern, or a const that holds JSX or calls a hook; an
        early return that has an <code>else</code> or returns a value that is not JSX or <code>null</code>; and a row const read where a nested list or a function declares a name
        its value reads (rename that inner name).
      </p>
      {/* source: crates/brust-compiler/src/analyze/jsx.rs (is_markup, markup_const); crates/brust-compiler/tests/markup_shapes.rs. */}
      <p>
        The arms of a child condition may be conditions themselves: <code>{'{icon ?? (item.logo ? <img …/> : <Icon …/>)}'}</code>,{' '}
        <code>{'{a ? a : b ? <X/> : <Y/>}'}</code>. A <code>const</code> of the component body that holds JSX (<code>{'const content = <>…</>'}</code>, a condition or a list of JSX)
        and is read only as a child (<code>{'{content}'}</code>, also in several places or as an arm of a child condition) is read where it is read: brust lowers the markup once per
        read. A const that holds JSX and is also passed as a prop, tested, or put in an array keeps the component a React island (<code>jsx-const-child</code>), as does a read
        inside a list whose item hides a name the JSX reads.
      </p>

      <h2 id="body-and-hooks">Component body and custom hooks</h2>
      {/* source: crates/brust-compiler/src/analyze/hooks.rs (read_body_pattern, follow_reexports, Slot::Defaulted);
          crates/brust-compiler/tests/hook_body_shapes.rs (each accepted form and each refusal); tests/browser/cases/hook-exported-helper.test.ts. */}
      <p>
        The component body may destructure a value with a flat pattern: <code>{'const { kind, m: msg } = ask'}</code> or <code>{'const [first, , third] = pair'}</code>. Over a
        path of props, state, a store view or another body const, each name reads its member of that path. Over anything else, such as a call, the value is computed once and each
        name reads its member of the result. A default, a nested pattern, a rest element or a computed key in the pattern keeps the component a React island, and the build names it{' '}
        <code>body-shape</code> with the reason. So does a destructured name read where a nested list or a function declares a name its value reads.
      </p>
      <p>
        A custom hook may be imported through a module that only re-exports it: <code>{"export { useX } from './x'"}</code>, <code>{"import { useX } from './x'; export { useX }"}</code>{' '}
        (renamed too) or <code>{"export * from './x'"}</code>, up to four modules deep. Its module&apos;s other exports are then imported from the module that declares the hook. A
        hook parameter may have a default, such as <code>{"function useFocus(selector = 'input', count?)"}</code>, when the default reads no other parameter and calls nothing: a
        call that leaves the argument out, or passes <code>undefined</code>, gets the default, as in React. A default that reads a parameter or calls a function keeps the{' '}
        <code>hook-shape</code> finding, which names the parameter.
      </p>

      {groups.map((g) => (
        <section style={{ display: 'contents' }} key={g.id}>
          <h2 id={g.id}>{g.title}</h2>
          <TableWrap>
            <table data-testid={`table-${g.id}`}>
              <thead>
                <tr>
                  <th>Entry</th>
                  <th>Tier</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {g.entries.map((e) => (
                  <tr key={e.name}>
                    <td>
                      <a href={e.url}>
                        <code>{e.name}</code>
                      </a>
                    </td>
                    <td>{TIER[e.status]}</td>
                    <td>
                      {plainNote(e)}
                      {e.diagnostics.length > 0 ? (
                        <>
                          {plainNote(e) ? ' ' : ''}
                          {e.diagnostics.map((d) => (
                            <code key={d}>{d.replace(/^\w+:/, '')} </code>
                          ))}
                        </>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableWrap>
        </section>
      ))}
    </section>
  )
}
