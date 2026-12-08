// Content for the /systematize page. This is the method only: no customer
// names, quotes, or metrics belong anywhere in this file.

export type SystematizeIcon =
  | 'inbox'
  | 'cluster'
  | 'layers'
  | 'scale'
  | 'target'
  | 'clipboard'
  | 'flask'
  | 'docpen';

export interface SystematizeStep {
  id: string;
  icon: SystematizeIcon;
  title: string;
  goal: string;
  readsFrom: string;
  writesTo: string;
  checkpoint: string;
}

export const buildingBlocks = [
  {
    title: 'Skills',
    body: 'Reusable playbooks. A folder with a SKILL.md file: a short description plus step-by-step instructions, and optional scripts and templates. Claude reads only the description until a task matches, then loads the full instructions.',
  },
  {
    title: 'Connectors',
    body: 'How Claude reads from and writes to other tools (for example Notion, Google Drive, Slack) through remote MCP servers with OAuth.',
  },
  {
    title: 'CLAUDE.md',
    body: 'Always-on project memory: my segment definitions, funnel stages, and sizing formula, so every run uses the same vocabulary.',
  },
  {
    title: 'Plugins',
    body: 'A way to bundle skills and connectors so they install together.',
  },
];

export const systematizeSteps: SystematizeStep[] = [
  {
    id: 'collect',
    icon: 'inbox',
    title: 'Collect',
    goal: 'Pull raw signals into ONE schema: support tickets, sales/CS notes, user interviews, usability tests, churn reasons, product analytics.',
    readsFrom: 'Notion, Google Docs/Word files, CRM (e.g., HubSpot), support tickets, interview files.',
    writesTo: 'A single "signal log" document (one row per signal: source, date, segment, verbatim, funnel stage guess).',
    checkpoint: 'Spot-check 10 rows for schema errors before moving on.',
  },
  {
    id: 'cluster',
    icon: 'cluster',
    title: 'Cluster and root-cause',
    goal: 'Group similar complaints and behaviors into distinct themes, then push past the surface request to the underlying trigger, workflow blocker, or failure point.',
    readsFrom: 'The signal log.',
    writesTo: 'A themes doc: theme name, root-cause hypothesis, evidence count, supporting signal IDs.',
    checkpoint: 'I review every theme and rename or merge. AI proposes the pattern, I validate it.',
  },
  {
    id: 'segment',
    icon: 'layers',
    title: 'Segment and funnel map',
    goal: 'Tag who hits each problem and where they are in the journey. Watch for volume bias: a huge top-of-funnel drop-off is not always the most actionable problem if traffic quality is low.',
    readsFrom: 'Themes doc, plus product analytics if available.',
    writesTo: 'Segment and funnel tags on each theme.',
    checkpoint: 'Sanity-check that the tags reflect real traffic quality, not just volume.',
  },
  {
    id: 'size',
    icon: 'scale',
    title: 'Size impact',
    goal: 'Estimate how often the problem happens, how severely it blocks value, and the cost of inaction in conversion, churn, support load, or revenue. Include dollar figures where known. For AI or high-cost features, add model-error risk and unit economics next to user pain.',
    readsFrom: 'Analytics exports, finance inputs, support volume.',
    writesTo: 'A sizing table per theme: frequency, severity, cost of inaction, confidence level.',
    checkpoint: 'I challenge every assumption and mark low-confidence estimates clearly.',
  },
  {
    id: 'prioritize',
    icon: 'target',
    title: 'Prioritize',
    goal: 'Narrow to the few problems that unlock the biggest outcome relative to effort and risk, using RICE, MoSCoW, or opportunity scoring.',
    readsFrom: 'The sizing table.',
    writesTo: 'A ranked opportunity brief (Notion or Google Docs), and optionally tickets in a project tracker.',
    checkpoint: 'The final call is mine. The brief states what we are NOT doing and why.',
  },
];

// Part 2: Opportunity to PRD.
export const prdSteps: SystematizeStep[] = [
  {
    id: 'assess',
    icon: 'clipboard',
    title: 'Assess the opportunity',
    goal: 'Align on why this problem is worth solving now, before detailing how. Restate the problem, name the segment and funnel stage, quantify business impact, state a hypothesis, and check fit against objectives and the roadmap.',
    readsFrom: 'The ranked opportunity brief, sizing table, and my objectives and roadmap context.',
    writesTo: 'A one-page opportunity brief.',
    checkpoint: 'I decide proceed, park, or kill.',
  },
  {
    id: 'spike',
    icon: 'flask',
    title: 'Feasibility spike',
    goal: 'Confirm that data, latency, cost, and accuracy can actually solve the narrowed problem. Check data availability, plan the smallest prototype, estimate cost per inference, and set acceptable error thresholds and failure modes.',
    readsFrom: 'The approved one-pager and the data and constraints I provide.',
    writesTo: 'Feasibility notes with a verdict and top risks.',
    checkpoint: 'I decide proceed, adjust scope, or stop. All estimates are labeled as assumptions.',
  },
  {
    id: 'prd',
    icon: 'docpen',
    title: 'Draft the PRD',
    goal: 'Turn the approved one-pager, feasibility notes, and sizing table into a 10-section PRD draft.',
    readsFrom: 'The one-pager, feasibility notes, and sizing table.',
    writesTo: 'Copy-ready text only. It never writes to my docs or tickets.',
    checkpoint: 'I review, edit, and paste it into my own tool. Anything missing is flagged as "needs input" rather than guessed.',
  },
];

// Where each PRD section's content comes from.
export const prdMapping = [
  { section: 'Overview', source: 'The opportunity one-pager' },
  { section: 'Goals and impact, key metrics', source: 'The sizing table' },
  { section: 'Scope and out of scope', source: 'The prioritization output' },
  { section: 'Functional requirements', source: 'Root-cause themes, and segment and funnel tags' },
  { section: 'Non-functional requirements', source: 'The feasibility notes' },
  { section: 'Risks and mitigation', source: 'Feasibility risks and low-confidence flags' },
  { section: 'Milestones, GTM, documentation', source: 'My own input' },
];

export const prdStructure = `PRD: [Feature name] - DRAFT FOR HUMAN REVIEW
1. Overview
2. Goals and Impact
3. Scope and Constraints
4. Functional Requirements
5. Non-Functional Requirements
6. Stakeholders
7. Risks and Mitigation
8. Milestones and Timeline
9. Release and Go-to-Market Plan
10. Documentation and Support`;

export const coordinatorSkillMd = `---
name: customer-problem-to-prd
description: Runs the chain from a ranked opportunity brief to a
  copy-ready PRD draft, with human gates between stages.
---

1. Run opportunity-assessment. GATE: proceed, park, or kill?
2. Run feasibility-spike. GATE: proceed, adjust, or stop?
3. Run prd-writer. Output text only; the human publishes.
Never skip a gate. Never invent data.`;

// Funnel tag vocabulary shown inside Step 3.
export const funnelTags = [
  {
    label: 'Awareness and acquisition',
    definition: "Users can't tell what the product does or bounce before trying it.",
  },
  {
    label: 'Activation',
    definition: 'Setup friction or slow time-to-value before the "aha" moment.',
  },
  {
    label: 'Engagement and retention',
    definition: 'Reliability issues, missing workflows, or edge cases that stop habit formation.',
  },
  {
    label: 'Revenue and expansion',
    definition: 'Friction at paywalls, checkout, pricing clarity, or upgrade moments.',
  },
  {
    label: 'Referral and advocacy',
    definition: 'No easy way to share output, collaborate, or recommend.',
  },
];

export const claudeReads = [
  'Interview docs (Notion, Google Docs, Word)',
  'CRM notes',
  'Support tickets',
  'Analytics exports',
];

export const claudeWrites = [
  'The signal log',
  'The themes doc',
  'The ranked opportunity brief',
  'Optional tickets',
];

export const setupSteps = [
  'Add connectors in Claude settings and authorize with OAuth.',
  'Put your definitions in CLAUDE.md.',
  'Create the skill folder.',
  'Run it step by step with a review gate between stages.',
];

export const skillTree = `.claude/
  skills/
    problem-to-opportunity/
    opportunity-assessment/
    feasibility-spike/
    prd-writer/
    customer-problem-to-prd/   # coordinator`;

export const skillMd = `---
name: problem-to-opportunity
description: Turn raw customer signals (tickets, sales notes, interviews,
  churn reasons) into clustered themes, funnel-tagged problems, sized
  impact, and a ranked opportunity brief. Use when asked to synthesize
  customer feedback or prioritize problems.
argument-hint: "[source folder or document links]"
---

## When to use
Use when the user wants customer problems turned into prioritized opportunities.

## Steps
1. Collect: normalize every signal into templates/signal-log.md.
2. Cluster: group into themes; for each, state a root-cause hypothesis.
3. Segment: tag each theme by segment and funnel stage.
4. Size: estimate frequency, severity, and cost of inaction. Mark confidence.
5. Prioritize: score with RICE; output templates/opportunity-brief.md.

## Rules
- Pause for human review after steps 2, 4, and 5.
- Never invent data. Mark unknowns as "needs data".
- Quote customers only from provided sources.`;

export const guardrails = [
  'Human review gates between stages.',
  'No invented data; unknowns are flagged.',
  'I read every SKILL.md and script before installing anything third-party, since skills can run code.',
  'The PRD is output as copy-ready text. It never writes to my tools, so a person always reviews it first.',
  'Missing information is flagged "needs input" instead of guessed.',
];

// Set this to the public starter-skill repo URL once it exists. While it is
// null, the "Get the skill" button renders disabled as "Coming soon".
export const starterSkillRepoUrl: string | null = null;
