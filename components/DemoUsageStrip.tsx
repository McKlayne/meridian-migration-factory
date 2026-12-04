const DEMO_USAGE = [
  { label: "Agents", sub: "runs / sessions", value: "14" },
  { label: "Projects", sub: "active in factory", value: "3" },
  { label: "PRs opened", sub: "agent-authored", value: "2" },
  { label: "Tokens", sub: "est. processed", value: "1.2M" },
] as const;

export function DemoUsageStrip() {
  return (
    <section
      className="rounded-lg border border-line bg-panel px-3 py-3 md:px-5 md:py-4"
      aria-label="Factory usage thus far"
    >
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-[10px] font-bold uppercase tracking-wide text-muted">
          Usage thus far
        </span>
        <span className="badge badge-mock text-[9px]">demo metrics · sample only</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {DEMO_USAGE.map((item) => (
          <div key={item.label} className="rounded-md border border-line bg-panel-2 px-3 py-3 md:py-4">
            <div className="text-[10px] text-muted uppercase tracking-wide">{item.label}</div>
            <div className="text-3xl md:text-4xl font-bold text-text tabular-nums leading-none mt-1 tracking-tight">
              {item.value}
            </div>
            <div className="text-[9px] text-warn mt-1.5">{item.sub} · sample</div>
          </div>
        ))}
      </div>
    </section>
  );
}