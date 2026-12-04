const COBOL_REPO = "https://github.com/McKlayne/meridian-cobol-demo";
const PR_URL = "https://github.com/McKlayne/meridian-cobol-demo/pull/1";

export function WorkItemDetail() {
  return (
    <section className="border border-line rounded-lg bg-panel overflow-hidden">
      <div className="px-4 py-2 border-b border-line flex flex-wrap items-center gap-2">
        <span className="text-[10px] tracking-[0.2em] text-muted uppercase">Work item in flight</span>
        <span className="badge badge-real ml-auto">Sample — real repo link</span>
      </div>
      <div className="p-4 space-y-4 text-xs">
        <ItemHeader
          title="INTACC01 — nightly savings interest"
          subtitle="Meridian Financial Group · COBOL batch · fictional estate"
        />

        <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-muted">
          <div>
            <dt className="text-[10px] uppercase tracking-wide">Program</dt>
            <dd className="text-text font-semibold">cobol/src/INTACC01.cbl</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-wide">Copybooks</dt>
            <dd className="text-text">ACCTMAST.cpy, INTTRAN.cpy</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-wide">Test harness</dt>
            <dd className="text-text">GnuCOBOL 3.x · make test · gold files</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-wide">Stage</dt>
            <dd>
              <span className="chip state-awaiting">Awaiting human approval</span>
            </dd>
          </div>
        </dl>

        <div className="rounded-md border border-warn/60 bg-panel-2 p-3">
          <div className="font-semibold text-warn mb-1">Seeded defect (DEFECT.md)</div>
          <p className="text-muted leading-relaxed">
            Leap day run-date <code className="text-text">20240229</code> uses{" "}
            <code className="text-text">DAYS-IN-YEAR 365</code> instead of 366. Characterization
            tests lock current (incorrect) postings on{" "}
            <code className="text-text">main</code>; fix branch targets expected amounts 4.99, 136.61,
            0.25 for savings accounts.
          </p>
        </div>

        <div className="space-y-2">
          <div className="font-semibold text-text">Agent activity (sample timeline)</div>
          <ul className="space-y-2 border-l border-line pl-3">
            <Event ts="06:12" who="agent" text="Mapped INTACC01 dependencies and fixture accounts.dat (4 accounts, 3 savings)." />
            <Event ts="06:18" who="agent" text="Added GnuCOBOL characterization tests for leap and non-leap RUN-DATE." />
            <Event ts="06:24" who="agent" text="Opened PR #1: leap-year SET-DAYS-IN-YEAR fix — agents do not merge." />
            <Event ts="06:31" who="human" text="CODEOWNERS: @McKlayne review required on all paths." />
          </ul>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={COBOL_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            meridian-cobol-demo
          </a>
          <a href={PR_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Open PR #1 (do not merge)
          </a>
        </div>
        <p className="text-[10px] text-muted">
          Demo policy: agents open pull requests; named human must approve before merge.
        </p>
      </div>
    </section>
  );
}

function ItemHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <h2 className="text-sm font-bold text-text">{title}</h2>
      <p className="text-muted mt-0.5">{subtitle}</p>
    </div>
  );
}

function Event({ ts, who, text }: { ts: string; who: "agent" | "human"; text: string }) {
  return (
    <li className="flex gap-2">
      <span className="text-muted shrink-0 w-10">{ts}</span>
      <span className={who === "agent" ? "owner owner-grok shrink-0" : "owner owner-human shrink-0"}>
        {who === "agent" ? "Agent" : "Human"}
      </span>
      <span className="text-text">{text}</span>
    </li>
  );
}