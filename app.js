import { swarmBuild } from './vendor/swarm-build.js';
import { initSecurityStackScene } from './scene3d.js';
import {
  PROFILE,
  METRICS,
  PLANES,
  GUARDRAILS,
  SECURITY_CAPABILITIES,
  BUILT_PROJECTS,
  TESTSSL_REPORT,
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
  if (s.includes('BUILT') || s.includes('SHIPPED') || s.includes('PASS') || s.includes('VERIFIED') || s === 'OK') {
    return 'emerald';
  }
  if (s.includes('IN PROGRESS') || s.includes('NEXT') || s === 'HIGH' || s === 'CRITICAL') return 'rose';
  if (s.includes('PLANNED') || s.includes('DESIGNED') || s === 'WARN' || s === 'MEDIUM') return 'amber';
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
  const shortNames = ['P1 · TLS', 'P2 · MCP', 'P3 · eBPF', 'P4 · Oracle'];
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
      <strong>Verification Scope</strong>
      <span>${esc(plane.scopeNote)}</span>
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
    { agent: 'renderer', state: 'done', msg: 'tls_wire · 361 TLS + 13 SSLv2 suites decoded' },
    { agent: 'analyst', state: 'done', msg: 'scanner_engine · 70/70 cargo test specs passing' },
    { agent: 'guardrail', state: 'done', msg: 'mcp_guard · YAML tool-call schema boundary armed' },
    { agent: 'eval', state: 'done', msg: 'ebpf_ring · ~/.ssh & .env LSM boundary sealed' },
    { agent: 'planner', state: 'done', msg: 'ro_oracle · :ro verification gates isolated' },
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

// ------------------------------------------------------------------ testssl-rs Explorer
let activeFilter = 'ALL';
let selectedAuditIdx = Math.max(
  0,
  (TESTSSL_REPORT.liveScan.records || []).findIndex((r) => r.id === 'lucky13')
);

function renderTestsslKpis() {
  const kpisEl = document.getElementById('testssl-kpis');
  if (!kpisEl) return;
  const ws = TESTSSL_REPORT.workspaceMetrics;
  const scan = TESTSSL_REPORT.liveScan;
  kpisEl.innerHTML = `
    <div class="kpi-box">
      <strong>${esc(ws.totalLoc.toLocaleString())} LOC</strong>
      <span>${esc(ws.crates.length)} Crates · ${esc(ws.totalFiles)} Rust Files</span>
    </div>
    <div class="kpi-box">
      <strong>${esc(ws.totalTests)} / ${esc(ws.totalTests)}</strong>
      <span>cargo test Specs Passing</span>
    </div>
    <div class="kpi-box">
      <strong>Grade ${esc(scan.rating.grade)} (${esc(scan.rating.overall_score)})</strong>
      <span>Audit: ${esc(scan.target)} (${esc(scan.scan_duration_ms)} ms)</span>
    </div>
    <div class="kpi-box">
      <strong>${esc(scan.total_findings)} Findings</strong>
      <span>18 Vuln Probes · 26 Client Sims</span>
    </div>
  `;
}

function renderLocBreakdown() {
  const rowsEl = document.getElementById('testssl-loc-rows');
  if (!rowsEl) return;
  const ws = TESTSSL_REPORT.workspaceMetrics;
  const totalLoc = ws.totalLoc || 19138;
  const modScale = 2500;

  const crateColors = {
    'tls-scanner': 'cyan',
    'tls-wire': 'emerald',
    'tls-audit-cli': 'amber',
  };

  const crateHtml = ws.crates
    .map((c) => {
      const pct = Math.max(3, Math.min(100, (c.loc / totalLoc) * 100));
      const share = ((c.loc / totalLoc) * 100).toFixed(1);
      const col = crateColors[c.name] || 'cyan';
      return `
        <div class="byte-row">
          <div class="byte-row__meta">
            <span class="byte-row__name">${esc(c.name)} (${esc(c.files)} files)</span>
            <span class="byte-row__sub mono">${esc(c.role)}</span>
          </div>
          <div class="byte-track">
            <div class="byte-bar byte-bar--${col}" data-swarm-bar data-swarm-grow="x" style="width: ${pct.toFixed(2)}%"></div>
          </div>
          <span class="byte-row__val mono">${esc(c.loc.toLocaleString())} (${share}%)</span>
        </div>`;
    })
    .join('');

  const modHtml = ws.topModules
    .slice(0, 5)
    .map((m) => {
      const pct = Math.max(5, Math.min(100, (m.loc / modScale) * 100));
      return `
        <div class="byte-row">
          <div class="byte-row__meta">
            <span class="byte-row__name">${esc(m.label)}</span>
            <span class="byte-row__sub mono">${esc(m.sub)}</span>
          </div>
          <div class="byte-track">
            <div class="byte-bar byte-bar--${esc(m.color)}" data-swarm-bar data-swarm-grow="x" style="width: ${pct.toFixed(2)}%"></div>
          </div>
          <span class="byte-row__val mono">${esc(m.loc.toLocaleString())} LOC</span>
        </div>`;
    })
    .join('');

  rowsEl.innerHTML = `
    <div class="byte-tier-label mono">BY WORKSPACE CRATE (SCALE: ${esc(totalLoc.toLocaleString())} LOC)</div>
    ${crateHtml}
    <div class="byte-tier-label mono">TOP CORE MODULES (SCALE: ${esc(modScale.toLocaleString())} LOC)</div>
    ${modHtml}
  `;
}

function renderCliCommands() {
  const listEl = document.getElementById('cli-commands');
  const cmds = TESTSSL_REPORT.liveScan.cliCommands;
  if (!listEl || !Array.isArray(cmds)) return;
  listEl.innerHTML = cmds
    .map(
      (item, idx) => `
      <div class="sql-card">
        <div class="sql-card__top mono">
          <span>${esc(item.label)}</span>
          <button type="button" class="btn-inline cli-copy-btn" data-cli-idx="${idx}">Copy CLI</button>
        </div>
        <pre>${esc(item.cmd)}</pre>
      </div>`
    )
    .join('');

  listEl.querySelectorAll('.cli-copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = cmds[Number(btn.dataset.cliIdx)]?.cmd || '';
      copyText(cmd, btn, 'Copy CLI');
    });
  });
}

function filterAuditRecords(rows, filterKey) {
  if (filterKey === 'ALERTS') {
    return rows.filter((r) => ['MEDIUM', 'WARN', 'HIGH', 'CRITICAL', 'LOW'].includes(r.severity));
  }
  if (filterKey === 'PROTO_CIPHERS') {
    return rows.filter((r) => ['protocols', 'ciphers', 'pfs', 'server_defaults'].includes(r.section));
  }
  if (filterKey === 'VULNS') {
    return rows.filter((r) => r.section === 'vulnerabilities');
  }
  if (filterKey === 'CERTS_WEB') {
    return rows.filter((r) => ['certificates', 'http_headers', 'dns', 'rating'].includes(r.section));
  }
  if (filterKey === 'CLIENTS') {
    return rows.filter((r) => r.section === 'client_simulation');
  }
  return rows;
}

function renderAuditFilters() {
  const filtersEl = document.getElementById('audit-filters');
  if (!filtersEl) return;
  const rows = TESTSSL_REPORT.liveScan.records || [];
  const defs = [
    { key: 'ALL', label: `All (${rows.length})` },
    { key: 'ALERTS', label: `Alerts / Warn (${filterAuditRecords(rows, 'ALERTS').length})` },
    { key: 'VULNS', label: `Vulns (${filterAuditRecords(rows, 'VULNS').length})` },
    { key: 'PROTO_CIPHERS', label: `Proto / Ciphers (${filterAuditRecords(rows, 'PROTO_CIPHERS').length})` },
    { key: 'CERTS_WEB', label: `Certs / DNS / Grade (${filterAuditRecords(rows, 'CERTS_WEB').length})` },
    { key: 'CLIENTS', label: `Client Sims (${filterAuditRecords(rows, 'CLIENTS').length})` },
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
      const filtered = filterAuditRecords(rows, activeFilter);
      if (filtered.length && !filtered.includes(rows[selectedAuditIdx])) {
        selectedAuditIdx = rows.indexOf(filtered[0]);
      }
      renderAuditFilters();
      renderAuditRows();
      renderProbeInspector();
    });
  });
}

function renderAuditRows() {
  const tbody = document.getElementById('audit-tbody');
  const countEl = document.getElementById('audit-active-count');
  if (!tbody) return;
  const allRows = TESTSSL_REPORT.liveScan.records || [];
  const filtered = filterAuditRecords(allRows, activeFilter);

  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${allRows.length} real testssl-rs findings · click any row to inspect wire mechanism`;
  }

  tbody.innerHTML = filtered
    .map((row) => {
      const globalIdx = allRows.indexOf(row);
      const isSel = globalIdx === selectedAuditIdx;
      return `
        <tr tabindex="0" data-run-idx="${globalIdx}" class="${isSel ? 'is-selected matrix-row-selected' : ''}" aria-selected="${isSel ? 'true' : 'false'}">
          <td class="mono">${String(row.index).padStart(2, '0')}</td>
          <td class="mono">${esc(row.section)}</td>
          <td class="mono">${esc(row.id)}</td>
          <td><span class="verdict-tag verdict-tag--${esc(row.severity)}">${esc(row.severity)}</span></td>
          <td>${esc(row.finding)}</td>
        </tr>`;
    })
    .join('');

  tbody.querySelectorAll('tr').forEach((tr) => {
    const activate = () => {
      selectedAuditIdx = Number(tr.dataset.runIdx);
      renderAuditRows();
      renderProbeInspector();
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

function renderProbeInspector() {
  const panel = document.getElementById('probe-inspector');
  if (!panel) return;
  const rows = TESTSSL_REPORT.liveScan.records || [];
  const row = rows[selectedAuditIdx] || rows[0];
  if (!row) return;
  const scan = TESTSSL_REPORT.liveScan;

  panel.innerHTML = `
    <div class="plane-detail__head">
      <span class="mono meta-pill">FINDING #${String(row.index).padStart(2, '0')} · ${esc(row.section)}</span>
      <span class="verdict-tag verdict-tag--${esc(row.severity)}">${esc(row.severity)}</span>
    </div>
    <h4 style="margin:0;font-family:var(--display);font-size:1.05rem">${esc(row.id)}</h4>
    <p style="margin:0;font-size:13px;color:var(--ink-2)">${esc(row.finding)}</p>
    <dl class="packet-kv">
      <div><dt>Target / IP</dt><dd>${esc(scan.target)}:${esc(scan.port)} (${esc(scan.scanned_ip)})</dd></div>
      <div><dt>Rust Module</dt><dd>${esc(row.module)}</dd></div>
      <div><dt>Probe Mechanism</dt><dd>${esc(row.mechanism)}</dd></div>
      <div><dt>Wire / Parsed Detail</dt><dd>${esc(row.wire_detail)}</dd></div>
      <div><dt>Rating Summary</dt><dd>Grade ${esc(scan.rating.grade)} (${esc(scan.rating.overall_score)}/100) · ${esc(scan.scan_duration_ms)} ms total</dd></div>
      ${row.rtt_ms != null ? `<div><dt>Measured Latency</dt><dd>${esc(row.rtt_ms)} ms</dd></div>` : ''}
    </dl>
  `;
}

// ------------------------------------------------------------------ Supporting Built Systems
function renderSupportingBuilt() {
  const grid = document.getElementById('supporting-built-grid');
  if (!grid) return;
  const projects = BUILT_PROJECTS.filter((p) => p.id !== 'testssl-rs');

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

// ------------------------------------------------------------------ Security Capabilities
function renderSecurityCapabilities() {
  const grid = document.getElementById('alignment-grid');
  if (!grid) return;
  grid.innerHTML = SECURITY_CAPABILITIES.map((item) => {
    const tone = statusTone(item.status);
    return `
      <article class="fit-row">
        <div class="fit-row__top">
          <h3>${esc(item.pillar)}</h3>
          <span class="status-badge status-badge--${tone}">${esc(item.status)}</span>
        </div>
        <p>${esc(item.requirement)}</p>
        <div class="fit-evidence">
          <div class="fit-evidence__built"><strong>Systems Proof</strong><span>${esc(item.systemsProof)}</span></div>
          <div class="fit-evidence__next"><strong>Stack Enforcement</strong><span>${esc(item.stackEnforcement)}</span></div>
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
            .map((ed) => {
              const metaSub = [ed.institution, ed.location].filter(Boolean).join(' · ');
              return `
            <li class="edu-item">
              <div>
                <strong>${esc(ed.degree)}</strong>
                ${metaSub ? `<span>${esc(metaSub)}</span>` : ''}
              </div>
              <div style="text-align:right">
                <strong class="mono" style="color:var(--cyan)">${esc(ed.score)}</strong>
                ${ed.period ? `<span class="mono">${esc(ed.period)}</span>` : ''}
              </div>
            </li>`;
            })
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
        Based in ${esc(PROFILE.location)}. Building Rust TLS auditing tools, agentic AI guardrails, AI DLP systems, and eBPF runtime isolation.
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

// ------------------------------------------------------------------ Boot
function init() {
  enrichHeroFromData();
  renderGuardrails();
  renderPlaneTabs();
  renderPlaneDetail();
  renderTestsslKpis();
  renderLocBreakdown();
  renderCliCommands();
  renderAuditFilters();
  renderAuditRows();
  renderProbeInspector();
  renderSupportingBuilt();
  renderSecurityCapabilities();
  renderProfileAndContact();

  const swarm = swarmBuild({
    crew: CREW_COLORS,
    once: 'always',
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
}

init();
