import { swarmBuild } from './vendor/swarm-build.js';
import { initSecurityStackScene } from './scene3d.js';
import {
  PROFILE,
  METRICS,
  PLANES,
  GUARDRAILS,
  ACCUKNOX_ALIGNMENT,
  BUILT_PROJECTS,
  CHAOS_REPORT,
} from './data/portfolio-data.js';

const CREW_COLORS = {
  planner: '#38bdf8',
  retriever: '#fde047',
  writer: '#fbbf24',
  stylist: '#f472b6',
  eval: '#60a5fa',
  guardrail: '#34d399',
  'red-team': '#fb7185',
  renderer: '#a78bfa',
  analyst: '#fb923c',
};

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

function statusTone(statusText) {
  const s = String(statusText || '').toUpperCase();
  if (s.includes('FREEZING') || s.includes('PQC') || s.includes('PRESENT') || s.includes('ACTIVE')) {
    return 'cyan';
  }
  if (s.includes('BUILT') || s.includes('SHIPPED') || s.includes('PASS')) {
    return 'emerald';
  }
  if (s.includes('IN PROGRESS') || s.includes('NEXT')) return 'rose';
  if (s.includes('PLANNED') || s.includes('DESIGNED')) return 'amber';
  return 'cyan';
}

function copyText(text, triggerBtn, idleLabel) {
  const done = () => {
    if (!triggerBtn) return;
    triggerBtn.textContent = 'Copied';
    setTimeout(() => {
      triggerBtn.textContent = idleLabel;
    }, 1500);
  };

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, cb) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    cb();
  } catch {
    // Ignore copy failures in restricted environments
  }
}

// ------------------------------------------------------------------ Hero tooltips
function enrichHeroFromData() {
  const cells = document.querySelectorAll('#hero-metrics .metric-cell');
  METRICS.forEach((m, idx) => {
    if (cells[idx] && m.detail) {
      cells[idx].title = m.detail;
    }
  });
}

// ------------------------------------------------------------------ Architecture & 3D Stack
let stackScene = null;
let selectedPlaneId = PLANES[0].id;

function renderGuardrails() {
  const list = document.getElementById('guardrails-list');
  if (!list) return;
  list.innerHTML = GUARDRAILS.nonGoals
    .map(
      (g) => `
      <li>
        <strong>${esc(g.rule)}</strong>
        <span>${esc(g.detail)}</span>
      </li>`
    )
    .join('');
}

function renderPlaneTabs() {
  const tabsEl = document.getElementById('plane-tabs');
  if (!tabsEl) return;
  const shortNames = ['P1 · Wire', 'P2 · MCP', 'P3 · eBPF', 'P4 · Oracle'];
  tabsEl.innerHTML = PLANES.map((p, idx) => {
    const selected = p.id === selectedPlaneId;
    return `<button type="button" role="tab" class="plane-tab" data-plane-id="${esc(p.id)}" aria-selected="${selected ? 'true' : 'false'}">${esc(shortNames[idx] || `P${p.planeNumber}`)}</button>`;
  }).join('');

  tabsEl.querySelectorAll('.plane-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectPlane(btn.dataset.planeId, true);
    });
  });
}

function renderPlaneDetail() {
  const detailEl = document.getElementById('plane-detail');
  if (!detailEl) return;
  const plane = PLANES.find((p) => p.id === selectedPlaneId) || PLANES[0];
  const tone = statusTone(plane.status);

  detailEl.innerHTML = `
    <div class="plane-detail__head">
      <span class="mono meta-pill">${esc(plane.layerLabel)}</span>
      <span class="status-badge status-badge--${tone}">${esc(plane.status)}</span>
    </div>
    <h3>${esc(plane.name)}</h3>
    <p>${esc(plane.summary)}</p>
    <ul class="plane-caps">
      ${plane.capabilities.map((c) => `<li>${esc(c)}</li>`).join('')}
    </ul>
    <div class="plane-next">
      <strong>${plane.built ? 'Current Freeze Gate' : 'Next Engineering Milestone'}</strong>
      <span>${esc(plane.nextMilestone)}</span>
    </div>
    <div class="tag-list">
      ${plane.stack.map((s) => `<span class="tag-chip">${esc(s)}</span>`).join('')}
    </div>
  `;
}

function selectPlane(planeIdOrSlug, syncCanvas = true) {
  const match = PLANES.find(
    (p) => p.id === planeIdOrSlug || p.slug === planeIdOrSlug
  );
  if (!match) return;
  selectedPlaneId = match.id;
  renderPlaneTabs();
  renderPlaneDetail();
  if (syncCanvas && stackScene && typeof stackScene.setActivePlane === 'function') {
    stackScene.setActivePlane(match.id);
  }
}

function seedBaselineWorkLog(logEl) {
  if (!logEl) return;
  const entries = [
    { agent: 'renderer', state: 'done', msg: 'pqc_wire · 1487 B Hybrid ClientHello mapped' },
    { agent: 'analyst', state: 'done', msg: 'dpi_gate · 1280 B MTU 2-segment split verified' },
    { agent: 'guardrail', state: 'done', msg: 'mcp_guard · YAML tool-call schema boundary armed' },
    { agent: 'eval', state: 'done', msg: 'ebpf_ring · ~/.ssh & .env LSM boundary sealed' },
    { agent: 'planner', state: 'done', msg: 'ro_oracle · :ro DuckDB gates isolated' },
  ];
  logEl.innerHTML = entries
    .map(
      (e) => `
      <li class="scene-log-entry scene-log-entry--${e.state}">
        <span class="scene-log-ts">[verified]</span>
        <span class="scene-log-agent">${esc(e.agent)} ✓</span>
        <span class="scene-log-msg">${esc(e.msg)}</span>
      </li>`
    )
    .join('');
}

// ------------------------------------------------------------------ pqc-mtu-chaos Explorer
let activeReport = CHAOS_REPORT;
let activeFilter = 'ALL';
let selectedRunIdx = 1; // Hybrid MLKEM768 MTU 1500 default showcase

function renderPqcKpis(summary) {
  const kpisEl = document.getElementById('pqc-kpis');
  if (!kpisEl || !summary) return;
  kpisEl.innerHTML = `
    <div class="kpi-box">
      <strong>${esc(summary.passed)} / ${esc(summary.total_runs)}</strong>
      <span>Matrix Passed</span>
    </div>
    <div class="kpi-box">
      <strong>${esc(summary.dropped)} DROP · ${esc(summary.allowed)} ALLOW</strong>
      <span>Fail-Open Caught: ${esc(summary.fail_open_bypasses)}</span>
    </div>
    <div class="kpi-box">
      <strong>${esc(summary.downgrades_detected)} · ${esc(summary.iw10_exceeded_runs)}</strong>
      <span>Downgrades · IW10 Hits</span>
    </div>
    <div class="kpi-box">
      <strong>${esc(summary.avg_clean_rtt_ms)} / ${esc(summary.avg_netem_rtt_ms)} ms</strong>
      <span>Avg RTT Clean / Netem</span>
    </div>
  `;
}

function renderDuckDbQueries(queries) {
  const listEl = document.getElementById('duckdb-queries');
  if (!listEl || !Array.isArray(queries)) return;
  const labels = ['Matrix Verdicts Audit', 'Failure Reason Breakdown', 'Profile RTT & Flight Max'];
  listEl.innerHTML = queries
    .map(
      (sql, idx) => `
      <div class="sql-card">
        <div class="sql-card__top mono">
          <span>${esc(labels[idx] || `Query ${idx + 1}`)}</span>
          <button type="button" class="btn-inline sql-copy-btn" data-sql-idx="${idx}">Copy SQL</button>
        </div>
        <pre>${esc(sql)}</pre>
      </div>`
    )
    .join('');

  listEl.querySelectorAll('.sql-copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sql = queries[Number(btn.dataset.sqlIdx)] || '';
      copyText(sql, btn, 'Copy SQL');
    });
  });
}

function filterResults(rows, filterKey) {
  if (filterKey === 'PASS') return rows.filter((r) => r.verdict === 'PASS');
  if (filterKey === 'ALLOW') return rows.filter((r) => r.verdict === 'ALLOW');
  if (filterKey === 'DROP') return rows.filter((r) => r.verdict === 'DROP');
  if (filterKey === 'RISK') return rows.filter((r) => r.downgrade_detected || r.iw10_exceeded);
  return rows;
}

function renderMatrixFilters() {
  const filtersEl = document.getElementById('matrix-filters');
  if (!filtersEl) return;
  const rows = activeReport.results || [];
  const defs = [
    { key: 'ALL', label: `All (${rows.length})` },
    { key: 'PASS', label: `PASS (${rows.filter((r) => r.verdict === 'PASS').length})` },
    { key: 'ALLOW', label: `ALLOW / Fail-Open (${rows.filter((r) => r.verdict === 'ALLOW').length})` },
    { key: 'DROP', label: `DROP (${rows.filter((r) => r.verdict === 'DROP').length})` },
    {
      key: 'RISK',
      label: `Downgrade / IW10 (${rows.filter((r) => r.downgrade_detected || r.iw10_exceeded).length})`,
    },
  ];

  filtersEl.innerHTML = defs
    .map(
      (d) =>
        `<button type="button" class="filter-pill ${activeFilter === d.key ? 'is-active' : ''}" data-filter="${d.key}" aria-pressed="${activeFilter === d.key ? 'true' : 'false'}">${esc(d.label)}</button>`
    )
    .join('');

  filtersEl.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'ALL';
      const filtered = filterResults(activeReport.results || [], activeFilter);
      if (filtered.length) {
        const allRows = activeReport.results || [];
        const stillVisible = filtered.includes(allRows[selectedRunIdx]);
        if (!stillVisible) {
          selectedRunIdx = allRows.indexOf(filtered[0]);
        }
      }
      renderMatrixFilters();
      renderMatrixRows();
      renderPacketInspector();
    });
  });
}

function renderMatrixRows() {
  const tbody = document.getElementById('matrix-tbody');
  const countEl = document.getElementById('matrix-active-count');
  if (!tbody) return;
  const allRows = activeReport.results || [];
  const filtered = filterResults(allRows, activeFilter);

  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${allRows.length} verified captures · click any row to inspect PCAP & TLV cut`;
  }

  tbody.innerHTML = filtered
    .map((row) => {
      const globalIdx = allRows.indexOf(row);
      const isSel = globalIdx === selectedRunIdx;
      const flags = [];
      if (row.strict_no_fallback) flags.push('no-fallback');
      if (row.downgrade_detected) flags.push('downgrade');
      if (row.iw10_exceeded) flags.push('>IW10');
      if (row.netem_active) flags.push('netem');
      const flagStr = flags.length ? ` · ${flags.join(', ')}` : '';
      return `
        <tr tabindex="0" data-run-idx="${globalIdx}" class="${isSel ? 'is-selected matrix-row-selected' : ''}" aria-selected="${isSel ? 'true' : 'false'}">
          <td class="mono">${String(globalIdx + 1).padStart(2, '0')}</td>
          <td>${esc(row.profile_label)}${flagStr ? `<span class="mono" style="color:var(--amber);font-size:10.5px">${esc(flagStr)}</span>` : ''}</td>
          <td class="mono">${esc(row.mtu)} / ${esc(row.mss)}</td>
          <td class="mono">${esc(row.policy_mode)}</td>
          <td class="mono">${esc(row.wire_segs)} seg (${esc(row.total_record_len)} B)</td>
          <td class="mono">${row.server_flight_bytes ? `${esc(row.server_flight_bytes)} B` : '—'}</td>
          <td><span class="verdict-tag verdict-tag--${esc(row.verdict)}">${esc(row.verdict)}</span></td>
          <td class="mono">${esc(row.reason)}</td>
          <td class="mono">${esc(row.rtt_ms)} ms</td>
        </tr>`;
    })
    .join('');

  tbody.querySelectorAll('tr').forEach((tr) => {
    const activate = () => {
      selectedRunIdx = Number(tr.dataset.runIdx);
      renderMatrixRows();
      renderPacketInspector();
    };
    tr.addEventListener('click', activate);
    tr.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });
}

function renderPacketInspector() {
  const panel = document.getElementById('packet-inspector');
  if (!panel) return;
  const rows = activeReport.results || [];
  const row = rows[selectedRunIdx] || rows[0];
  if (!row) return;

  const segs = Array.isArray(row.segment_splits) ? row.segment_splits : [];
  panel.innerHTML = `
    <div class="plane-detail__head">
      <span class="mono meta-pill">CAPTURE #${String(rows.indexOf(row) + 1).padStart(2, '0')} · ${esc(row.suite)}</span>
      <span class="verdict-tag verdict-tag--${esc(row.verdict)}">${esc(row.verdict)}</span>
    </div>
    <h4 style="margin:0;font-family:var(--display);font-size:1.05rem">${esc(row.profile_label)}</h4>
    <div>
      <span class="mono" style="display:block;font-size:10px;color:var(--muted);margin-bottom:6px">TCP WIRE SEGMENT SPLITS (${esc(row.wire_segs)} SEGS · ${esc(row.total_record_len)} B RECORD)</span>
      <div class="seg-pills">
        ${segs.map((bytes, i) => `<span class="seg-pill">Seg ${i + 1}: ${esc(bytes)} B</span>`).join('')}
      </div>
    </div>
    <dl class="packet-kv">
      <div><dt>Reason</dt><dd>${esc(row.reason)}</dd></div>
      <div><dt>Negotiated Group</dt><dd>${esc(row.negotiated_group || 'NONE (DROPPED)')}</dd></div>
      <div><dt>SNI Status</dt><dd>${esc(row.sni_status)}${row.sni ? ` (${esc(row.sni)})` : ''}</dd></div>
      <div><dt>Cut Kind / Offset</dt><dd>${esc(row.cut_kind)} @ ${esc(row.cut_offset)} B (+${esc(row.overflow_bytes)} B)</dd></div>
      <div><dt>Server Flight</dt><dd>${esc(row.server_flight_bytes)} B (${esc(row.server_segs)} segs · IW10=${row.iw10_exceeded ? 'EXCEEDED' : 'ok'})</dd></div>
      <div><dt>Strict / Downgrade</dt><dd>no_fallback=${String(row.strict_no_fallback)} · downgrade=${String(row.downgrade_detected)}</dd></div>
      <div><dt>Netem / RTT</dt><dd>${esc(row.netem_desc)} · ${esc(row.rtt_ms)} ms</dd></div>
      <div><dt>PCAP Proof</dt><dd>${esc(row.pcap_file)}</dd></div>
    </dl>
  `;
}

// ------------------------------------------------------------------ Supporting Built Systems
function renderSupportingBuilt() {
  const grid = document.getElementById('supporting-built-grid');
  if (!grid) return;
  const projects = BUILT_PROJECTS.filter((p) => p.id !== 'pqc-mtu-chaos');

  const yamlPreview = `policies:
  builder:  { send: [reviewer], write: [project], network: false }
  reviewer: { send: [builder] }
swarm:
  budget_tokens: 400000  # harness-enforced, SQLite replay :8642`;

  grid.innerHTML = projects
    .map((proj) => {
      const tone = statusTone(proj.status);
      let extraHtml = '';

      if (proj.id === 'verification-agentic-stack') {
        extraHtml = `
          <div class="stack-two-col">
            <div class="product-stack">
              ${(proj.layers || [])
                .map(
                  (layer) => `
                <div class="product-item">
                  <strong>${esc(layer.label)}</strong>
                  <span>${esc(layer.detail)}</span>
                </div>`
                )
                .join('')}
            </div>
            <div class="stack-side">
              <pre class="code-snippet">${esc(yamlPreview)}</pre>
              ${
                proj.targets
                  ? `<div class="roadmap-targets">
                      <strong>Verification Targets &amp; Compliance</strong>
                      <span>${esc(proj.targets.join(' · '))}${proj.complianceExport ? ` → ${esc(proj.complianceExport)}` : ''}</span>
                    </div>`
                  : ''
              }
            </div>
          </div>
        `;
      } else if (proj.id === 'clinic-receptionist-ai') {
        extraHtml = `
          <div class="stat-pair-list">
            ${(proj.metrics || [])
              .map(
                (m) => `
              <div class="stat-mini">
                <strong>${esc(m.value)}</strong>
                <span>${esc(m.label)}</span>
              </div>`
              )
              .join('')}
          </div>
        `;
      } else if (proj.id === 'stypp-products') {
        extraHtml = `
          <div class="product-stack">
            ${(proj.products || [])
              .map(
                (prod) => `
              <div class="product-item">
                <strong>${esc(prod.name)}</strong>
                <span>${esc(prod.detail)}</span>
              </div>`
              )
              .join('')}
          </div>
          ${proj.url ? `<a class="btn-secondary" style="margin-top:auto" href="${esc(proj.url)}" target="_blank" rel="noopener noreferrer">Visit stypp.in ↗</a>` : ''}
        `;
      }

      const cardClass = proj.id === 'verification-agentic-stack' ? 'built-card built-card--featured' : 'built-card';
      return `
        <article class="${cardClass}">
          <div class="badge-row">
            <span class="status-badge status-badge--${tone}">${esc(proj.status)}</span>
            ${proj.repoPath ? `<span class="mono meta-pill">${esc(proj.repoPath)}</span>` : ''}
          </div>
          <div>
            <h3>${esc(proj.name)}</h3>
            <p class="mono" style="font-size:11px;color:var(--muted);margin-bottom:8px">${esc(proj.subtitle)}</p>
            <p>${esc(proj.summary)}</p>
          </div>
          ${extraHtml}
          <div class="tag-list">
            ${(proj.tags || []).map((t) => `<span class="tag-chip">${esc(t)}</span>`).join('')}
          </div>
        </article>
      `;
    })
    .join('');
}

// ------------------------------------------------------------------ AccuKnox Alignment
function renderAccuKnoxAlignment() {
  const grid = document.getElementById('alignment-grid');
  if (!grid) return;
  grid.innerHTML = ACCUKNOX_ALIGNMENT.map((item) => {
    const tone = statusTone(item.status);
    return `
      <article class="fit-row">
        <div class="fit-row__top">
          <h3>${esc(item.pillar)}</h3>
          <span class="status-badge status-badge--${tone}">${esc(item.status)}</span>
        </div>
        <p>${esc(item.requirement)}</p>
        <div class="fit-evidence">
          <div class="fit-evidence__built"><strong>Built Evidence</strong><span>${esc(item.builtEvidence)}</span></div>
          <div class="fit-evidence__next"><strong>Active Stack</strong><span>${esc(item.roadmapEvidence)}</span></div>
        </div>
      </article>
    `;
  }).join('');
}

// ------------------------------------------------------------------ Profile & Contact
function renderProfileAndContact() {
  const panels = document.getElementById('profile-panels');
  const contact = document.getElementById('contact-panel');

  if (panels) {
    panels.innerHTML = `
      <div class="dossier-block">
        <div class="subhead mono"><span>EDUCATION</span><span class="subhead-tag">2022 – 2026</span></div>
        <ul class="edu-list">
          ${PROFILE.education
            .map(
              (ed) => `
            <li class="edu-item">
              <div>
                <strong>${esc(ed.degree)}</strong>
                <span>${esc(ed.institution)} · ${esc(ed.location)}</span>
              </div>
              <div style="text-align:right">
                <strong class="mono" style="color:var(--cyan)">${esc(ed.score)}</strong>
                <span class="mono">${esc(ed.period)}</span>
              </div>
            </li>`
            )
            .join('')}
        </ul>
      </div>

      <div class="dossier-block">
        <div class="subhead mono"><span>TECHNICAL CAPABILITIES</span><span class="subhead-tag">4 DOMAINS</span></div>
        <div class="skills-matrix">
          ${PROFILE.skills
            .map(
              (grp) => `
            <div class="skill-group">
              <h4 class="mono">${esc(grp.group)}</h4>
              <div class="tag-list">
                ${grp.items.map((sk) => `<span class="tag-chip">${esc(sk)}</span>`).join('')}
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div class="dossier-block">
        <div class="subhead mono"><span>ACHIEVEMENTS &amp; LEADERSHIP</span><span class="subhead-tag">VERIFIED</span></div>
        <ul class="ach-list">
          ${PROFILE.achievements
            .map(
              (a) => `
            <li>
              <strong>${esc(a.title)}</strong> <span class="mono" style="font-size:11px;color:var(--muted)">(${esc(a.org)} · ${esc(a.year)})</span><br>
              <span>${esc(a.detail)}</span>
            </li>`
            )
            .join('')}
        </ul>
      </div>
    `;
  }

  if (contact) {
    contact.innerHTML = `
      <div class="subhead mono"><span>DIRECT CONTACT &amp; LINKS</span><span class="subhead-tag status-emerald">AVAILABLE</span></div>
      <div class="status-chips">
        <span class="status-chip status-chip--emerald">${esc(PROFILE.availability)}</span>
      </div>
      <p style="margin:0;font-size:14px;color:var(--ink-2)">
        Based in ${esc(PROFILE.location)}. Ready to contribute immediately as an AI Security Engineer Trainee across agentic guardrails, AI DLP, eBPF runtime security, and Rust protocol verification.
      </p>
      <div class="contact-btn-row">
        <div class="action-row">
          <span class="mono">${esc(PROFILE.email)}</span>
          <button type="button" class="btn-inline" id="btn-copy-email">Copy Email</button>
        </div>
        <div class="action-row">
          <span class="mono">${esc(PROFILE.phone)}</span>
          <button type="button" class="btn-inline" id="btn-copy-phone">Copy Phone</button>
        </div>
      </div>
      <div class="hero-actions">
        <a class="btn-primary" href="${esc(PROFILE.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a class="btn-secondary" href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a class="btn-secondary" href="${esc(PROFILE.website)}" target="_blank" rel="noopener noreferrer">Stypp.in ↗</a>
        <a class="btn-secondary" href="${esc(PROFILE.targetUrl)}" target="_blank" rel="noopener noreferrer">Role Posting ↗</a>
      </div>
    `;

    document.getElementById('btn-copy-email')?.addEventListener('click', (e) => {
      copyText(PROFILE.email, e.currentTarget, 'Copy Email');
    });
    document.getElementById('btn-copy-phone')?.addEventListener('click', (e) => {
      copyText(PROFILE.phone, e.currentTarget, 'Copy Phone');
    });
  }
}

// ------------------------------------------------------------------ Optional Live API Sync
async function syncLiveReportIfServed() {
  if (location.hostname !== '127.0.0.1' && location.hostname !== 'localhost') return;
  try {
    const res = await fetch('/api/report', { cache: 'no-store' });
    if (!res.ok) return;
    const live = await res.json();
    if (live && Array.isArray(live.results) && live.results.length > 0) {
      const sameTimestamp = live.summary?.generated_at_utc === activeReport.summary?.generated_at_utc;
      const sameLength = live.results.length === (activeReport.results || []).length;
      if (sameTimestamp && sameLength) return;
      activeReport = {
        ...activeReport,
        summary: live.summary || activeReport.summary,
        duckdbQueries: live.duckdb_queries || activeReport.duckdbQueries,
        results: live.results,
      };
      renderPqcKpis(activeReport.summary);
      renderDuckDbQueries(activeReport.duckdbQueries);
      renderMatrixFilters();
      renderMatrixRows();
      renderPacketInspector();
    }
  } catch {
    // Keep bundled CHAOS_REPORT if API isn't reachable
  }
}

// ------------------------------------------------------------------ Boot
function init() {
  enrichHeroFromData();
  renderGuardrails();
  renderPlaneTabs();
  renderPlaneDetail();
  renderPqcKpis(activeReport.summary);
  renderDuckDbQueries(activeReport.duckdbQueries);
  renderMatrixFilters();
  renderMatrixRows();
  renderPacketInspector();
  renderSupportingBuilt();
  renderAccuKnoxAlignment();
  renderProfileAndContact();

  const swarm = swarmBuild({
    crew: CREW_COLORS,
    once: 'session',
    speed: 1,
    trace: true,
    you: true,
    rootMargin: '0px 0px -15% 0px',
  });

  const canvas = document.getElementById('stack-3d');
  const logEl = document.getElementById('scene-work-log');

  if (!swarm.active) {
    seedBaselineWorkLog(logEl);
  } else if (logEl) {
    logEl.innerHTML = '<li class="scene-log-entry"><span class="scene-log-ts">[standby]</span><span class="scene-log-msg">Scroll to Architecture or await agent handoff...</span></li>';
    canvas?.addEventListener(
      'swarm:work',
      () => {
        const standby = logEl.querySelector('[data-standby], .scene-log-entry:first-child');
        if (standby && standby.textContent.includes('standby')) standby.remove();
      },
      { once: true }
    );
  }

  const mountScene = (swarmInstance) => {
    if (stackScene && typeof stackScene.destroy === 'function') {
      stackScene.destroy();
    }
    stackScene = initSecurityStackScene({
      canvas,
      swarm: swarmInstance,
      logEl,
      onPlaneSelect: (planeId) => selectPlane(planeId, false),
    });
    stackScene.setActivePlane(selectedPlaneId);
  };

  mountScene(swarm);
  swarm.start();

  // Controls
  const replayBtns = [
    document.getElementById('btn-replay'),
    document.getElementById('btn-replay-foot'),
  ].filter(Boolean);
  replayBtns.forEach((btn) =>
    btn.addEventListener('click', () => {
      document.documentElement.style.scrollBehavior = 'auto';
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      window.scrollTo(0, 0);
      swarm.replay();
    })
  );

  const fxBtn = document.getElementById('btn-fx-toggle');
  const syncFxButton = () => {
    if (!fxBtn) return;
    const on = swarm.enabled();
    fxBtn.textContent = on ? 'Build FX: On' : 'Build FX: Off';
    fxBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  };
  syncFxButton();
  fxBtn?.addEventListener('click', () => {
    swarm.setEnabled(!swarm.enabled());
    syncFxButton();
  });

  document.getElementById('btn-reset-stack')?.addEventListener('click', () => {
    selectPlane(PLANES[0].id, true);
    if (stackScene && typeof stackScene.resetView === 'function') {
      stackScene.resetView();
    }
  });

  syncLiveReportIfServed();
}

init();
