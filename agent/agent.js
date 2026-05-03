/**
 * Daily Reflection Tree — Agent Engine (agent.js)
 * Deterministic. No LLM at runtime. Loads tree.json, walks nodes, tallies signals.
 */

(async () => {

// ─── Load tree ───────────────────────────────────────────────────────────────
const treeData = await fetch('/tree/reflection-tree.json').then(r => r.json());
const nodes = {};
treeData.nodes.forEach(n => { nodes[n.id] = n; });

// ─── State ───────────────────────────────────────────────────────────────────
const state = {
  answers: {},       // nodeId → answer value
  signals: {
    'axis1:internal': 0, 'axis1:internal_candidate': 0,
    'axis1:external': 0, 'axis1:external_candidate': 0,
    'axis2:contribution': 0, 'axis2:contribution_candidate': 0,
    'axis2:entitlement': 0, 'axis2:entitlement_candidate': 0,
    'axis3:self_centric': 0, 'axis3:other_aware': 0, 'axis3:altrocentric': 0,
  },
  lastSignal: null,
  currentAxis: 0,       // 0=before, 1,2,3
  visitedNodeCount: 0,
  totalEstimated: 14,   // for progress
};

// ─── DOM refs ─────────────────────────────────────────────────────────────────
const card          = document.getElementById('card');
const badge         = document.getElementById('node-type-badge');
const cardText      = document.getElementById('card-text');
const optionsCont   = document.getElementById('options-container');
const continueBtn   = document.getElementById('continue-btn');
const actionArea    = document.getElementById('action-area');
const progressBar   = document.getElementById('progress-bar');
const summaryOverlay= document.getElementById('summary-overlay');
const summaryBody   = document.getElementById('summary-body');
const axisCardsEl   = document.getElementById('axis-cards');
const nudgeBox      = document.getElementById('nudge-box');
const endBtn        = document.getElementById('end-btn');
const endScreen     = document.getElementById('end-screen');
const endQuote      = document.getElementById('end-quote');
const restartBtn    = document.getElementById('restart-btn');

// ─── Helpers ─────────────────────────────────────────────────────────────────
function interpolate(text) {
  if (!text) return '';
  return text.replace(/\{([^}]+)\}/g, (_, key) => {
    const parts = key.split('.');
    if (parts.length === 2 && parts[1] === 'answer') return state.answers[parts[0]] || '…';
    if (key === 'axis1.summary') return getSummaryText('axis1');
    if (key === 'axis2.summary') return getSummaryText('axis2');
    if (key === 'axis3.summary') return getSummaryText('axis3');
    if (key === 'closing_nudge') return getClosingNudge();
    return key;
  });
}

function dominant(axis) {
  const poles = Object.entries(state.signals)
    .filter(([k]) => k.startsWith(axis + ':') && !k.includes('_candidate'))
    .sort((a, b) => b[1] - a[1]);
  return poles.length ? poles[0][0].split(':')[1] : null;
}

function dominantWithCandidates(axis) {
  const relevant = Object.entries(state.signals).filter(([k]) => k.startsWith(axis + ':'));
  const groups = {};
  relevant.forEach(([k, v]) => {
    const pole = k.split(':')[1].replace('_candidate', '');
    groups[pole] = (groups[pole] || 0) + v;
  });
  const sorted = Object.entries(groups).sort((a, b) => b[1] - a[1]);
  return sorted.length ? sorted[0][0] : null;
}

function getSummaryText(axis) {
  const interp = nodes['SUMMARY'].interpolation;
  const pole = dominantWithCandidates(axis.replace('axis', 'axis'));
  const axisKey = axis.replace('axis', 'axis');
  if (!pole || !interp[axisKey] || !interp[axisKey][pole]) return '';
  return interp[axisKey][pole];
}

function getClosingNudge() {
  const a1 = dominantWithCandidates('axis1') || 'external';
  const a2 = dominantWithCandidates('axis2') || 'entitlement';
  const a3 = dominantWithCandidates('axis3') || 'self_centric';
  const key = `${a1}+${a2}+${a3}`;
  const nudges = nodes['SUMMARY'].interpolation.closing_nudges;
  return nudges[key] || nudges['external+entitlement+self_centric'];
}

function applySignal(signalStr) {
  if (!signalStr) return;
  state.signals[signalStr] = (state.signals[signalStr] || 0) + 1;
  state.lastSignal = signalStr;
}

function updateAxisTracker(nodeId) {
  const a1ids = ['A1_OPEN','A1_ROUTE_OPEN','A1_Q_AGENCY_HIGH','A1_Q_AGENCY_LOW','A1_ROUTE_HIGH','A1_ROUTE_LOW','A1_Q_CHOICE_INT','A1_Q_CHOICE_EXT','A1_ROUTE_FINAL','A1_R_INTERNAL','A1_R_EXTERNAL','BRIDGE_1_2_A','BRIDGE_1_2_B'];
  const a2ids = ['A2_OPEN','A2_ROUTE_OPEN','A2_Q_GIVE_HIGH','A2_Q_GIVE_LOW','A2_ROUTE_DEPTH','A2_Q_EFFORT','A2_Q_EXPECTATIONS','A2_ROUTE_FINAL','A2_R_CONTRIBUTION','A2_R_ENTITLEMENT','BRIDGE_2_3_A','BRIDGE_2_3_B'];
  const a3ids = ['A3_OPEN','A3_ROUTE_OPEN','A3_Q_NARROW','A3_Q_MID','A3_Q_WIDE','A3_ROUTE_DEPTH','A3_Q_EXPAND','A3_Q_DEEPEN','A3_Q_ANCHOR','A3_ROUTE_FINAL','A3_R_NARROW','A3_R_MID','A3_R_WIDE'];

  if (a1ids.includes(nodeId)) setAxisActive(1);
  else if (a2ids.includes(nodeId)) { setAxisDone(1); setAxisActive(2); }
  else if (a3ids.includes(nodeId)) { setAxisDone(1); setAxisDone(2); setAxisActive(3); }
  else if (nodeId === 'SUMMARY' || nodeId === 'END') { setAxisDone(1); setAxisDone(2); setAxisDone(3); }
}

function setAxisActive(n) {
  const el = document.getElementById(`pip-${n}`);
  if (el) { el.classList.add('active'); el.classList.remove('done'); }
}
function setAxisDone(n) {
  const el = document.getElementById(`pip-${n}`);
  if (el) { el.classList.remove('active'); el.classList.add('done'); }
}

function updateProgress() {
  state.visitedNodeCount++;
  const pct = Math.min(98, (state.visitedNodeCount / state.totalEstimated) * 100);
  progressBar.style.width = pct + '%';
}

// ─── Node evaluation (decision routing) ──────────────────────────────────────
function evaluateDecision(node) {
  for (const opt of node.options) {
    const cond = opt.condition;

    if (cond.startsWith('answer=')) {
      const values = cond.slice(7).split('|');
      // Find the most recent question answer
      const parentNode = nodes[node.parentId];
      const answer = parentNode ? state.answers[parentNode.id] : null;
      if (answer && values.includes(answer)) return opt.target;

    } else if (cond.startsWith('signal_dominant=')) {
      const sig = cond.slice(16);
      const [axis, pole] = sig.split(':');
      const dom = dominantWithCandidates(axis);
      if (dom && dom === pole) return opt.target;

    } else if (cond.startsWith('signal_last=')) {
      const sig = cond.slice(12);
      if (state.lastSignal === sig) return opt.target;
    }
  }
  // Fallback to first option
  return node.options[0]?.target || null;
}

// ─── Render ───────────────────────────────────────────────────────────────────
let currentNodeId = 'START';
let pendingNext = null;

function renderNode(nodeId, animate = true) {
  const node = nodes[nodeId];
  if (!node) { console.error('Node not found:', nodeId); return; }

  updateProgress();
  updateAxisTracker(nodeId);

  const doRender = () => {
    badge.className = `badge ${node.type}`;
    badge.textContent = {
      start: 'Welcome',
      question: 'Question',
      decision: 'Routing…',
      reflection: 'Reflection',
      bridge: 'Transition',
      summary: 'Your Summary',
      end: 'End of Session',
    }[node.type] || node.type;

    cardText.innerHTML = processText(interpolate(node.text || ''));
    optionsCont.innerHTML = '';
    continueBtn.style.display = 'none';
    pendingNext = null;

    if (node.type === 'decision') {
      // Auto-route: evaluate and advance immediately
      const next = evaluateDecision(node);
      setTimeout(() => renderNode(next, true), 150);
      return;
    }

    if (node.type === 'question' && node.options && node.options.length > 0) {
      const letters = ['A', 'B', 'C', 'D', 'E'];
      node.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.id = `opt-${nodeId}-${i}`;
        btn.innerHTML = `<span class="option-index">${letters[i]}</span><span>${opt.label}</span>`;
        btn.onclick = () => selectOption(nodeId, opt.value, node, btn);
        optionsCont.appendChild(btn);
      });

    } else if (['start', 'bridge', 'reflection'].includes(node.type)) {
      // Auto-advance after a readable delay
      const delay = node.type === 'start' ? 3000 : node.type === 'reflection' ? 2500 : 1800;
      continueBtn.style.display = 'block';
      continueBtn.textContent = node.type === 'reflection' ? 'I understand →' : 'Continue →';
      pendingNext = node.target;

      // Also auto-advance after delay
      const timer = setTimeout(() => advance(node), delay);
      continueBtn.onclick = () => { clearTimeout(timer); advance(node); };

    } else if (node.type === 'summary') {
      applySignal(node.signal);
      showSummary(node);
      return;

    } else if (node.type === 'end') {
      showEnd(node);
      return;
    }

    // Animate in
    if (animate) {
      card.classList.add('visible');
    }
  };

  if (animate && !card.classList.contains('fade-in')) {
    card.classList.add('fade-out');
    setTimeout(() => {
      card.classList.remove('fade-out', 'visible');
      card.classList.add('fade-in');
      doRender();
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          card.classList.remove('fade-in');
          card.classList.add('visible');
        });
      });
    }, 300);
  } else {
    card.classList.add('visible');
    doRender();
  }
}

function processText(text) {
  // Markdown-lite: **bold**, *italic*, line breaks
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>');
}

function selectOption(nodeId, value, node, btn) {
  // De-select others
  document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  state.answers[nodeId] = value;

  applySignal(node.signal);

  // Show continue button
  continueBtn.style.display = 'block';
  continueBtn.textContent = 'Next →';
  continueBtn.onclick = () => advance(node);
}

function advance(node) {
  // Find next node: decision child, or direct target
  let nextId = node.target;

  if (!nextId) {
    // Find child decision node
    const child = treeData.nodes.find(n => n.parentId === node.id && n.type === 'decision');
    if (child) {
      nextId = child.id;
    } else {
      // Find any child
      const anyChild = treeData.nodes.find(n => n.parentId === node.id);
      if (anyChild) nextId = anyChild.id;
    }
  }

  // Special: after A1_Q_CHOICE_INT or EXT, find the ROUTE_FINAL via parentId search
  if (node.id === 'A1_Q_CHOICE_INT' || node.id === 'A1_Q_CHOICE_EXT') {
    nextId = 'A1_ROUTE_FINAL';
  }
  if (node.id === 'A2_Q_EFFORT' || node.id === 'A2_Q_EXPECTATIONS') {
    nextId = 'A2_ROUTE_FINAL';
  }
  if (node.id === 'A3_Q_EXPAND' || node.id === 'A3_Q_DEEPEN' || node.id === 'A3_Q_ANCHOR') {
    nextId = 'A3_ROUTE_FINAL';
  }
  if (node.id === 'A3_Q_NARROW' || node.id === 'A3_Q_MID' || node.id === 'A3_Q_WIDE') {
    nextId = 'A3_ROUTE_DEPTH';
  }
  if (node.id === 'A2_Q_GIVE_HIGH' || node.id === 'A2_Q_GIVE_LOW') {
    nextId = 'A2_ROUTE_DEPTH';
  }

  if (nextId) renderNode(nextId);
}

// ─── Summary screen ────────────────────────────────────────────────────────
function showSummary(node) {
  progressBar.style.width = '100%';

  const a1Pole = dominantWithCandidates('axis1') || 'external';
  const a2Pole = dominantWithCandidates('axis2') || 'entitlement';
  const a3Pole = dominantWithCandidates('axis3') || 'self_centric';

  const interp = node.interpolation;

  const a1Label = a1Pole === 'internal' ? 'Internal Locus' : 'External Locus';
  const a2Label = a2Pole === 'contribution' ? 'Contribution Orientation' : 'Entitlement Orientation';
  const a3LabelMap = { self_centric: 'Self-Focused', other_aware: 'Team-Aware', altrocentric: 'Mission-Oriented' };
  const a3Label = a3LabelMap[a3Pole] || 'Self-Focused';

  axisCardsEl.innerHTML = `
    ${axisCard('#7c6af7','AXIS 1 — AGENCY',a1Label, interp.axis1[a1Pole] || '')}
    ${axisCard('#4fc3b8','AXIS 2 — CONTRIBUTION',a2Label, interp.axis2[a2Pole] || '')}
    ${axisCard('#f7a26a','AXIS 3 — PERSPECTIVE',a3Label, interp.axis3[a3Pole] || '')}
  `;

  const nudge = getClosingNudge();
  nudgeBox.innerHTML = `
    <div class="nudge-label">One thing to carry into tomorrow</div>
    <div class="nudge-text">${nudge}</div>
  `;

  summaryOverlay.style.display = 'flex';

  endBtn.onclick = () => {
    summaryOverlay.style.display = 'none';
    renderNode('END', true);
  };
}

function axisCard(color, title, result, text) {
  return `
    <div class="axis-card">
      <div class="axis-card-header">
        <div class="axis-card-dot" style="background:${color}"></div>
        <div class="axis-card-title">${title}</div>
      </div>
      <div class="axis-card-result">${result}</div>
      <div class="axis-card-text">${text}</div>
    </div>
  `;
}

// ─── End screen ───────────────────────────────────────────────────────────────
function showEnd(node) {
  endQuote.textContent = node.text;
  endScreen.style.display = 'flex';
  restartBtn.onclick = () => location.reload();
}

// ─── Boot ─────────────────────────────────────────────────────────────────────
card.classList.add('visible');
renderNode('START', false);

})();
