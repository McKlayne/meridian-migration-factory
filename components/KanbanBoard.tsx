"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  INITIAL_MIGRATION_CARDS,
  KANBAN_COLUMNS,
  type KanbanColumnId,
  type MigrationCard,
  loadCardsFromSession,
  nextInColumn,
  saveCardsToSession,
  STAGE_COLUMN_METRICS,
  applyFactoryFields,
  upNextCards,
  type StagedColumnId,
} from "@/lib/kanban";

const COLUMN_HINT: Record<KanbanColumnId, string> = {
  queue: "Next application",
  discovery: "Next in discovery",
  working: "Human gate",
  complete: "Latest done",
};

export function KanbanBoard() {
  const [cards, setCards] = useState<MigrationCard[]>(INITIAL_MIGRATION_CARDS);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<KanbanColumnId | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const saved = loadCardsFromSession();
    if (saved?.length) setCards(saved);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, []);

  const cardsByColumn = useMemo(() => {
    const map: Record<KanbanColumnId, MigrationCard[]> = {
      queue: [],
      discovery: [],
      working: [],
      complete: [],
    };
    for (const c of cards) {
      map[c.column].push(c);
    }
    const pr: Record<MigrationCard["priority"], number> = { P0: 0, P1: 1, P2: 2 };
    map.queue.sort((a, b) => pr[a.priority] - pr[b.priority]);
    return map;
  }, [cards]);

  const upNext = useMemo(() => upNextCards(cards), [cards]);

  const moveCard = (cardId: string, column: KanbanColumnId) => {
    setCards((prev) => {
      const existing = prev.find((c) => c.id === cardId);
      if (!existing || existing.column === column) return prev;
      const next = prev.map((c) =>
        c.id === cardId ? applyFactoryFields({ ...c, column }) : c,
      );
      saveCardsToSession(next);
      return next;
    });
    showToast("Sample move — demo only");
  };

  const onDragStart = (e: React.DragEvent, cardId: string) => {
    e.dataTransfer.setData("text/plain", cardId);
    e.dataTransfer.effectAllowed = "move";
    setDraggingId(cardId);
  };

  const onDragEnd = () => {
    setDraggingId(null);
    setDropTarget(null);
  };

  const onColumnDragOver = (e: React.DragEvent, column: KanbanColumnId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDropTarget(column);
  };

  const onColumnDrop = (e: React.DragEvent, column: KanbanColumnId) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData("text/plain");
    if (cardId) moveCard(cardId, column);
    onDragEnd();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 min-w-0">
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-3 items-start">
            {KANBAN_COLUMNS.map((col) => {
              const columnCards = cardsByColumn[col.id];
              const nextUp = nextInColumn(cards, col.id);
              const isTarget = dropTarget === col.id;

              return (
                <section
                  key={col.id}
                  className={[
                    "rounded-lg border bg-panel flex flex-col min-h-[280px] transition-colors",
                    isTarget ? "border-accent-link ring-1 ring-accent-link/40" : "border-line",
                  ].join(" ")}
                  onDragOver={(e) => onColumnDragOver(e, col.id)}
                  onDragLeave={() => setDropTarget((t) => (t === col.id ? null : t))}
                  onDrop={(e) => onColumnDrop(e, col.id)}
                >
                  <div className="px-3 py-2 border-b border-line flex items-baseline justify-between gap-2">
                    <h2 className="text-sm font-bold">{col.title}</h2>
                    <span className="text-[10px] text-muted tabular-nums">
                      {columnCards.length} · <span className="text-warn">sample</span>
                    </span>
                  </div>
                  {col.id !== "queue" ? (
                    <ColumnStageMetrics column={col.id as StagedColumnId} />
                  ) : null}
                  {nextUp && col.id !== "complete" ? (
                    <div className="px-3 py-1.5 border-b border-line/60 bg-panel-2/80 text-[10px]">
                      <span className="text-muted uppercase tracking-wide">{COLUMN_HINT[col.id]}: </span>
                      <span className="font-semibold text-text">{nextUp.title}</span>
                      {nextUp.humanAction && (
                        <span className="ml-1 text-warn font-semibold">· {nextUp.humanAction}</span>
                      )}
                    </div>
                  ) : null}
                  <ul className="p-2 space-y-2 flex-1">
                    {columnCards.map((card) => (
                      <KanbanCardView
                        key={card.id}
                        card={card}
                        dragging={draggingId === card.id}
                        onDragStart={onDragStart}
                        onDragEnd={onDragEnd}
                      />
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>

        <aside className="w-full lg:w-[220px] shrink-0 rounded-lg border border-line bg-panel p-3 space-y-3">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wide text-muted">Up next</h3>
            <p className="text-[10px] text-muted mt-0.5">Applications · human gates first</p>
          </div>
          <ul className="space-y-2">
            {upNext.map((card) => (
              <li key={card.id} className="text-xs border border-line rounded-md p-2 bg-panel-2">
                <ColumnBadge column={card.column} />
                <div className="font-semibold mt-1 leading-snug">{card.title}</div>
                {card.humanAction ? (
                  <span className="owner owner-human text-[9px] mt-1.5 inline-block">
                    {card.humanAction}
                  </span>
                ) : card.agentNote ? (
                  <div className="text-[10px] text-muted mt-1">{card.agentNote}</div>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="text-[10px] text-muted border-t border-line pt-2">
            Drag application cards between columns to simulate portfolio flow. Positions persist for this
            browser session only.
          </p>
        </aside>
      </div>

      <div className="rounded-lg border border-line bg-panel p-3 md:p-4">
        <h3 className="text-xs font-bold uppercase tracking-wide text-muted mb-3">How it works</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-muted">
          {KANBAN_COLUMNS.map((col) => (
            <HowItWorksItem key={col.id} title={col.title} body={col.howItWorks} />
          ))}
        </div>
      </div>

      {toast ? (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full border border-line bg-panel-2 text-xs font-semibold shadow-lg text-text"
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}

function ColumnStageMetrics({ column }: { column: StagedColumnId }) {
  const m = STAGE_COLUMN_METRICS[column];
  return (
    <div className="px-3 py-2 border-b border-line/60 bg-panel-2/50 text-[9px] text-muted">
      <div className="text-[8px] uppercase tracking-wide text-warn font-semibold mb-1">
        Stage metrics · sample
      </div>
      <div className="flex flex-wrap gap-x-2 gap-y-0.5 tabular-nums">
        <span>
          <b className="text-text">{m.agents}</b> agents
        </span>
        <span>·</span>
        <span>
          <b className="text-text">{m.prs}</b> PRs
        </span>
        <span>·</span>
        <span>
          <b className="text-text">{m.tokens}</b> tok
        </span>
        <span>·</span>
        <span>
          <b className="text-text">{m.programs}</b> apps
        </span>
      </div>
    </div>
  );
}

function ColumnBadge({ column }: { column: KanbanColumnId }) {
  const label = KANBAN_COLUMNS.find((c) => c.id === column)?.title ?? column;
  return (
    <span className="text-[9px] uppercase tracking-wide text-accent-link font-bold">{label}</span>
  );
}

function CardMetricsRow({ metrics }: { metrics: NonNullable<MigrationCard["factory"]>["metrics"] }) {
  return (
    <div className="mt-2 pt-2 border-t border-line/70 flex flex-wrap gap-x-2 gap-y-0.5 text-[9px] text-muted tabular-nums">
      <span className="text-[8px] uppercase text-warn font-semibold w-full">App metrics · sample</span>
      <span>
        <b className="text-text">{metrics.agents}</b> agt
      </span>
      <span>·</span>
      <span>
        <b className="text-text">{metrics.prs}</b> PR
      </span>
      <span>·</span>
      <span>
        <b className="text-text">{metrics.tokens}</b> tok
      </span>
    </div>
  );
}

function CardEconomics({
  economics,
}: {
  economics: NonNullable<MigrationCard["factory"]>["economics"];
}) {
  return (
    <div className="mt-2 space-y-1 text-[9px] leading-snug">
      <div className="text-[8px] uppercase text-warn font-semibold">Economics · illustrative · sample</div>
      <div>
        <span className="text-muted">Expected value: </span>
        <span className="text-text font-semibold">{economics.expectedValue}</span>
      </div>
      <div>
        <span className="text-muted">Hard savings: </span>
        <span className="text-text font-semibold">{economics.costSavings}</span>
      </div>
    </div>
  );
}

function HowItWorksItem({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <div className="font-bold text-text text-sm mb-1">{title}</div>
      <p className="leading-relaxed">{body}</p>
    </div>
  );
}

function KanbanCardView({
  card,
  dragging,
  onDragStart,
  onDragEnd,
}: {
  card: MigrationCard;
  dragging: boolean;
  onDragStart: (e: React.DragEvent, id: string) => void;
  onDragEnd: () => void;
}) {
  const human = Boolean(card.humanAction);
  const showFactory = card.column !== "queue" && card.factory;

  const inner = (
    <>
      <div className="flex items-start gap-2">
        <span
          className="cursor-grab active:cursor-grabbing text-muted hover:text-text select-none pt-0.5"
          title="Drag to another column"
          aria-hidden
        >
          ⋮⋮
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-mono text-muted">{card.priority}</span>
            {card.sample && !card.realSample ? (
              <span className="text-[9px] uppercase text-warn font-semibold">synthetic</span>
            ) : null}
            {card.realSample ? (
              <span className="text-[9px] uppercase text-accent-link font-semibold">live sample</span>
            ) : null}
          </div>
          <div className="text-xs font-semibold mt-0.5 leading-snug">{card.title}</div>
          <div className="text-[10px] text-muted mt-1">{card.stack}</div>
          {card.programNote ? (
            <div className="text-[10px] text-accent-link mt-1.5 leading-snug">{card.programNote}</div>
          ) : null}
          {human ? (
            <div className="mt-2 rounded border border-warn/40 bg-warn/10 px-2 py-1 text-[10px] font-semibold text-warn">
              {card.humanAction}
            </div>
          ) : card.agentNote ? (
            <div className="text-[10px] text-muted mt-1.5 italic">{card.agentNote}</div>
          ) : null}
          {showFactory ? (
            <>
              <CardMetricsRow metrics={card.factory!.metrics} />
              <CardEconomics economics={card.factory!.economics} />
            </>
          ) : null}
        </div>
      </div>
    </>
  );

  const className = [
    "block rounded-md border p-2.5 bg-bg transition-all",
    human ? "border-warn/50 shadow-[0_0_0_1px_rgba(224,168,58,0.15)]" : "border-line",
    dragging ? "opacity-50 scale-[0.98] ring-2 ring-accent-link border-accent-link" : "hover:border-accent-link/50",
  ].join(" ");

  return (
    <li
      draggable
      onDragStart={(e) => onDragStart(e, card.id)}
      onDragEnd={onDragEnd}
      className="list-none"
    >
      {card.slug ? (
        <Link href={`/migrations/${card.slug}`} className={className}>
          {inner}
        </Link>
      ) : (
        <div className={className}>{inner}</div>
      )}
    </li>
  );
}