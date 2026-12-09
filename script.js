(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);

  // Journey map. Emotions and metrics are hypotheses; no data behind them.
  const J = [
    ['Awareness', 'Sees ad, creator or friend recommendation', 'Is this brand credible?', 'Claims hard to compare', 'Curious, sceptical', 'Clear evidence cues', 'Landing-to-browse rate'],
    ['Discovery', 'Browses concerns or ingredients', 'What do I need?', 'Too many options', 'Overwhelmed', 'Guided entry points', 'Discovery start rate'],
    ['Evaluation', 'Reads product page and reviews', 'Will this suit me?', 'Suitability varies by person', 'Uncertain', 'Routine-aware fit check', 'Product-detail engagement'],
    ['Product selection', 'Picks products and combinations', 'Can I use these together?', 'Combination doubts', 'Cautious', 'Official usage and precautions in context', 'Detail-to-cart rate'],
    ['Checkout', 'Pays, applies offers', 'Is this worth it?', 'Offer complexity', 'Neutral', 'Keep decisions simple', 'Checkout completion'],
    ['Delivery', 'Tracks order', 'When does it arrive?', 'Delays or support access (customer-reported in some app reviews, unverified here)', 'Anxious if late', 'Proactive status', 'Delivery-related contacts'],
    ['First use', 'Starts using product', 'Am I doing it right?', 'Usage unclear, packaging handling (unverified)', 'Hopeful, uncertain', 'Usage guidance after purchase', 'First-use help views'],
    ['Repeat purchase', 'Decides to reorder', 'Did it work for me?', 'Outcome uncertainty', 'Evaluating', 'Reorder reminders based on opt-in routine', 'Repeat rate'],
  ];
  const L = ['User action', 'User question', 'Potential friction', 'Emotional state (hypothesis)', 'Product opportunity', 'Metric to monitor'];
  const tabs = $('stagetabs'), panel = $('stagepanel');
  const showStage = (i) => {
    tabs.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-selected', k === i));
    panel.innerHTML = '<h3>' + J[i][0] + '</h3><dl>' + L.map((l, k) => '<dt>' + l + '</dt><dd>' + J[i][k + 1] + '</dd>').join('') + '</dl>';
  };
  J.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = s[0]; b.setAttribute('role', 'tab');
    b.addEventListener('click', () => showStage(i)); tabs.appendChild(b);
  });
  showStage(2);

  // RICE: provisional assumptions only.
  const R = [
    ['Guided discovery at decision point', 6, 2, 0.5, 4], ['Better product education', 7, 1.5, 0.6, 2],
    ['Routine builder', 4, 2, 0.4, 5], ['Packaging usability', 5, 1, 0.3, 6], ['Order tracking and support', 6, 1.5, 0.3, 4],
  ].map((r) => r.concat((r[1] * r[2] * r[3] / r[4]).toFixed(2))).sort((a, b) => b[5] - a[5]);
  const tb = document.querySelector('#ricetable tbody');
  R.forEach((r) => {
    const tr = document.createElement('tr');
    tr.innerHTML = '<td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + Math.round(r[3] * 100) + '%</td><td>' + r[4] + '</td><td>' + r[5] + '</td>';
    tb.appendChild(tr);
  });

  // Prototype. Demonstration mapping, not clinical. Names from public navigation.
  const P = {
    cleanser: ['Salicylic Acid + LHA 2% Cleanser', 'https://beminimalist.co/products/salicylic-lha-2-cleanser'],
    sunscreen: ['SPF 50 Sunscreen', 'https://beminimalist.co/products/multi-vitamin-spf-50'],
    moist: ['Vitamin B5 10% Moisturiser', 'https://beminimalist.co/products/vitamin-b5-10-moisturizer'],
    niac: ['Niacinamide 10% Face Serum', 'https://beminimalist.co/products/niacinamide-10-with-matmarine'],
    vitc: ['Vitamin C 10% Face Serum', 'https://beminimalist.co/products/vitamin-c-ethyl-ascorbic-acid-10-acetyl-glucosamine-1'],
    sal: ['Salicylic Acid 2% Face Serum', 'https://beminimalist.co/products/salicylic-acid-2'],
  };
  const goals = { Acne: 'sal', Pigmentation: 'vitc', Dryness: 'moist', Oiliness: 'niac', 'UV protection': 'sunscreen' };
  const st = { step: 0, goal: null, level: null, prefs: [], routine: [], saved: [] };
  const N = 9;
  const root = $('protoscreen'), bar = $('steps');
  const chip = (label, on, attr) => '<button type="button" class="chip" aria-pressed="' + on + '" data-' + attr + '="' + label + '">' + label + '</button>';
  const link = (k) => '<a href="' + P[k][1] + '">' + P[k][0] + '</a>';

  function picks() {
    const treat = st.goal ? goals[st.goal] : 'niac';
    const treatList = st.level === 'Beginner' ? [treat] : [treat];
    return { treat: treatList[0], list: ['cleanser', treat, 'moist', 'sunscreen'].filter((v, i, a) => a.indexOf(v) === i) };
  }
  const whyMap = { sal: 'matches your stated acne goal', vitc: 'matches your stated pigmentation goal', moist: 'matches your stated dryness goal', niac: 'matches your stated oiliness goal', sunscreen: 'matches your stated UV goal', cleanser: 'a basic routine step', };

  function render() {
    bar.innerHTML = Array.from({ length: N }, (_, i) => '<i class="' + (i <= st.step ? 'on' : '') + '"></i>').join('');
    const s = st.step, pk = picks();
    let h = '';
    if (s === 0) h = '<h3>Find your skincare fit</h3><p>Answer a few questions to see products worth exploring. This is a demonstration, not medical advice.</p>';
    if (s === 1) h = '<h3>What is your main goal?</h3><div class="opts">' + Object.keys(goals).map((g) => chip(g, st.goal === g, 'goal')).join('') + '</div>';
    if (s === 2) h = '<h3>Experience and preferences</h3><div class="opts">' + ['Beginner', 'Experienced'].map((g) => chip(g, st.level === g, 'level')).join('') + '</div><div class="opts">' + ['Fragrance-free', 'Few steps', 'Budget-conscious'].map((g) => chip(g, st.prefs.includes(g), 'pref')).join('') + '</div>';
    if (s === 3) h = '<h3>What do you already use?</h3><div class="opts">' + ['Cleanser', 'Moisturiser', 'Sunscreen', 'A serum with actives'].map((g) => chip(g, st.routine.includes(g), 'routine')).join('') + '</div>';
    if (s === 4) h = '<h3>Products to explore</h3><p class="note">Demonstration logic using your goal only.</p><div class="rec">' + link(pk.treat) + '<br><small>Why: ' + whyMap[pk.treat] + '.</small></div>';
    if (s === 5) h = '<h3>About ' + P[pk.treat][0] + '</h3><p>See the official page for intended use, ingredients and instructions. We do not paraphrase claims here.</p><p>' + link(pk.treat) + '</p>';
    if (s === 6) h = '<h3>A simple routine</h3>' + pk.list.map((k) => '<div class="rec">' + link(k) + '<br><small>Why: ' + whyMap[k] + '</small></div>').join('') + (st.level === 'Beginner' ? '<p class="note">Beginner: consider adding one new product at a time.</p>' : '');
    if (s === 7) h = '<h3>Safety and usage</h3><ul><li>Follow instructions on the official product page and pack.</li>' + (st.routine.includes('A serum with actives') ? '<li>You already use actives: check the official guidance before combining.</li>' : '') + '<li>For skin conditions or reactions, consult a qualified professional.</li><li>This tool does not diagnose and is not clinically validated.</li></ul>';
    if (s === 8) h = '<h3>Save or explore</h3><div class="opts">' + pk.list.map((k) => '<button type="button" class="btn" data-save="' + k + '">' + (st.saved.includes(k) ? 'Saved: ' : 'Save ') + P[k][0] + '</button>').join('') + '</div><p>' + link(pk.treat) + '</p>';
    const needs = (s === 1 && !st.goal) || (s === 2 && !st.level);
    h += '<div class="row"><button type="button" class="btn" data-nav="-1"' + (s === 0 ? ' disabled' : '') + '>Back</button>' + (s < N - 1 ? '<button type="button" class="btn pri" data-nav="1"' + (needs ? ' disabled' : '') + '>Next</button>' : '<button type="button" class="btn pri" data-nav="restart">Restart</button>') + '</div>';
    root.innerHTML = h;
  }

  const toggle = (arr, v) => { const i = arr.indexOf(v); i < 0 ? arr.push(v) : arr.splice(i, 1); };
  root.addEventListener('click', (e) => {
    const t = e.target.closest('button'); if (!t) return;
    const d = t.dataset;
    if (d.goal) st.goal = d.goal;
    else if (d.level) st.level = d.level;
    else if (d.pref) toggle(st.prefs, d.pref);
    else if (d.routine) toggle(st.routine, d.routine);
    else if (d.save) toggle(st.saved, d.save);
    else if (d.nav === 'restart') { st.step = 0; st.goal = st.level = null; st.prefs = []; st.routine = []; st.saved = []; }
    else if (d.nav) st.step = Math.max(0, Math.min(N - 1, st.step + Number(d.nav)));
    render();
  });
  render();
})();
