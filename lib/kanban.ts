export type KanbanColumnId = "queue" | "discovery" | "working" | "complete";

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
};

export type EstateSaaSItem = {
  id: string;
  name: string;
  role: string;
  scopeNote: string;
};

export const ESTATE_SAAS_RETAIN: EstateSaaSItem[] = [
  {
    id: "saas-salesforce",
    name: "Salesforce",
    role: "CRM · retail & commercial pipeline",
    scopeNote: "SaaS — not targeted for COBOL-style migration",
  },
  {
    id: "saas-sap",
    name: "SAP",
    role: "ERP · finance & controlling modules",
    scopeNote: "Retain / integrate only · out of factory scope",
  },
  {
    id: "saas-slack",
    name: "Slack",
    role: "Collaboration · ops & engineering",
    scopeNote: "SaaS — out of factory scope",
  },
];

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
export const INITIAL_MIGRATION_CARDS: MigrationCard[] = [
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

const STORAGE_KEY = "grok-build-kanban-portfolio-v2";

export function loadCardsFromSession(): MigrationCard[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as MigrationCard[];
    if (!Array.isArray(parsed)) return null;
    return parsed;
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