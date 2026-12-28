// Procedural 3D Security Architecture Canvas for Viraat M Paldar's Portfolio.
// Zero external dependencies: pure Canvas 2D + 3D perspective projection math.

const PLANE_DEFS = [
  {
    id: 'plane-1',
    slug: 'testssl-rs',
    aliases: ['plane-1', 'plane1', '1', 'tls', 'testssl', 'testssl-rs'],
    num: 1,
    code: 'P1',
    shortTitle: 'TLS WIRE',
    title: 'testssl-rs',
    badge: 'SSLv2-TLS 1.3 · 361 SUITES · RUST WIRE',
    y: -1.86,
    w: 2.94,
    d: 1.94,
    h: 0.14,
    primary: '#38bdf8',
    secondary: '#2563eb',
    glow: 'rgba(56, 189, 248, 0.34)',
    fillTop: 'rgba(10, 27, 46, 0.88)',
    fillFront: 'rgba(8, 20, 36, 0.94)',
    fillSide: 'rgba(6, 15, 28, 0.96)',
    tagSide: -1,
    buildStart: 0.02,
    buildEnd: 0.36,
  },
  {
    id: 'plane-2',
    slug: 'mcp-redteam-proxy',
    aliases: ['plane-2', 'plane2', '2', 'mcp', 'mcp-redteam-proxy'],
    num: 2,
    code: 'P2',
    shortTitle: 'MCP PROXY',
    title: 'mcp-redteam-proxy',
    badge: 'L7 YAML GUARDRAIL · RED-TEAM DROP',
    y: -0.62,
    w: 2.86,
    d: 1.88,
    h: 0.14,
    primary: '#a78bfa',
    secondary: '#fb7185',
    glow: 'rgba(167, 139, 250, 0.34)',
    fillTop: 'rgba(25, 16, 44, 0.88)',
    fillFront: 'rgba(19, 12, 34, 0.94)',
    fillSide: 'rgba(14, 9, 27, 0.96)',
    tagSide: 1,
    buildStart: 0.34,
    buildEnd: 0.58,
  },
  {
    id: 'plane-3',
    slug: 'agent-ebpf-sandbox',
    aliases: ['plane-3', 'plane3', '3', 'ebpf', 'agent-ebpf-sandbox'],
    num: 3,
    code: 'P3',
    shortTitle: 'eBPF LSM',
    title: 'agent-ebpf-sandbox',
    badge: 'eBPF / LSM RING · ~/.ssh & .env',
    y: 0.62,
    w: 2.78,
    d: 1.82,
    h: 0.14,
    primary: '#fbbf24',
    secondary: '#f59e0b',
    glow: 'rgba(251, 191, 36, 0.34)',
    fillTop: 'rgba(34, 23, 10, 0.88)',
    fillFront: 'rgba(26, 17, 7, 0.94)',
    fillSide: 'rgba(20, 13, 5, 0.96)',
    tagSide: -1,
    buildStart: 0.56,
    buildEnd: 0.78,
  },
  {
    id: 'plane-4',
    slug: 'verification-harness',
    aliases: ['plane-4', 'plane4', '4', 'oracle', 'verification-harness', 'verification-first-harness'],
    num: 4,
    code: 'P4',
    shortTitle: ':ro ORACLE',
    title: 'Verification Harness',
    badge: ':ro ORACLE · AST CBOM · YAML POLICY',
    y: 1.86,
    w: 2.72,
    d: 1.76,
    h: 0.15,
    primary: '#34d399',
    secondary: '#22d3ee',
    glow: 'rgba(52, 211, 153, 0.36)',
    fillTop: 'rgba(9, 32, 27, 0.90)',
    fillFront: 'rgba(7, 24, 21, 0.95)',
    fillSide: 'rgba(5, 18, 16, 0.97)',
    tagSide: 1,
    buildStart: 0.74,
    buildEnd: 0.94,
  },
];

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a, b, t) => a + (b - a) * t;
const ramp = (a, b, x) => clamp((x - a) / (b - a), 0, 1);
const easeOut = (t) => 1 - (1 - clamp(t, 0, 1)) ** 3;
const easeInOut = (t) => {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 2 * x * x : 1 - ((-2 * x + 2) ** 2) / 2;
};

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean.length === 3 ? clean.replace(/(.)/g, '$1$1') : clean, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function pointInPoly(px, py, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].x;
    const yi = pts[i].y;
    const xj = pts[j].x;
    const yj = pts[j].y;
    const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

function resolvePlaneId(input) {
  if (input == null) return null;
  const key = String(input).trim().toLowerCase();
  const match = PLANE_DEFS.find(
    (p) => p.id.toLowerCase() === key || p.aliases.includes(key)
  );
  return match ? match.id : null;
}

/**
 * Initializes the zero-dependency 3D procedural security stack canvas.
 * @param {object} opts
 * @param {HTMLCanvasElement} opts.canvas
 * @param {object} [opts.swarm]
 * @param {(planeId: string) => void} [opts.onPlaneSelect]
 * @param {HTMLElement | null} [opts.logEl]
 */
export function initSecurityStackScene({ canvas, swarm, onPlaneSelect, logEl } = {}) {
  if (!canvas || typeof canvas.getContext !== 'function') {
    return {
      setActivePlane() {},
      destroy() {},
    };
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      setActivePlane() {},
      destroy() {},
    };
  }

  const prefersReducedMotion =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  let build = document.documentElement.classList.contains('swarm-js') ? 0 : 1;
  let phase = build >= 1 ? 'ready' : 'geometry';
  let gotSceneEvent = false;
  let activePlaneId = null;
  let hoveredPlaneId = null;
  let destroyed = false;
  let readySent = false;

  // Camera state
  const DEFAULT_YAW = -0.58;
  const DEFAULT_PITCH = 0.44;
  let yaw = DEFAULT_YAW;
  let pitch = DEFAULT_PITCH;
  let velYaw = 0;
  let velPitch = 0;
  let userInteracted = false;

  // Viewport sizing state (CSS pixels)
  let cssW = 0;
  let cssH = 0;
  let dpr = 1;

  // Hit-testing cache populated every rendered frame in front-to-back order
  let hitTargets = [];

  // Timing state
  let animClock = 0;
  let lastFrameMs = performance.now();
  let rafId = 0;
  const sceneStartMs = Date.now();

  // Pointer drag tracking
  let dragging = false;
  let dragPointerId = null;
  let downX = 0;
  let downY = 0;
  let lastX = 0;
  let lastY = 0;
  let dragDist = 0;

  // Keep vertical page scrolling responsive on touch screens while allowing horizontal orbit drag
  canvas.style.touchAction = 'pan-y';
  canvas.style.cursor = 'grab';

  function updateSize() {
    if (destroyed) return;
    const rect = canvas.getBoundingClientRect();
    const nextW = Math.max(0, Math.round(rect.width));
    const nextH = Math.max(0, Math.round(rect.height));
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    if (nextW === cssW && nextH === cssH && nextDpr === dpr) return;
    cssW = nextW;
    cssH = nextH;
    dpr = nextDpr;
    if (cssW > 0 && cssH > 0) {
      const targetW = Math.round(cssW * dpr);
      const targetH = Math.round(cssH * dpr);
      if (canvas.width !== targetW) canvas.width = targetW;
      if (canvas.height !== targetH) canvas.height = targetH;
    }
  }

  // Projection transform: right-handed world space (+Y up) -> CSS canvas pixels
  function getCameraBasis() {
    const idleYaw = !userInteracted && !prefersReducedMotion ? Math.sin(animClock * 0.35) * 0.045 : 0;
    const cy = Math.cos(yaw + idleYaw);
    const sy = Math.sin(yaw + idleYaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const camDist = 13.5;
    const fov = 13.5;
    const baseScale = Math.min(cssW * 0.195, cssH * 0.188);
    const centerX = cssW * 0.5;
    const centerY = cssH * 0.525;
    return { cy, sy, cp, sp, camDist, fov, baseScale, centerX, centerY };
  }

  function projectPointWith(b, wx, wy, wz) {
    const x1 = wx * b.cy + wz * b.sy;
    const z1 = -wx * b.sy + wz * b.cy;
    const y1 = wy;
    const vx = x1;
    const vy = y1 * b.cp - z1 * b.sp;
    const vz = y1 * b.sp + z1 * b.cp;
    const dist = b.camDist - vz;
    if (dist <= 0.6) return null;
    const k = b.fov / dist;
    return {
      x: b.centerX + vx * k * b.baseScale,
      y: b.centerY - vy * k * b.baseScale,
      vz,
      k,
    };
  }

  function projectToViewport(wx, wy, wz) {
    if (cssW < 2 || cssH < 2) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return null;
    if (rect.bottom < -40 || rect.top > window.innerHeight + 40) return null;
    const basis = getCameraBasis();
    const pt = projectPointWith(basis, wx, wy, wz);
    if (!pt) return null;
    if (pt.x < -36 || pt.x > cssW + 36 || pt.y < -36 || pt.y > cssH + 36) return null;
    const vx = rect.left + pt.x;
    const vy = rect.top + pt.y;
    if (vx < -40 || vx > window.innerWidth + 40 || vy < -40 || vy > window.innerHeight + 40) {
      return null;
    }
    return { x: vx, y: vy };
  }

  // World coordinates of the 5 swarm-build anchor sites (tracking live assembly)
  function sitePointTlsWire() {
    const p1 = PLANE_DEFS[0];
    const localBuild = ramp(p1.buildStart, p1.buildEnd, build);
    const wireBuild = easeInOut(ramp(0.05, 0.55, localBuild));
    const wx = lerp(-1.22, 0.12, wireBuild);
    return projectToViewport(wx, p1.y + p1.h * 0.5 + 0.03, 0.12);
  }

  function sitePointScannerEngine() {
    const p1 = PLANE_DEFS[0];
    const localBuild = ramp(p1.buildStart, p1.buildEnd, build);
    const t = easeOut(ramp(0.40, 0.92, localBuild));
    return projectToViewport(0.14, p1.y + p1.h * 0.5 + 0.24 * t + 0.02, 0.16);
  }

  function sitePointMcpGuard() {
    const p2 = PLANE_DEFS[1];
    const localBuild = ramp(p2.buildStart, p2.buildEnd, build);
    const t = easeOut(ramp(0.12, 0.82, localBuild));
    return projectToViewport(0.0, p2.y + p2.h * 0.5 + 0.21 * t + 0.02, -0.04);
  }

  function sitePointEbpfRing() {
    const p3 = PLANE_DEFS[2];
    const localBuild = ramp(p3.buildStart, p3.buildEnd, build);
    const ringSweep = easeInOut(ramp(0.24, 0.94, localBuild));
    const angle = ringSweep < 0.99 ? 0.3 + Math.PI * 2 * ringSweep : 0.3;
    const r = 0.78;
    return projectToViewport(Math.cos(angle) * r, p3.y + p3.h * 0.5 + 0.07, Math.sin(angle) * r);
  }

  function sitePointRoOracle() {
    const p4 = PLANE_DEFS[3];
    const localBuild = ramp(p4.buildStart, p4.buildEnd, build);
    const oracleBuild = easeOut(ramp(0.35, 0.96, localBuild));
    return projectToViewport(0.48, p4.y + p4.h * 0.5 + 0.30 * oracleBuild + 0.04, -0.06);
  }

  // Register 5 swarm-build anchor sites if swarm instance is supplied
  if (swarm && typeof swarm.anchor === 'function') {
    swarm.anchor('tls_wire', sitePointTlsWire, {
      at: 0.12,
      by: 'renderer',
      hold: 0.75,
      glyph: 'cross',
      say: 'framing raw SSLv2–TLS 1.3 ClientHello',
      doing: 'framing raw SSLv2–TLS 1.3 ClientHello',
      on: canvas,
    });
    swarm.anchor('scanner_engine', sitePointScannerEngine, {
      at: 0.30,
      by: 'analyst',
      hold: 0.75,
      glyph: 'ew',
      say: 'auditing 361 cipher suites & SCSV',
      doing: 'auditing 361 cipher suites & SCSV',
      on: canvas,
    });
    swarm.anchor('mcp_guard', sitePointMcpGuard, {
      at: 0.50,
      by: 'guardrail',
      hold: 0.75,
      glyph: 'pen',
      say: 'arming YAML tool-call policy',
      doing: 'arming YAML tool-call policy',
      on: canvas,
    });
    swarm.anchor('ebpf_ring', sitePointEbpfRing, {
      at: 0.70,
      by: 'eval',
      hold: 0.75,
      glyph: 'cross',
      say: 'sealing ~/.ssh & .env boundary',
      doing: 'sealing ~/.ssh & .env boundary',
      on: canvas,
    });
    swarm.anchor('ro_oracle', sitePointRoOracle, {
      at: 0.88,
      by: 'planner',
      hold: 0.7,
      glyph: 'arrow',
      say: 'locking :ro verification gate',
      doing: 'locking :ro verification gate',
      on: canvas,
    });
  }

  // swarm:scene progress listener + 6.5s non-blank safety fallback
  const onSwarmScene = (e) => {
    gotSceneEvent = true;
    const d = (e && e.detail) || {};
    if (typeof d.progress === 'number' && Number.isFinite(d.progress)) {
      build = clamp(d.progress, 0, 1);
    }
    if (d.phase) phase = String(d.phase);
    if (phase === 'ready' || build >= 1) {
      build = 1;
      phase = 'ready';
    }
  };
  canvas.addEventListener('swarm:scene', onSwarmScene);

  const fallbackTimer = setTimeout(() => {
    if (!destroyed && !gotSceneEvent) {
      build = 1;
      phase = 'ready';
    }
  }, 6500);

  // swarm:work listener appending timestamped build lines to logEl
  const onSwarmWork = (e) => {
    if (!logEl || destroyed) return;
    const d = (e && e.detail) || {};
    const site = d.site || 'scene';
    const agent = d.agent || 'agent';
    const workPhase = d.phase === 'done' ? 'done' : 'start';
    const doing = d.doing ? String(d.doing) : '';
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const elapsed = ((Date.now() - sceneStartMs) / 1000).toFixed(1);
    const tag = workPhase === 'done' ? '✓' : '▸';
    const msg = workPhase === 'done' ? `${site} verified` : doing ? `${site} — ${doing}` : site;

    const item = document.createElement(
      logEl.tagName === 'OL' || logEl.tagName === 'UL' ? 'li' : 'div'
    );
    item.className = `scene-log-entry scene-log-entry--${workPhase}`;

    const tsSpan = document.createElement('span');
    tsSpan.className = 'wl-ts scene-log-ts';
    tsSpan.style.opacity = '0.68';
    tsSpan.style.flexShrink = '0';
    tsSpan.textContent = `${hh}:${mm}:${ss}`;

    const agSpan = document.createElement('span');
    agSpan.className = 'wl-agent scene-log-agent';
    agSpan.textContent = `${agent} ${tag}`;

    const msgSpan = document.createElement('span');
    msgSpan.className = 'wl-msg scene-log-msg';
    msgSpan.textContent = `${msg} (+${elapsed}s)`;

    item.append(tsSpan, agSpan, msgSpan);
    logEl.appendChild(item);

    while (logEl.children.length > 40) {
      logEl.removeChild(logEl.firstElementChild);
    }
    logEl.scrollTop = logEl.scrollHeight;
  };
  canvas.addEventListener('swarm:work', onSwarmWork);

  // 3D Geometry Drawing Helpers
  function drawPoly(pts, fill, stroke, lineWidth = 1) {
    if (!pts || pts.length < 3 || pts.some((p) => !p)) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  function drawLine3D(b, p0, p1, color, width = 1.4, dash = null) {
    const a = projectPointWith(b, p0[0], p0[1], p0[2]);
    const c = projectPointWith(b, p1[0], p1[1], p1[2]);
    if (!a || !c) return;
    ctx.save();
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(c.x, c.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
  }

  // Draws an axis-aligned 3D prism with painter-sorted visible faces
  function drawBox3D(b, cx, cy, cz, sx, sy, sz, colors, wireProgress = 1) {
    const hx = sx * 0.5;
    const hy = sy * 0.5;
    const hz = sz * 0.5;
    const corners = [
      projectPointWith(b, cx - hx, cy - hy, cz - hz), // 0: L B Back
      projectPointWith(b, cx + hx, cy - hy, cz - hz), // 1: R B Back
      projectPointWith(b, cx + hx, cy - hy, cz + hz), // 2: R B Front
      projectPointWith(b, cx - hx, cy - hy, cz + hz), // 3: L B Front
      projectPointWith(b, cx - hx, cy + hy, cz - hz), // 4: L T Back
      projectPointWith(b, cx + hx, cy + hy, cz - hz), // 5: R T Back
      projectPointWith(b, cx + hx, cy + hy, cz + hz), // 6: R T Front
      projectPointWith(b, cx - hx, cy + hy, cz + hz), // 7: L T Front
    ];
    if (corners.some((p) => !p)) return [];

    // Face definitions (vertex indices, color key, outward local normal)
    const faces = [
      { idx: [4, 5, 6, 7], role: 'top', fill: colors.top, stroke: colors.strokeTop },
      { idx: [3, 2, 6, 7], role: 'front', fill: colors.front, stroke: colors.strokeSide },
      { idx: [0, 1, 5, 4], role: 'back', fill: colors.side, stroke: colors.strokeSide },
      { idx: [1, 2, 6, 5], role: 'right', fill: colors.side, stroke: colors.strokeSide },
      { idx: [0, 3, 7, 4], role: 'left', fill: colors.side, stroke: colors.strokeSide },
    ];

    // Sort back-to-front by average view-space Z; cull rear-facing sides except top
    const ordered = faces
      .map((f) => {
        const pts = f.idx.map((i) => corners[i]);
        const vz = (pts[0].vz + pts[1].vz + pts[2].vz + pts[3].vz) * 0.25;
        return { ...f, pts, vz };
      })
      .sort((a, z) => a.vz - z.vz);

    const renderedPolys = [];
    const fillAlpha = ramp(0.22, 0.72, wireProgress);

    for (const f of ordered) {
      // Skip back-most 2 side walls using centroid vz check vs box center
      if (f.role !== 'top') {
        const p0 = f.pts[0];
        const p1 = f.pts[1];
        const p2 = f.pts[2];
        // Simple screen-space check: only draw sides closer than the opposing side
        const opp = ordered.find(
          (o) =>
            (f.role === 'front' && o.role === 'back') ||
            (f.role === 'back' && o.role === 'front') ||
            (f.role === 'left' && o.role === 'right') ||
            (f.role === 'right' && o.role === 'left')
        );
        if (opp && f.vz < opp.vz) continue;
        // Skip degenerate slivers
        if (Math.abs((p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x)) < 0.5) {
          continue;
        }
      }
      ctx.save();
      if (fillAlpha > 0.02) {
        ctx.globalAlpha *= fillAlpha;
        drawPoly(f.pts, f.fill, null);
      }
      ctx.restore();
      drawPoly(f.pts, null, f.stroke, colors.lineWidth || 1.2);
      renderedPolys.push({ pts: f.pts, vz: f.vz });
    }
    return renderedPolys;
  }

  function drawGlowingNode(b, wx, wy, wz, color, radiusPx = 4.2, alpha = 1) {
    const p = projectPointWith(b, wx, wy, wz);
    if (!p) return null;
    const r = radiusPx * clamp(p.k, 0.75, 1.35);
    ctx.save();
    ctx.globalAlpha *= alpha;
    const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3.1);
    grad.addColorStop(0, hexToRgba(color, 0.95));
    grad.addColorStop(0.45, hexToRgba(color, 0.35));
    grad.addColorStop(1, hexToRgba(color, 0));
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r * 3.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(p.x, p.y, r * 0.65, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return p;
  }

  function drawPacketSprite(b, wx, wy, wz, color, label, size = 5.2, alpha = 1, labelPlacement = 'right') {
    const p = projectPointWith(b, wx, wy, wz);
    if (!p) return null;
    const s = size * clamp(p.k, 0.75, 1.35);
    ctx.save();
    ctx.globalAlpha *= alpha;
    // Soft halo
    ctx.fillStyle = hexToRgba(color, 0.24);
    ctx.beginPath();
    ctx.arc(p.x, p.y, s * 2.1, 0, Math.PI * 2);
    ctx.fill();
    // Core diamond/pill
    ctx.fillStyle = color;
    ctx.strokeStyle = '#070a0f';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - s);
    ctx.lineTo(p.x + s * 1.15, p.y);
    ctx.lineTo(p.x, p.y + s);
    ctx.lineTo(p.x - s * 1.15, p.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (label) {
      ctx.font = '600 9.5px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
      const tw = ctx.measureText(label).width;
      let bx = p.x + s * 1.4;
      let by = p.y - 8;
      if (labelPlacement === 'top-right') {
        bx = p.x + s * 1.2;
        by = p.y - 22;
      } else if (labelPlacement === 'bottom-left') {
        bx = p.x - s * 1.2 - tw;
        by = p.y + 7;
      } else if (labelPlacement === 'left') {
        bx = p.x - s * 1.4 - tw;
        by = p.y - 8;
      }
      ctx.fillStyle = 'rgba(7, 10, 15, 0.86)';
      drawRoundedRectPath(ctx, bx - 4, by - 2, tw + 8, 14, 3);
      ctx.fill();
      ctx.strokeStyle = hexToRgba(color, 0.55);
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, bx, by + 5);
    }
    ctx.restore();
    return p;
  }

  function drawRippleRing3D(b, cx, cy, cz, radius, color, alpha, lineW = 1.6) {
    if (alpha <= 0.01) return;
    const segs = 28;
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const pt = projectPointWith(b, cx + Math.cos(a) * radius, cy, cz + Math.sin(a) * radius);
      if (pt) pts.push(pt);
    }
    if (pts.length < 3) return;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.strokeStyle = color;
    ctx.lineWidth = lineW;
    ctx.stroke();
    ctx.restore();
  }

  function drawBaseFloorGrid(b, alpha) {
    if (alpha <= 0.02) return;
    const yFloor = -2.36;
    const span = 1.9;
    const step = 0.38;
    ctx.save();
    ctx.globalAlpha *= alpha;
    for (let v = -span; v <= span + 0.01; v += step) {
      drawLine3D(b, [-span, yFloor, v], [span, yFloor, v], 'rgba(56, 189, 248, 0.10)', 1);
      drawLine3D(b, [v, yFloor, -span], [v, yFloor, span], 'rgba(56, 189, 248, 0.10)', 1);
    }
    drawRippleRing3D(b, 0, yFloor, 0, 1.72, 'rgba(56, 189, 248, 0.20)', 0.7, 1);
    ctx.restore();
  }

  // Draws the 4 corner structural pillars + vertical telemetry bus segments between plane[i] and plane[i+1]
  function drawInterPlaneSegment(b, lowPlane, highPlane, segIdx, segBuild, telemetryAlpha) {
    if (segBuild <= 0.02) return;
    const y0 = lowPlane.y + lowPlane.h * 0.5;
    const y1 = lerp(y0, highPlane.y - highPlane.h * 0.5, easeOut(segBuild));
    const corners = [
      [-1.18, -0.74],
      [1.18, -0.74],
      [1.18, 0.74],
      [-1.18, 0.74],
    ];
    const items = corners.map(([cx, cz]) => {
      const p = projectPointWith(b, cx, (y0 + y1) * 0.5, cz);
      return { cx, cz, vz: p ? p.vz : 0 };
    });
    items.sort((a, z) => a.vz - z.vz);

    for (const c of items) {
      drawLine3D(b, [c.cx, y0, c.cz], [c.cx, y1, c.cz], 'rgba(148, 163, 184, 0.28)', 1.5);
      drawGlowingNode(b, c.cx, y0, c.cz, lowPlane.primary, 2.2, 0.6 * segBuild);
      if (segBuild > 0.92) {
        drawGlowingNode(b, c.cx, y1, c.cz, highPlane.primary, 2.2, 0.6 * segBuild);
      }
    }

    // Vertical telemetry bus rails (uplink :ro verification lane & downlink attestation lane)
    if (telemetryAlpha > 0.03) {
      const tEnd = lerp(y0, highPlane.y - highPlane.h * 0.5, telemetryAlpha);
      // Uplink spine (front-right trusted channel)
      drawLine3D(b, [0.86, y0, -0.38], [0.86, tEnd, -0.38], 'rgba(52, 211, 153, 0.42)', 1.8, [4, 4]);
      // Downlink :ro attestation rail (back-left)
      drawLine3D(b, [-0.86, y0, -0.40], [-0.86, tEnd, -0.40], 'rgba(34, 211, 238, 0.34)', 1.4, [3, 5]);
    }

    // Animated inter-plane packets inside this vertical gap
    if (telemetryAlpha > 0.45 && segBuild > 0.95) {
      const t = prefersReducedMotion ? 0.42 : animClock;
      // Clean TLS / Verified token ascending along uplink spine (Plane 1 -> Plane 4)
      const upCycle = (t * 0.32 + segIdx * 0.14) % 1;
      const pyUp = lerp(y0 + 0.04, highPlane.y - highPlane.h * 0.5 - 0.04, upCycle);
      const upColor = segIdx === 0 ? '#38bdf8' : segIdx === 1 ? '#a78bfa' : '#34d399';
      const upTag = segIdx === 2 ? ':ro PASS' : segIdx === 0 ? 'TLS 1.3' : '';
      drawPacketSprite(b, 0.86, pyUp, -0.38, upColor, upTag, 4.4, telemetryAlpha);

      // Top-to-bottom :ro attestation wave descending Plane 4 -> Plane 1
      const dnCycle = (t * 0.26 + (2 - segIdx) * 0.22) % 1;
      const pyDn = lerp(highPlane.y - highPlane.h * 0.5 - 0.04, y0 + 0.04, dnCycle);
      const dnTag = segIdx === 2 ? 'ATTEST' : '';
      drawPacketSprite(b, -0.86, pyDn, -0.40, '#22d3ee', dnTag, 3.6, telemetryAlpha * 0.88);
    }
  }

  // Draws Plane 1 surface details: raw TLS ClientHello wire, tls-wire TLV prism, and SCSV/cipher probes
  function drawPlane1Details(b, p, localBuild, dimAlpha, telemetryAlpha) {
    const yTop = p.y + p.h * 0.5 + 0.012;
    const wireBuild = easeInOut(ramp(0.05, 0.55, localBuild));
    const parserBuild = easeOut(ramp(0.40, 0.92, localBuild));
    const wireEnd = lerp(-1.22, 1.22, wireBuild);

    // Dual TLS handshake wire tracks
    drawLine3D(b, [-1.22, yTop, 0.12], [wireEnd, yTop, 0.12], hexToRgba('#38bdf8', 0.85 * dimAlpha), 2.2);
    drawLine3D(b, [-1.22, yTop, 0.42], [wireEnd, yTop, 0.42], hexToRgba('#fb7185', 0.40 * dimAlpha), 1.3, [4, 4]);

    // Wire framing chevron markers
    if (wireBuild > 0.35) {
      drawLine3D(b, [-0.50, yTop, -0.04], [-0.34, yTop, 0.12], hexToRgba('#7dd3fc', 0.7 * dimAlpha), 1.4);
      drawLine3D(b, [-0.50, yTop, 0.28], [-0.34, yTop, 0.12], hexToRgba('#7dd3fc', 0.7 * dimAlpha), 1.4);
    }

    // Rust tls-wire TLV Parser & ServerFlight Prism straddling the wire
    if (parserBuild > 0.05) {
      const boxH = 0.24 * parserBuild;
      const parserPolys = drawBox3D(
        b,
        0.14,
        yTop + boxH * 0.5,
        0.16,
        0.50,
        boxH,
        0.64,
        {
          top: 'rgba(14, 116, 144, 0.85)',
          front: 'rgba(8, 51, 68, 0.92)',
          side: 'rgba(6, 36, 52, 0.95)',
          strokeTop: hexToRgba('#38bdf8', 0.95 * dimAlpha),
          strokeSide: hexToRgba('#0284c7', 0.75 * dimAlpha),
          lineWidth: 1.25,
        },
        localBuild
      );
      for (const poly of parserPolys) hitTargets.unshift({ planeId: p.id, pts: poly.pts });
      drawGlowingNode(b, 0.14, yTop + boxH + 0.02, 0.16, '#38bdf8', 3.4, dimAlpha * parserBuild);
    }

    // Animated raw ClientHello & ServerHello TLV frames crossing Plane 1
    if (telemetryAlpha > 0.15 && parserBuild > 0.8) {
      const t = prefersReducedMotion ? 0.36 : animClock * 0.42;
      const cycle = t % 1;
      const leadX = lerp(-1.04, 0.86, cycle);
      const splitGap = cycle > 0.34 ? 0.34 : 0.20;
      const tailX = leadX - splitGap;

      // Primary ClientHello + ServerFlight TLV verification pulse
      drawPacketSprite(b, leadX, yTop + 0.05, 0.12, '#38bdf8', 'TLS 1.3 CH', 4.6, telemetryAlpha * dimAlpha, 'top-right');
      drawPacketSprite(b, tailX, yTop + 0.05, 0.12, '#7dd3fc', 'TLV', 3.5, telemetryAlpha * dimAlpha, 'bottom-left');

      // Scanner verification ripple when record passes parser prism at x=0.14
      if (Math.abs(leadX - 0.14) < 0.22) {
        drawRippleRing3D(b, 0.14, yTop + 0.14, 0.12, 0.25, '#34d399', 0.75 * telemetryAlpha, 1.5);
      }

      // Secondary downgrade / weak legacy probe rejected cleanly on parallel track (z=0.42)
      const dropPhase = (t + 0.52) % 1;
      if (dropPhase < 0.58) {
        const dx = lerp(-1.18, 0.02, dropPhase / 0.58);
        drawPacketSprite(b, dx, yTop + 0.04, 0.42, '#fb7185', dropPhase > 0.45 ? 'ALERT 86' : 'SCSV TEST', 3.6, telemetryAlpha * dimAlpha);
      } else {
        const burst = (dropPhase - 0.58) / 0.42;
        drawRippleRing3D(b, 0.04, yTop + 0.04, 0.42, 0.06 + burst * 0.26, '#fb7185', (1 - burst) * 0.85 * telemetryAlpha, 1.6);
      }
    }
  }

  // Draws Plane 2 surface details: L7 YAML guardrail louvers + intercepted prompt-injection pulse
  function drawPlane2Details(b, p, localBuild, dimAlpha, telemetryAlpha) {
    const yTop = p.y + p.h * 0.5 + 0.012;
    const louverBuild = easeOut(ramp(0.12, 0.82, localBuild));

    // Three L7 YAML guardrail louver fins
    if (louverBuild > 0.05) {
      const finH = 0.21 * louverBuild;
      const finOffsets = [-0.24, 0.0, 0.24];
      for (const fx of finOffsets) {
        const finPolys = drawBox3D(
          b,
          fx,
          yTop + finH * 0.5,
          -0.04,
          0.08,
          finH,
          1.02 * louverBuild,
          {
            top: 'rgba(139, 92, 246, 0.72)',
            front: 'rgba(76, 29, 149, 0.85)',
            side: 'rgba(59, 7, 100, 0.90)',
            strokeTop: hexToRgba('#a78bfa', 0.92 * dimAlpha),
            strokeSide: hexToRgba('#8b5cf6', 0.7 * dimAlpha),
            lineWidth: 1.1,
          },
          localBuild
        );
        for (const poly of finPolys) hitTargets.unshift({ planeId: p.id, pts: poly.pts });
      }
      // Red-team quarantine drop sink on front-left wing
      const sinkPolys = drawBox3D(
        b,
        -0.82,
        yTop + 0.03,
        0.44,
        0.52,
        0.05,
        0.42,
        {
          top: 'rgba(136, 19, 55, 0.75)',
          front: 'rgba(76, 5, 25, 0.90)',
          side: 'rgba(76, 5, 25, 0.90)',
          strokeTop: hexToRgba('#fb7185', 0.9 * dimAlpha),
          strokeSide: hexToRgba('#f43f5e', 0.7 * dimAlpha),
          lineWidth: 1.1,
        },
        localBuild
      );
      for (const poly of sinkPolys) hitTargets.unshift({ planeId: p.id, pts: poly.pts });
      drawLine3D(b, [-0.12, yTop + 0.03, 0.20], [-0.78, yTop + 0.04, 0.44], hexToRgba('#fb7185', 0.45 * dimAlpha), 1.3, [3, 3]);
    }

    // Intercepted prompt-injection pulse stopped at Plane 2 YAML guardrail
    if (telemetryAlpha > 0.15 && louverBuild > 0.8) {
      const t = prefersReducedMotion ? 0.48 : animClock * 0.48;
      const cyc = t % 1;
      if (cyc < 0.54) {
        const px = lerp(-1.16, -0.14, cyc / 0.54);
        drawPacketSprite(b, px, yTop + 0.09, 0.20, '#fb7185', 'INJECT', 4.4, telemetryAlpha * dimAlpha);
      } else {
        // Blocked shield ripple + deflection into quarantine sink
        const d = (cyc - 0.54) / 0.46;
        const qx = lerp(-0.14, -0.82, easeOut(d));
        const qz = lerp(0.20, 0.44, easeOut(d));
        drawRippleRing3D(b, -0.12, yTop + 0.10, 0.20, 0.08 + d * 0.30, '#fb7185', (1 - d) * 0.9 * telemetryAlpha, 1.8);
        drawPacketSprite(b, qx, yTop + 0.08, qz, '#fb7185', d < 0.65 ? 'BLOCKED' : '', 3.6 * (1 - d * 0.5), (1 - d * 0.7) * telemetryAlpha * dimAlpha);
      }

      // Validated clean MCP tool-call pulse gliding past back lane -> uplink
      const okCyc = (t + 0.35) % 1;
      const ox = lerp(-1.08, 0.86, okCyc);
      drawPacketSprite(b, ox, yTop + 0.06, -0.38, '#a78bfa', okCyc > 0.45 && okCyc < 0.7 ? 'YAML OK' : '', 3.6, telemetryAlpha * dimAlpha);
    }
  }

  // Draws Plane 3 surface details: eBPF/LSM boundary ring protecting ~/.ssh & .env + blocked .ssh read pulse
  function drawPlane3Details(b, p, localBuild, dimAlpha, telemetryAlpha) {
    const yTop = p.y + p.h * 0.5 + 0.012;
    const vaultBuild = easeOut(ramp(0.08, 0.55, localBuild));
    const ringSweep = easeInOut(ramp(0.24, 0.94, localBuild));

    // Inner protected credential enclaves (~/.ssh and .env)
    if (vaultBuild > 0.05) {
      const vh = 0.20 * vaultBuild;
      const sshPolys = drawBox3D(
        b,
        -0.20,
        yTop + vh * 0.5,
        0.04,
        0.32,
        vh,
        0.32,
        {
          top: 'rgba(180, 83, 9, 0.80)',
          front: 'rgba(120, 53, 15, 0.92)',
          side: 'rgba(92, 40, 12, 0.94)',
          strokeTop: hexToRgba('#fcd34d', 0.95 * dimAlpha),
          strokeSide: hexToRgba('#f59e0b', 0.8 * dimAlpha),
          lineWidth: 1.2,
        },
        localBuild
      );
      const envPolys = drawBox3D(
        b,
        0.22,
        yTop + vh * 0.44,
        -0.05,
        0.30,
        vh * 0.88,
        0.30,
        {
          top: 'rgba(180, 83, 9, 0.76)',
          front: 'rgba(120, 53, 15, 0.90)',
          side: 'rgba(92, 40, 12, 0.92)',
          strokeTop: hexToRgba('#fbbf24', 0.92 * dimAlpha),
          strokeSide: hexToRgba('#d97706', 0.75 * dimAlpha),
          lineWidth: 1.15,
        },
        localBuild
      );
      for (const poly of sshPolys) hitTargets.unshift({ planeId: p.id, pts: poly.pts });
      for (const poly of envPolys) hitTargets.unshift({ planeId: p.id, pts: poly.pts });
      const sshPt = projectPointWith(b, -0.20, yTop + vh + 0.08, 0.04);
      const envPt = projectPointWith(b, 0.22, yTop + vh + 0.07, -0.05);
      ctx.save();
      ctx.globalAlpha *= dimAlpha * vaultBuild;
      ctx.font = '600 9px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = '#fde68a';
      ctx.textAlign = 'center';
      if (sshPt) ctx.fillText('~/.ssh', sshPt.x, sshPt.y);
      if (envPt) ctx.fillText('.env', envPt.x, envPt.y);
      ctx.restore();
    }

    // Concentric Amber eBPF/LSM Boundary Ring + 8 LSM syscall hook pins
    if (ringSweep > 0.02) {
      const segs = 40;
      const maxAngle = Math.PI * 2 * ringSweep;
      const rotOffset = prefersReducedMotion ? 0 : animClock * 0.25;
      const rOuter = 0.78;
      const rInner = 0.66;

      const traceArc = (radius, yOff, stroke, width) => {
        const pts = [];
        const steps = Math.max(4, Math.round(segs * ringSweep));
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * maxAngle + 0.3;
          const pt = projectPointWith(b, Math.cos(a) * radius, yTop + yOff, Math.sin(a) * radius);
          if (pt) pts.push(pt);
        }
        if (pts.length < 2) return;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.stroke();
      };

      ctx.save();
      ctx.globalAlpha *= dimAlpha;
      traceArc(rOuter, 0.06, hexToRgba('#fbbf24', 0.26), 5.5);
      traceArc(rOuter, 0.06, hexToRgba('#fbbf24', 0.96), 1.9);
      traceArc(rInner, 0.03, hexToRgba('#f59e0b', 0.55), 1.1);
      ctx.restore();

      const hooks = 8;
      for (let i = 0; i < hooks; i++) {
        const a = (i / hooks) * Math.PI * 2 + rotOffset;
        if ((i / hooks) <= ringSweep) {
          drawGlowingNode(b, Math.cos(a) * rOuter, yTop + 0.07, Math.sin(a) * rOuter, '#fbbf24', 2.6, dimAlpha);
        }
      }
    }

    // Blocked ~/.ssh read pulse deflected at the eBPF/LSM boundary ring
    if (telemetryAlpha > 0.15 && ringSweep > 0.88) {
      const t = prefersReducedMotion ? 0.52 : animClock * 0.44;
      const cyc = t % 1;
      const impactX = 0.64;
      const impactZ = -0.44;
      if (cyc < 0.48) {
        // Incoming probe toward ~/.ssh core
        const k = cyc / 0.48;
        const px = lerp(1.24, impactX, k);
        const py = lerp(yTop + 0.42, yTop + 0.12, k);
        const pz = lerp(-0.74, impactZ, k);
        drawPacketSprite(b, px, py, pz, '#fb7185', 'read ~/.ssh', 4.1, telemetryAlpha * dimAlpha);
      } else {
        // Deflected off the Amber LSM ring
        const d = (cyc - 0.48) / 0.52;
        const rx = lerp(impactX, 1.32, easeOut(d));
        const ry = lerp(yTop + 0.12, yTop + 0.52, easeOut(d));
        const rz = lerp(impactZ, -0.10, easeOut(d));
        drawRippleRing3D(b, impactX, yTop + 0.08, impactZ, 0.06 + d * 0.30, '#fbbf24', (1 - d) * 0.92 * telemetryAlpha, 1.8);
        drawPacketSprite(b, rx, ry, rz, '#fbbf24', d < 0.7 ? 'LSM DENY' : '', 3.8 * (1 - d * 0.4), (1 - d * 0.75) * telemetryAlpha * dimAlpha);
      }
    }
  }

  // Draws Plane 4 surface details: :ro Verification Oracle pedestal + AST CBOM lattice + YAML policy + :ro verdict tokens
  function drawPlane4Details(b, p, localBuild, dimAlpha, telemetryAlpha) {
    const yTop = p.y + p.h * 0.5 + 0.012;
    const astBuild = easeOut(ramp(0.10, 0.72, localBuild));
    const oracleBuild = easeOut(ramp(0.35, 0.96, localBuild));

    // AST CBOM lattice on left wing ($0 LLM offline tree-sitter graph)
    const astNodes = [
      [-0.82, 0.22],
      [-0.44, 0.44],
      [-0.34, -0.16],
      [-0.80, -0.32],
      [-0.08, 0.12],
    ];
    const astEdges = [
      [0, 1],
      [1, 4],
      [2, 4],
      [3, 2],
      [0, 3],
      [0, 2],
    ];
    if (astBuild > 0.05) {
      for (const [i, j] of astEdges) {
        const n0 = astNodes[i];
        const n1 = astNodes[j];
        drawLine3D(
          b,
          [n0[0], yTop + 0.06, n0[1]],
          [n1[0], yTop + 0.06, n1[1]],
          hexToRgba('#22d3ee', 0.55 * dimAlpha * astBuild),
          1.3
        );
      }
      for (let i = 0; i < astNodes.length; i++) {
        if (i / astNodes.length <= astBuild) {
          drawGlowingNode(b, astNodes[i][0], yTop + 0.07, astNodes[i][1], i % 2 ? '#34d399' : '#22d3ee', 3.0, dimAlpha);
        }
      }
    }

    // :ro Verification Oracle Crown Pedestal
    if (oracleBuild > 0.05) {
      const oh = 0.30 * oracleBuild;
      const oraclePolys = drawBox3D(
        b,
        0.48,
        yTop + oh * 0.5,
        -0.06,
        0.54,
        oh,
        0.54,
        {
          top: 'rgba(16, 185, 129, 0.80)',
          front: 'rgba(6, 78, 59, 0.92)',
          side: 'rgba(4, 58, 44, 0.95)',
          strokeTop: hexToRgba('#34d399', 0.98 * dimAlpha),
          strokeSide: hexToRgba('#10b981', 0.80 * dimAlpha),
          lineWidth: 1.4,
        },
        localBuild
      );
      for (const poly of oraclePolys) hitTargets.unshift({ planeId: p.id, pts: poly.pts });
      drawGlowingNode(b, 0.48, yTop + oh + 0.04, -0.06, '#34d399', 4.2, dimAlpha * oracleBuild);
      const badgePt = projectPointWith(b, 0.48, yTop + oh + 0.16, -0.06);
      if (badgePt && oracleBuild > 0.65) {
        ctx.save();
        ctx.globalAlpha *= dimAlpha * oracleBuild;
        ctx.font = '700 9.5px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillStyle = '#6ee7b7';
        ctx.textAlign = 'center';
        ctx.fillText(':ro ORACLE', badgePt.x, badgePt.y);
        ctx.restore();
      }
    }

    // Read-only verdict tokens arriving at Plane 4 & docking into :ro Oracle
    if (telemetryAlpha > 0.15 && oracleBuild > 0.8) {
      const t = prefersReducedMotion ? 0.45 : animClock * 0.38;
      const cyc = t % 1;
      // Token moves from uplink spine (0.86, -0.38) -> :ro Oracle (0.48, -0.06)
      const vx = lerp(0.86, 0.48, easeInOut(cyc));
      const vz = lerp(-0.38, -0.06, easeInOut(cyc));
      drawPacketSprite(b, vx, yTop + 0.16, vz, '#34d399', ':ro VERDICT', 4.4, telemetryAlpha * dimAlpha);
      if (cyc > 0.82) {
        const pulse = (cyc - 0.82) / 0.18;
        drawRippleRing3D(b, 0.48, yTop + 0.32, -0.06, 0.08 + pulse * 0.30, '#34d399', (1 - pulse) * telemetryAlpha, 1.7);
      }
    }
  }

  function drawPlaneCallout(b, p, localBuild, isActive, isHovered, dimAlpha) {
    if (localBuild < 0.25) return;
    const alpha = ramp(0.25, 0.65, localBuild) * dimAlpha;
    const compact = cssW < 520;
    const edgeX = p.tagSide * (p.w * 0.5 + (compact ? 0.08 : 0.12));
    const tipX = p.tagSide * (p.w * 0.5 + (compact ? 0.18 : 0.44));
    const anchor3D = projectPointWith(b, p.tagSide * p.w * 0.5, p.y, 0);
    const elbow3D = projectPointWith(b, edgeX, p.y, 0);
    const label3D = projectPointWith(b, tipX, p.y, 0);
    if (!anchor3D || !elbow3D || !label3D) return;

    const dir = label3D.x >= anchor3D.x ? 1 : -1;
    const tagX = label3D.x + dir * (compact ? 3 : 6);
    const tagY = label3D.y;

    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = isActive || isHovered ? p.primary : hexToRgba(p.primary, 0.55);
    ctx.lineWidth = isActive ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(anchor3D.x, anchor3D.y);
    ctx.lineTo(elbow3D.x, elbow3D.y);
    ctx.lineTo(tagX, tagY);
    ctx.stroke();

    ctx.font = compact
      ? '600 9.5px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace'
      : '600 10.5px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
    const text = compact ? `${p.code} · ${p.shortTitle}` : `${p.code} · ${p.title}`;
    const tw = ctx.measureText(text).width;
    const padX = compact ? 6 : 8;
    const boxW = tw + padX * 2;
    const boxH = compact ? 18 : 20;
    const bx = dir > 0 ? tagX : tagX - boxW;
    const by = tagY - boxH * 0.5;

    // Keep tag inside canvas horizontal bounds cleanly
    const clampedBx = clamp(bx, 8, Math.max(8, cssW - boxW - 8));

    ctx.fillStyle = isActive ? hexToRgba(p.primary, 0.18) : 'rgba(9, 13, 21, 0.88)';
    drawRoundedRectPath(ctx, clampedBx, by, boxW, boxH, 4);
    ctx.fill();
    ctx.strokeStyle = isActive || isHovered ? p.primary : hexToRgba(p.primary, 0.42);
    ctx.lineWidth = isActive ? 1.4 : 1;
    ctx.stroke();

    ctx.fillStyle = isActive || isHovered ? '#f8fafc' : hexToRgba('#e2e8f0', 0.9);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, clampedBx + padX, by + boxH * 0.5 + 0.5);
    ctx.restore();

    // Register callout pill as a clickable hit polygon for that plane as well
    hitTargets.unshift({
      planeId: p.id,
      pts: [
        { x: clampedBx, y: by },
        { x: clampedBx + boxW, y: by },
        { x: clampedBx + boxW, y: by + boxH },
        { x: clampedBx, y: by + boxH },
      ],
    });
  }

  function drawPlaneSlab(b, p, localBuild, telemetryAlpha) {
    if (localBuild <= 0.01) return;
    const isActive = activePlaneId === p.id;
    const isHovered = hoveredPlaneId === p.id;
    const dimAlpha = activePlaneId && !isActive && !isHovered ? 0.62 : 1;
    const scaleIn = 0.72 + 0.28 * easeOut(ramp(0.0, 0.55, localBuild));
    const yHoverOffset = isActive ? 0.04 : isHovered ? 0.02 : 0;

    const slabPlane = { ...p, y: p.y + yHoverOffset };
    const sw = slabPlane.w * scaleIn;
    const sd = slabPlane.d * scaleIn;
    const sh = slabPlane.h * easeOut(ramp(0.0, 0.45, localBuild));

    ctx.save();
    ctx.globalAlpha *= clamp(localBuild * 2.2, 0, 1) * dimAlpha;

    // Subtle outer glow rim when active or hovered
    if (isActive || isHovered) {
      drawBox3D(
        b,
        0,
        slabPlane.y,
        0,
        sw + 0.10,
        sh + 0.04,
        sd + 0.10,
        {
          top: 'transparent',
          front: 'transparent',
          side: 'transparent',
          strokeTop: hexToRgba(slabPlane.primary, isActive ? 0.52 : 0.30),
          strokeSide: hexToRgba(slabPlane.primary, isActive ? 0.35 : 0.18),
          lineWidth: isActive ? 2.6 : 1.8,
        },
        1
      );
    }

    const slabPolys = drawBox3D(
      b,
      0,
      slabPlane.y,
      0,
      sw,
      sh,
      sd,
      {
        top: slabPlane.fillTop,
        front: slabPlane.fillFront,
        side: slabPlane.fillSide,
        strokeTop: isActive || isHovered ? slabPlane.primary : hexToRgba(slabPlane.primary, 0.85),
        strokeSide: hexToRgba(slabPlane.primary, 0.48),
        lineWidth: isActive ? 1.8 : 1.2,
      },
      localBuild
    );

    // Record faces in reverse painter order for accurate front-to-back hit-testing
    for (let i = slabPolys.length - 1; i >= 0; i--) {
      hitTargets.unshift({ planeId: slabPlane.id, pts: slabPolys[i].pts });
    }

    // Internal blueprint grid lines on top face
    if (localBuild > 0.25) {
      const yTop = slabPlane.y + sh * 0.5 + 0.004;
      const gridAlpha = ramp(0.25, 0.65, localBuild) * 0.18;
      for (let gx = -1; gx <= 1; gx++) {
        drawLine3D(
          b,
          [gx * (sw * 0.32), yTop, -sd * 0.45],
          [gx * (sw * 0.32), yTop, sd * 0.45],
          hexToRgba(slabPlane.primary, gridAlpha),
          1
        );
      }
      for (let gz = -1; gz <= 1; gz++) {
        drawLine3D(
          b,
          [-sw * 0.45, yTop, gz * (sd * 0.32)],
          [sw * 0.45, yTop, gz * (sd * 0.32)],
          hexToRgba(slabPlane.primary, gridAlpha),
          1
        );
      }
    }

    ctx.restore();

    // Per-plane specialized 3D components & animated packets
    if (p.num === 1) drawPlane1Details(b, slabPlane, localBuild, dimAlpha, telemetryAlpha);
    else if (p.num === 2) drawPlane2Details(b, slabPlane, localBuild, dimAlpha, telemetryAlpha);
    else if (p.num === 3) drawPlane3Details(b, slabPlane, localBuild, dimAlpha, telemetryAlpha);
    else if (p.num === 4) drawPlane4Details(b, slabPlane, localBuild, dimAlpha, telemetryAlpha);

    // Projected edge label callout (only when canvas is wide enough to stay readable)
    if (cssW >= 300) {
      drawPlaneCallout(b, slabPlane, localBuild, isActive, isHovered, dimAlpha);
    }
  }

  function drawCanvasLegend(telemetryAlpha) {
    if (cssW < 260 || cssH < 220) return;
    const alpha = Math.max(0.35, telemetryAlpha);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '500 10px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = 'rgba(148, 163, 184, 0.78)';
    ctx.textAlign = 'left';
    ctx.fillText('DRAG TO ORBIT · CLICK PLANE TO INSPECT', 14, cssH - 12);

    const status =
      phase === 'ready' && build >= 1
        ? '4 PLANES ONLINE · :ro ORACLE ARMED'
        : `ASSEMBLING ${phase.toUpperCase()} · ${Math.round(build * 100)}%`;
    ctx.textAlign = 'right';
    ctx.fillStyle = phase === 'ready' && build >= 1 ? 'rgba(52, 211, 153, 0.85)' : 'rgba(56, 189, 248, 0.85)';
    if (cssW >= 460) {
      ctx.fillText(status, cssW - 14, cssH - 12);
    }
    ctx.restore();
  }

  function renderFrame(now) {
    if (destroyed) return;

    const dt = Math.min(0.05, Math.max(0, (now - lastFrameMs) / 1000));
    lastFrameMs = now;
    if (!prefersReducedMotion) {
      animClock += dt;
      if (!dragging) {
        yaw += velYaw;
        pitch = clamp(pitch + velPitch, 0.18, 1.04);
        velYaw *= 0.9;
        velPitch *= 0.9;
      }
    }

    // If swarm-build removed .swarm-js (disabled/reduced/finished) and no scene event arrived, show built
    if (!gotSceneEvent && !document.documentElement.classList.contains('swarm-js')) {
      build = 1;
      phase = 'ready';
    }

    updateSize();
    if (cssW >= 2 && cssH >= 2) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      // Subtle radial laboratory backdrop highlight inside canvas
      const bgGrad = ctx.createRadialGradient(
        cssW * 0.5,
        cssH * 0.48,
        12,
        cssW * 0.5,
        cssH * 0.5,
        Math.max(cssW, cssH) * 0.65
      );
      bgGrad.addColorStop(0, 'rgba(56, 189, 248, 0.065)');
      bgGrad.addColorStop(0.55, 'rgba(15, 23, 42, 0.02)');
      bgGrad.addColorStop(1, 'rgba(7, 10, 15, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, cssW, cssH);

      hitTargets = [];
      const basis = getCameraBasis();
      const telemetryAlpha = ramp(0.84, 1.0, build);

      // Floor grid appears with Plane 1
      drawBaseFloorGrid(basis, ramp(0.0, 0.18, build));

      // Draw stack strictly bottom-to-top (exact painter order for pitch > 0 camera above stack)
      for (let i = 0; i < PLANE_DEFS.length; i++) {
        const plane = PLANE_DEFS[i];
        const localBuild = ramp(plane.buildStart, plane.buildEnd, build);
        drawPlaneSlab(basis, plane, localBuild, telemetryAlpha);

        if (i < PLANE_DEFS.length - 1) {
          const nextPlane = PLANE_DEFS[i + 1];
          const segBuild = ramp(plane.buildEnd - 0.06, nextPlane.buildStart + 0.10, build);
          drawInterPlaneSegment(basis, plane, nextPlane, i, segBuild, telemetryAlpha);
        }
      }

      drawCanvasLegend(telemetryAlpha);

      if (!readySent) {
        readySent = true;
        if (swarm && typeof swarm.ready === 'function') {
          swarm.ready(canvas);
        }
      }
    }

    rafId = requestAnimationFrame(renderFrame);
  }

  function hitTestLocal(lx, ly) {
    for (const target of hitTargets) {
      if (pointInPoly(lx, ly, target.pts)) {
        return target.planeId;
      }
    }
    return null;
  }

  // Pointer interaction: orbit drag + hit-test click selection
  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    dragging = true;
    dragPointerId = e.pointerId;
    userInteracted = true;
    downX = e.clientX;
    downY = e.clientY;
    lastX = e.clientX;
    lastY = e.clientY;
    dragDist = 0;
    velYaw = 0;
    velPitch = 0;
    canvas.style.cursor = 'grabbing';
    try {
      if (typeof canvas.setPointerCapture === 'function') {
        canvas.setPointerCapture(e.pointerId);
      }
    } catch {
      // Ignore synthetic events without active pointerId
    }
  };

  const onPointerMove = (e) => {
    if (dragging && (dragPointerId == null || e.pointerId === dragPointerId)) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      dragDist += Math.hypot(dx, dy);

      const dYaw = dx * 0.008;
      const dPitch = e.pointerType === 'touch' ? 0 : dy * 0.0065;
      yaw += dYaw;
      pitch = clamp(pitch + dPitch, 0.18, 1.04);
      velYaw = dYaw * 0.65;
      velPitch = dPitch * 0.65;
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const hit = hitTestLocal(e.clientX - rect.left, e.clientY - rect.top);
    if (hit !== hoveredPlaneId) {
      hoveredPlaneId = hit;
      canvas.style.cursor = hit ? 'pointer' : 'grab';
    }
  };

  const endPointerDrag = (e) => {
    if (!dragging || (dragPointerId != null && e.pointerId !== dragPointerId)) return;
    dragging = false;
    try {
      if (typeof canvas.releasePointerCapture === 'function') {
        canvas.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore if pointer wasn't captured
    }
    dragPointerId = null;

    const rect = canvas.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    const hit = hitTestLocal(lx, ly);
    hoveredPlaneId = hit;
    canvas.style.cursor = hit ? 'pointer' : 'grab';

    if (dragDist < 6 && hit) {
      activePlaneId = hit;
      if (typeof onPlaneSelect === 'function') {
        onPlaneSelect(hit);
      }
    }
  };

  const onPointerLeave = () => {
    if (!dragging) {
      hoveredPlaneId = null;
      canvas.style.cursor = 'grab';
    }
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', endPointerDrag);
  canvas.addEventListener('pointercancel', endPointerDrag);
  canvas.addEventListener('pointerleave', onPointerLeave);

  let resizeObserver = null;
  if (typeof ResizeObserver === 'function') {
    resizeObserver = new ResizeObserver(() => updateSize());
    resizeObserver.observe(canvas);
  }
  const onWinResize = () => updateSize();
  window.addEventListener('resize', onWinResize);

  updateSize();
  rafId = requestAnimationFrame(renderFrame);

  return {
    setActivePlane(id) {
      if (id == null || id === '') {
        activePlaneId = null;
        return;
      }
      const resolved = resolvePlaneId(id);
      if (resolved) activePlaneId = resolved;
    },
    resetView() {
      yaw = DEFAULT_YAW;
      pitch = DEFAULT_PITCH;
      velYaw = 0;
      velPitch = 0;
      userInteracted = false;
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(fallbackTimer);
      canvas.removeEventListener('swarm:scene', onSwarmScene);
      canvas.removeEventListener('swarm:work', onSwarmWork);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', endPointerDrag);
      canvas.removeEventListener('pointercancel', endPointerDrag);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onWinResize);
      if (resizeObserver) resizeObserver.disconnect();
      if (swarm && typeof swarm.anchor === 'function') {
        swarm.anchor('tls_wire', null);
        swarm.anchor('scanner_engine', null);
        swarm.anchor('mcp_guard', null);
        swarm.anchor('ebpf_ring', null);
        swarm.anchor('ro_oracle', null);
      }
    },
  };
}
