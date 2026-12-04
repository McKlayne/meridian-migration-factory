import { SAMPLE_QUEUE } from "@/lib/data";

export function QueuePanel() {
  return (
    <section className="border border-line rounded-lg bg-panel overflow-hidden h-full flex flex-col min-h-[240px]">
      <div className="px-4 py-2 border-b border-line flex items-center gap-2">
        <span className="text-[10px] tracking-[0.2em] text-muted uppercase">Migration queue</span>
        <span className="badge badge-mock ml-auto">Synthetic backlog</span>
      </div>
      <div className="overflow-auto flex-1 p-2">
        {SAMPLE_QUEUE.map((item) => (
          <div
            key={item.id}
            className="rounded-lg border border-line bg-panel-2 p-3 mb-2 last:mb-0 hover:border-accent-link/40 transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <QueueTitle name={item.name} id={item.id} />
              <span className="chip text-[10px] shrink-0">{item.priority}</span>
            </div>
            <div className="text-[11px] text-muted mt-1">{item.stack}</div>
            <div className="flex flex-wrap gap-3 mt-2 text-[10px] text-muted">
              <span>
                Stage: <b className="text-text font-semibold">{item.stage}</b>
              </span>
              <span>
                Squad: <b className="text-text font-semibold">{item.engineers}</b> (sample)
              </span>
              <span className="text-warn">{item.status}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function QueueTitle({ name, id }: { name: string; id: string }) {
  return (
    <div>
      <div className="font-semibold text-text text-xs">{name}</div>
      <div className="text-[10px] text-muted">{id}</div>
    </div>
  );
}