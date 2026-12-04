"use client";

import { INTACC01_ACTIVE_STAGE, PIPELINE_STAGES, type PipelineStageId } from "@/lib/data";
import { useState } from "react";

function stageIndex(id: PipelineStageId): number {
  return PIPELINE_STAGES.findIndex((s) => s.id === id);
}

export function PipelineRail() {
  const [selected, setSelected] = useState<PipelineStageId>(INTACC01_ACTIVE_STAGE);
  const activeIdx = stageIndex(INTACC01_ACTIVE_STAGE);
  const detail = PIPELINE_STAGES.find((s) => s.id === selected)!;

  return (
    <section className="border border-line rounded-lg bg-panel overflow-hidden">
      <div className="px-4 py-2 border-b border-line text-[10px] tracking-[0.2em] text-muted uppercase">
        Factory pipeline
      </div>
      <div className="p-3 md:p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2">
          {PIPELINE_STAGES.map((stage, i) => {
            const isActive = stage.id === INTACC01_ACTIVE_STAGE;
            const isDone = i < activeIdx;
            const isSelected = stage.id === selected;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelected(stage.id)}
                className={[
                  "text-left rounded-md border px-2.5 py-2 transition-colors",
                  isSelected ? "border-accent-link ring-1 ring-accent-link/40" : "border-line",
                  isDone ? "bg-ok/10 border-ok/40" : "bg-panel-2",
                  isActive ? "border-warn shadow-[0_0_12px_rgba(224,168,58,0.15)]" : "",
                ].join(" ")}
              >
                <div
                  className={[
                    "text-[10px] font-bold tracking-wide uppercase",
                    isActive ? "text-warn" : isDone ? "text-ok" : "text-muted",
                  ].join(" ")}
                >
                  {stage.name}
                  {isActive && " ●"}
                  {isDone && " ✓"}
                </div>
                <div className="text-[10px] text-muted mt-1 leading-snug">{stage.short}</div>
              </button>
            );
          })}
        </div>
        <div className="mt-4 grid md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-md border border-line bg-panel-2 p-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="owner owner-grok">Agents</span>
              <span className="text-muted">automated lane</span>
            </div>
            <p className="text-text leading-relaxed">{detail.agents}</p>
          </div>
          <div className="rounded-md border border-warn/50 bg-panel-2 p-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="owner owner-human">Humans</span>
              <span className="text-muted">decision lane</span>
            </div>
            <p className="text-text leading-relaxed">{detail.humans}</p>
          </div>
        </div>
      </div>
    </section>
  );
}