# Daily Reflection Tree

> An end-of-day deterministic reflection tool across three psychological axes.  
> No LLM at runtime. Same answers → same path → same reflection, every time.

---

## What This Is

The Daily Reflection Tree is a structured conversational tool that walks employees through a 5-minute end-of-day reflection using a **decision tree**. Questions have fixed options. Options lead to known branches. The entire conversation is fully deterministic — no AI, no guessing, no hallucinated advice.

Built for the DT Fellowship Assignment.

---

## Repository Structure

```
/tree/
  reflection-tree.json     ← Part A: the full tree (33 nodes, all 3 axes)
  tree-diagram.md          ← Part A: Mermaid visual diagram of all branches

/agent/
  index.html               ← Part B: web-based reflection agent
  style.css                ← Premium dark-mode UI
  agent.js                 ← Tree-walking engine (loads JSON, no LLM)

/transcripts/
  persona-1-victor-transcript.md   ← Full path: internal/contribution/altrocentric
  persona-2-victim-transcript.md   ← Full path: external/entitlement/self-centric

write-up.md                ← Part A: design rationale (~900 words)
README.md                  ← This file
```

---

## How to Run the Agent (Part B)

The agent is a pure HTML/CSS/JS web app. It loads the tree from `../tree/reflection-tree.json` via a local fetch.

### Option 1: Python simple server (recommended)

```bash
cd agent
python -m http.server 8080
```

Then open: [http://localhost:8080](http://localhost:8080)

### Option 2: Node.js

```bash
npx serve agent
```

### Option 3: VS Code Live Server

Open `agent/index.html` with the Live Server extension.

> ⚠️ The agent uses `fetch()` to load the tree file. You must serve it from a local server — opening `index.html` directly in the browser will fail due to CORS restrictions on `file://` URLs.

---

## How to Read the Tree (Part A)

The tree is in `tree/reflection-tree.json`. Each node has:

| Field | Purpose |
|---|---|
| `id` | Unique node identifier |
| `parentId` | Tree hierarchy (used to find child decision nodes) |
| `type` | `start` / `question` / `decision` / `reflection` / `bridge` / `summary` / `end` |
| `text` | What the employee sees. `{A1_OPEN.answer}` gets replaced at runtime. |
| `options` | For questions: `[{label, value}]`. For decisions: `[{condition, target}]`. |
| `target` | Direct jump target (overrides child-following logic). |
| `signal` | Tally this signal when node is reached: e.g. `"axis1:internal"` |

### Decision node conditions

```
"answer=Productive|Mixed"       → if previous question answer matches
"signal_dominant=axis1:internal" → if that signal has highest tally
"signal_last=axis3:self_centric" → if that was the most recent signal recorded
```

---

## The Three Axes

| Axis | Spectrum | Psychology |
|---|---|---|
| 1 — Locus | Victim ↔ Victor | Rotter (1954) Locus of Control; Dweck (2006) Growth Mindset |
| 2 — Orientation | Entitlement ↔ Contribution | Campbell et al. (2004); Organ (1988) OCB |
| 3 — Radius | Self-Centric ↔ Altrocentric | Maslow (1969) Self-Transcendence; Batson (2011) Perspective-Taking |

---

## Node Inventory

| Type | Count |
|---|---|
| start | 1 |
| question | 12 |
| decision | 8 |
| reflection | 6 |
| bridge | 4 |
| summary | 1 |
| end | 1 |
| **Total** | **33** |

The summary node contains interpolation templates for all 3 axes (2-3 poles each) and 12 personalized closing nudges (one per axis-combination).

---

## Design Principles

1. **No moralizing.** Every reflection is written as observation, not verdict. No "you should."
2. **No telegraphing.** Options are designed so no answer looks obviously "correct."
3. **Two-stage signals.** Each axis accumulates *candidate* then *confirmed* signals — one answer can't determine the outcome.
4. **Flowing narrative.** Bridge nodes reference what was surfaced in the previous axis, making it feel like one conversation, not three quizzes.
5. **12 distinct summaries.** The combination of 3 axis outcomes produces a personalized closing nudge unique to each path combination.

---

## Tracing a Path Without Running Code

To manually trace a path through the tree:

1. Start at node `START`
2. Follow `target` (if set) or find the child node in the JSON
3. At `decision` nodes: evaluate the first `condition` that matches and jump to its `target`
4. At `question` nodes: pick an option value, record it as `answers[nodeId]`, record the node's `signal`
5. Continue until you reach `SUMMARY` or `END`

The two transcript files show two complete manual traces with every decision point annotated.
