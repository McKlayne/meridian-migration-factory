import { LEARNING_ITEMS } from "@/lib/data";

export function LearningLoop() {
  return (
    <section className="border border-line rounded-lg bg-panel overflow-hidden">
      <div className="px-4 py-2 border-b border-line flex items-center gap-2">
        <span className="text-[10px] tracking-[0.2em] text-muted uppercase">Learning loop</span>
        <span className="badge badge-mock ml-auto">Sample metrics</span>
      </div>
      <div className="p-3 space-y-2">
        <p className="text-[11px] text-muted px-1">
          Each migration feeds the next: specs, tests, and approval patterns compound across the
          fictional Meridian estate.
        </p>
        {LEARNING_ITEMS.map((item) => (
          <div key={item.title} className="rounded-md border border-line bg-panel-2 p-3 text-xs">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-semibold text-text">{item.title}</span>
              <span className="text-ok text-[10px] font-bold">{item.delta}</span>
            </div>
            <p className="text-muted mt-1 leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}