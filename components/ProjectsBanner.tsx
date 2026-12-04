import { PROJECT_STATS } from "@/lib/data";

export function ProjectsBanner() {
  return (
    <section className="rounded-lg border border-accent/40 bg-panel-2 p-4">
      <h2 className="text-sm font-bold tracking-wide text-text">
        Grok Build Projects — multiplayer migration
      </h2>
      <p className="text-xs text-muted mt-2 leading-relaxed max-w-3xl">
        Many agents and a small set of engineers collaborate on one Project: shared queue, shared
        specs, and human gates at merge. Meridian Financial Group is fictional; all counts below are
        sample/demo data.
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
        <Stat label="Agents active" value={String(PROJECT_STATS.agentsActive)} tag="sample" />
        <Stat label="Humans online" value={String(PROJECT_STATS.humansOnline)} tag="sample" />
        <Stat label="In flight" value={String(PROJECT_STATS.migrationsInFlight)} tag="sample" />
        <Stat label="Estate" value="5k+" tag="fictional" />
      </div>
    </section>
  );
}

function Stat({ label, value, tag }: { label: string; value: string; tag: string }) {
  return (
    <div className="rounded-md border border-line bg-panel px-3 py-2">
      <div className="text-[10px] text-muted uppercase tracking-wide">{label}</div>
      <div className="text-lg font-bold text-text mt-0.5">{value}</div>
      <div className="text-[9px] text-warn mt-0.5">{tag}</div>
    </div>
  );
}