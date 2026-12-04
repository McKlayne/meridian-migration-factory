export type KanbanColumnId = "queue" | "discovery" | "working" | "complete";

export type MigrationCard = {
  id: string;
  slug?: string;
  title: string;
  stack: string;
  priority: "P0" | "P1" | "P2";
  sample: boolean;
  realSample?: boolean;
  humanAction?: string;
  agentNote?: string;
  column: KanbanColumnId;
};

export const KANBAN_COLUMNS: {
  id: KanbanColumnId;
  title: string;
  howItWorks: string;
}[] = [
  {
    id: "queue",
    title: "Queue",
    howItWorks:
      "Backlog migrations waiting for factory capacity; humans prioritize, agents pull when a slot opens.",
  },
  {
    id: "discovery",
    title: "Discovery",
    howItWorks:
      "Agents map programs, copybooks, and dependencies; humans confirm scope and cutover boundaries.",
  },
  {
    id: "working",
    title: "Working",
    howItWorks:
      "Spec, characterization, transform, and open PRs run on the agent lane; humans approve at CODEOWNERS gates.",
  },
  {
    id: "complete",
    title: "Complete",
    howItWorks:
      "Merged and validated migrations (sample rows only in this demo); patterns feed the learning loop.",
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

export const INITIAL_MIGRATION_CARDS: MigrationCard[] = [
  {
    id: "mig-intacc01",
    slug: "intacc01",
    title: "INTACC01 — nightly savings interest",
    stack: "COBOL batch · GnuCOBOL tests · PR #1 open",
    priority: "P0",
    sample: false,
    realSample: true,
    humanAction: "Needs @McKlayne approval",
    agentNote: "Characterization green · awaiting merge",
    column: "working",
  },
  {
    id: "mig-vb6-rate",
    title: "VB6 RateHelper.DaysInYear",
    stack: "VB6 / branch pricing",
    priority: "P2",
    sample: true,
    column: "queue",
  },
  {
    id: "mig-nightly-post",
    title: "NIGHTLY-POST batch suite",
    stack: "COBOL / z/OS JCL",
    priority: "P1",
    sample: true,
    column: "queue",
  },
  {
    id: "mig-acctmast",
    title: "ACCTMAST duplicate-key scrub",
    stack: "COBOL / VSAM",
    priority: "P2",
    sample: true,
    column: "queue",
  },
  {
    id: "mig-wire-fee",
    title: "Wire transfer fee calculator",
    stack: "COBOL + CICS",
    priority: "P2",
    sample: true,
    column: "queue",
  },
  {
    id: "mig-stmt-gen",
    title: "STMTGEN monthly PDF batch",
    stack: "COBOL / downstream reporting",
    priority: "P2",
    sample: true,
    agentNote: "Estate map in progress",
    column: "discovery",
  },
  {
    id: "mig-teller-gl",
    title: "TELLER-GL reconciliation",
    stack: "COBOL + flat-file bridge",
    priority: "P1",
    sample: true,
    agentNote: "Copybook inventory draft",
    column: "discovery",
  },
  {
    id: "mig-check-sort",
    title: "CHECKSORT archive migration",
    stack: "COBOL nightly sort",
    priority: "P2",
    sample: true,
    column: "complete",
  },
  {
    id: "mig-passbook",
    title: "PASSBOOK interest display fix",
    stack: "COBOL / customer channel",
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

const STORAGE_KEY = "grok-build-kanban-demo-v1";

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