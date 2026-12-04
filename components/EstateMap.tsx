import { ESTATE_SAAS_RETAIN } from "@/lib/kanban";

export function EstateMap() {
  return (
    <section className="rounded-lg border border-line/80 bg-panel-2/60 p-3 md:p-4">
      <div className="flex flex-wrap items-baseline gap-2 mb-2">
        <h2 className="text-sm font-bold">Estate map — out of factory scope</h2>
        <span className="badge badge-mock text-[10px]">SaaS &amp; retain · sample</span>
      </div>
      <p className="text-[11px] text-muted max-w-3xl mb-3 leading-relaxed">
        Meridian keeps modern SaaS and packaged ERP outside the COBOL migration factory. The Kanban
        below tracks only legacy application systems targeted for agent-led modernization.
      </p>
      <div className="grid sm:grid-cols-3 gap-2">
        {ESTATE_SAAS_RETAIN.map((item) => (
          <div
            key={item.id}
            className="rounded-md border border-dashed border-line bg-panel px-3 py-2.5"
          >
            <div className="text-xs font-bold text-text">{item.name}</div>
            <p className="text-[10px] text-muted mt-0.5">{item.role}</p>
            <p className="text-[9px] text-warn mt-1.5 font-semibold uppercase tracking-wide leading-snug">
              {item.scopeNote}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}