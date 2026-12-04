export type PipelineStageId =
  | "discover"
  | "spec"
  | "characterize"
  | "transform"
  | "pull-request"
  | "human-approve"
  | "merge";

export type PipelineStage = {
  id: PipelineStageId;
  name: string;
  short: string;
  agents: string;
  humans: string;
};

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "discover",
    name: "Discover",
    short: "Map legacy app",
    agents:
      "Inventory COBOL programs, copybooks, JCL, and downstream batch dependencies. Flag VB6 and shell glue in the estate map.",
    humans:
      "Confirm scope boundaries, production cutover windows, and which systems stay read-only during migration.",
  },
  {
    id: "spec",
    name: "Spec",
    short: "Behavior contract",
    agents:
      "Draft machine-readable specs from listings, DEFECT.md, and prior run logs. Link characterization fixtures to expected postings.",
    humans:
      "Approve spec accuracy for regulated interest calculation and sign off on acceptable behavioral drift.",
  },
  {
    id: "characterize",
    name: "Characterization",
    short: "Lock behavior",
    agents:
      "Generate GnuCOBOL harness, gold files, and `make test` targets. Run leap-year and non-leap control dates against fixtures.",
    humans:
      "Decide whether to lock known bugs as baseline or require fix-before-migrate for teaching demos.",
  },
  {
    id: "transform",
    name: "Transform",
    short: "Safe change",
    agents:
      "Implement SET-DAYS-IN-YEAR leap logic, refresh expected outputs, add CHARACTERIZATION.md, wire GitHub Actions CI.",
    humans:
      "Review blast radius on nightly INTACC01 job and parallel VB6 RateHelper parity (out of scope until requested).",
  },
  {
    id: "pull-request",
    name: "Pull request",
    short: "Agents ship diffs",
    agents:
      "Open branch PR with tests green locally; never merge. Attach defect narrative and sample listing diffs.",
    humans:
      "Assign reviewers from CODEOWNERS; agents do not self-approve.",
  },
  {
    id: "human-approve",
    name: "Human approves",
    short: "CODEOWNERS gate",
    agents:
      "Respond to review comments, push fixups, re-run characterization suite on each revision.",
    humans:
      "@McKlayne (and named owners) must approve before merge per branch protection.",
  },
  {
    id: "merge",
    name: "Merge",
    short: "Production path",
    agents:
      "Prepare merge checklist and post-merge validation scripts; pause if approval missing.",
    humans:
      "Click merge after approval. Demo policy: humans only — agents stop at open PR.",
  },
];

export type QueueItem = {
  id: string;
  name: string;
  stack: string;
  status: string;
  priority: "P0" | "P1" | "P2";
  engineers: number;
  stage: string;
};

export const SAMPLE_QUEUE: QueueItem[] = [
  {
    id: "QB-1042",
    name: "VB6 RateHelper.DaysInYear",
    stack: "VB6 / branch pricing",
    status: "Backlog",
    priority: "P2",
    engineers: 12,
    stage: "Discover",
  },
  {
    id: "QB-0891",
    name: "NIGHTLY-POST batch suite",
    stack: "COBOL / z/OS JCL",
    status: "Sample — queued",
    priority: "P1",
    engineers: 34,
    stage: "Spec",
  },
  {
    id: "QB-0773",
    name: "ACCTMAST duplicate-key scrub",
    stack: "COBOL / VSAM",
    status: "Sample — queued",
    priority: "P2",
    engineers: 8,
    stage: "Discover",
  },
  {
    id: "QB-0610",
    name: "Wire transfer fee calculator",
    stack: "COBOL + CICS",
    status: "Sample — parked",
    priority: "P2",
    engineers: 21,
    stage: "Characterization",
  },
];

export const INTACC01_ACTIVE_STAGE: PipelineStageId = "human-approve";

export const LEARNING_ITEMS = [
  {
    title: "Reused COBOL spec templates",
    detail: "INTACC01 daily-interest formula now seeds three backlog jobs without re-reading full listings.",
    delta: "+18% faster spec draft (sample)",
  },
  {
    title: "Characterization harness patterns",
    detail: "GnuCOBOL + Makefile + gold-file diff copied from INTACC01 to NIGHTLY-POST queue item.",
    delta: "2 jobs share `run-job.sh` (sample)",
  },
  {
    title: "Defect library",
    detail: "Leap-year 365 vs 366 catalogued in DEFECT.md; agents propose fix PRs with locked expected amounts.",
    delta: "1 teaching defect in flight (sample)",
  },
  {
    title: "CODEOWNERS routing",
    detail: "Human approval lane learned from first PR; @McKlayne auto-requested on COBOL paths.",
    delta: "100% agent PRs await human (sample)",
  },
];

export const PROJECT_STATS = {
  agentsActive: 14,
  humansOnline: 3,
  migrationsInFlight: 1,
  estateSize: "5,000+ engineers (fictional)",
};