export type KanbanColumnId = "queue" | "discovery" | "working" | "complete";

export type CardFactoryMetrics = {
  agents: string;
  prs: string;
  tokens: string;
};

export type CardEconomics = {
  expectedValue: string;
  costSavings: string;
};

export type MigrationCard = {
  id: string;
  slug?: string;
  title: string;
  /** Estate tech + business domain subtitle */
  stack: string;
  priority: "P0" | "P1" | "P2";
  sample: boolean;
  realSample?: boolean;
  humanAction?: string;
  agentNote?: string;
  /** Feature-level drill-down hint (portfolio card only) */
  programNote?: string;
  column: KanbanColumnId;
  /** Shown in Discovery / Working / Complete only */
  factory?: {
    metrics: CardFactoryMetrics;
    economics: CardEconomics;
  };
};

export type StagedColumnId = Exclude<KanbanColumnId, "queue">;

export const STAGE_COLUMN_METRICS: Record<
  StagedColumnId,
  { agents: string; prs: string; tokens: string; programs: string }
> = {
  discovery: { agents: "6", prs: "0", tokens: "420K", programs: "2" },
  working: { agents: "5", prs: "1", tokens: "380K", programs: "1" },
  complete: { agents: "3", prs: "1", tokens: "190K", programs: "1" },
};

const FACTORY_ENRICHMENT: Record<
  string,
  { metrics: CardFactoryMetrics; economics: CardEconomics }
> = {
  "app-core-deposits": {
    metrics: { agents: "5", prs: "1", tokens: "380K" },
    economics: {
      expectedValue: "~$4.2M NPV · deposit posting reliability",
      costSavings: "~$890K/yr · MIPS + 2.5 FTE ops (INTACC01 path)",
    },
  },
  "app-loan-servicing": {
    metrics: { agents: "3", prs: "0", tokens: "240K" },
    economics: {
      expectedValue: "~$2.8M NPV · amortization accuracy uplift",
      costSavings: "~$520K/yr · batch re-run reduction",
    },
  },
  "app-check-image": {
    metrics: { agents: "3", prs: "0", tokens: "180K" },
    economics: {
      expectedValue: "~$1.1M NPV · archive & exchange SLA",
      costSavings: "~$310K/yr · tape-retention footprint",
    },
  },
  "app-gl-reg": {
    metrics: { agents: "3", prs: "1", tokens: "190K" },
    economics: {
      expectedValue: "~$3.5M NPV · regulatory close acceleration",
      costSavings: "~$640K/yr · mainframe window shrink",
    },
  },
  "app-wire-ach": {
    metrics: { agents: "2", prs: "0", tokens: "95K" },
    economics: {
      expectedValue: "~$5.1M NPV · treasury settlement risk",
      costSavings: "~$720K/yr · CICS region consolidation",
    },
  },
  "app-branch-pricing": {
    metrics: { agents: "2", prs: "0", tokens: "60K" },
    economics: {
      expectedValue: "~$0.9M NPV · branch rate consistency",
      costSavings: "~$180K/yr · VB6 desktop support",
    },
  },
};

export function applyFactoryFields(card: MigrationCard): MigrationCard {
  if (card.column === "queue") {
    return { ...card, factory: undefined };
  }
  const pack = FACTORY_ENRICHMENT[card.id];
  if (!pack) return card;
  return { ...card, factory: pack };
}

export const KANBAN_COLUMNS: {
  id: KanbanColumnId;
  title: string;
  howItWorks: string;
}[] = [
  {
    id: "queue",
    title: "Queue",
    howItWorks:
      "Enterprise applications prioritized for factory intake; capacity and risk drive which system moves next.",
  },
  {
    id: "discovery",
    title: "Discovery",
    howItWorks:
      "Cross-program estate mapping per application boundary — copybooks, batch windows, CICS regions, and cutover scope.",
  },
  {
    id: "working",
    title: "Working",
    howItWorks:
      "Active modernization per application: specs, characterization, transforms, and PRs on the agent lane; humans approve at gates.",
  },
  {
    id: "complete",
    title: "Complete",
    howItWorks:
      "Applications exited factory validation (sample outcomes in this demo); patterns feed the learning loop for the portfolio.",
  },
];

const PRIORITY_RANK: Record<MigrationCard["priority"], number> = {
  P0: 0,
  P1: 1,
  P2: 2,
};

const COLUMN_RANK: Record<KanbanColumnId, number> = {
  working: 0,
  queue: 1,
  discovery: 2,
  complete: 3,
};

/** Application portfolio — one card per enterprise system (fictional Meridian names). */
const RAW_MIGRATION_CARDS: MigrationCard[] = [
  {
    id: "app-core-deposits",
    slug: "intacc01",
    title: "Meridian Core Deposits",
    stack: "COBOL batch / z/OS · consumer deposits & savings",
    priority: "P0",
    sample: false,
    realSample: true,
    programNote: "Includes INTACC01 (deposit interest & posting) · COBOL demo PR #1 open",
    humanAction: "Needs @McKlayne approval",
    agentNote: "Factory lane active on INTACC01",
    column: "working",
  },
  {
    id: "app-wire-ach",
    title: "Funds Transfer, Wire & ACH",
    stack: "COBOL-CICS · payments & treasury ops",
    priority: "P1",
    sample: true,
    column: "queue",
  },
  {
    id: "app-branch-pricing",
    title: "Branch Pricing & Rate Tools",
    stack: "VB6 desktop · branch network · COBOL rate feeds",
    priority: "P2",
    sample: true,
    column: "queue",
  },
  {
    id: "app-loan-servicing",
    title: "Loan Servicing & Amortization",
    stack: "COBOL batch · consumer & mortgage lending",
    priority: "P1",
    sample: true,
    agentNote: "Application boundary draft · copybook inventory",
    column: "discovery",
  },
  {
    id: "app-check-image",
    title: "Check Capture & Image Exchange",
    stack: "COBOL · item processing & archive",
    priority: "P2",
    sample: true,
    agentNote: "Dependency graph in progress",
    column: "discovery",
  },
  {
    id: "app-gl-reg",
    title: "General Ledger & Regulatory Reporting",
    stack: "COBOL batch · finance & FFIEC filings",
    priority: "P2",
    sample: true,
    column: "complete",
  },
];

export const INITIAL_MIGRATION_CARDS: MigrationCard[] =
  RAW_MIGRATION_CARDS.map(applyFactoryFields);

export function upNextCards(cards: MigrationCard[], limit = 3): MigrationCard[] {
  return [...cards]
    .filter((c) => c.column !== "complete")
    .sort((a, b) => {
      const humanA = a.humanAction ? 0 : 1;
      const humanB = b.humanAction ? 0 : 1;
      if (humanA !== humanB) return humanA - humanB;
      if (PRIORITY_RANK[a.priority] !== PRIORITY_RANK[b.priority]) {
        return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
      }
      return COLUMN_RANK[a.column] - COLUMN_RANK[b.column];
    })
    .slice(0, limit);
}

export function nextInColumn(cards: MigrationCard[], column: KanbanColumnId): MigrationCard | undefined {
  const inCol = cards.filter((c) => c.column === column);
  if (column === "queue") {
    return [...inCol].sort((a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority])[0];
  }
  if (column === "working") {
    return inCol.find((c) => c.humanAction) ?? inCol[0];
  }
  return inCol[0];
}

const STORAGE_KEY = "grok-build-kanban-portfolio-v3";

export function loadCardsFromSession(): MigrationCard[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as MigrationCard[];
    if (!Array.isArray(parsed)) return null;
    return parsed.map(applyFactoryFields);
  } catch {
    return null;
  }
}

export function saveCardsToSession(cards: MigrationCard[]) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  } catch {
    /* ignore */
  }
}