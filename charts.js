// Plain Canvas 2D charts — no libraries, no network. Each chart draws from
// the figures in data.js and sizes itself to its container, so it works on a
// phone as well as a desktop. Charts redraw on window resize.

const INK = '#1d2b26';
const MUTED = '#5d6f68';
const GRID = '#dde4df';
const GREEN = '#14694e';
const AMBER = '#c47b12';
const RED = '#b3372f';
const TEAL = '#2e7d6b';

function setup(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(280, rect.width);
  const h = canvas.dataset.height ? Number(canvas.dataset.height) : 260;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.height = `${h}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function axes(ctx, w, h, pad, ymin, ymax, yLabel) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.font = '12px system-ui, sans-serif';
  ctx.lineWidth = 1;
  const steps = 4;
  // Widen the left gutter to fit the longest tick label.
  let widest = 0;
  for (let i = 0; i <= steps; i++) {
    widest = Math.max(widest, ctx.measureText(yLabel(ymin + ((ymax - ymin) * i) / steps)).width);
  }
  pad.l = Math.max(pad.l, Math.ceil(widest) + 14);
  for (let i = 0; i <= steps; i++) {
    const v = ymin + ((ymax - ymin) * i) / steps;
    const y = pad.t + ((h - pad.t - pad.b) * (1 - i / steps));
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText(yLabel(v), pad.l - 8, y + 4);
  }
}

// points: [{x: label, y: number}] — line chart with dots and value labels.
export function lineChart(canvas, points, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const pad = { t: 14, r: 12, b: 26, l: 52 };
  const values = points.map((p) => p.y);
  let ymin = Math.min(...values);
  let ymax = Math.max(...values);
  if (opts.floorZero) ymin = Math.min(0, ymin);
  if (ymax === ymin) ymax = ymin + 1;
  const span = ymax - ymin;
  ymin -= span * 0.08;
  ymax += span * 0.12;
  const fmt = opts.format || ((v) => String(v));
  axes(ctx, w, h, pad, ymin, ymax, fmt);
  const xAt = (i) => pad.l + ((w - pad.l - pad.r) * i) / (points.length - 1 || 1);
  const yAt = (v) => pad.t + ((h - pad.t - pad.b) * (1 - (v - ymin) / (ymax - ymin)));
  // Zero line, when the range crosses zero.
  if (ymin < 0 && ymax > 0) {
    ctx.strokeStyle = '#9aa8a2';
    ctx.beginPath();
    ctx.moveTo(pad.l, yAt(0));
    ctx.lineTo(w - pad.r, yAt(0));
    ctx.stroke();
  }
  ctx.strokeStyle = opts.color || GREEN;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(xAt(i), yAt(p.y));
    else ctx.lineTo(xAt(i), yAt(p.y));
  });
  ctx.stroke();
  ctx.fillStyle = opts.color || GREEN;
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.y), 3.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = MUTED;
  ctx.font = '11px system-ui, sans-serif';
  points.forEach((p, i) => {
    if (i % Math.ceil(points.length / 8) === 0 || i === points.length - 1) {
      ctx.textAlign = i === 0 ? 'left' : (i === points.length - 1 ? 'right' : 'center');
      ctx.fillText(String(p.x), xAt(i), h - 8);
    }
  });
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', opts.aria || `Line chart: ${points.map((p) => `${p.x} ${fmt(p.y)}`).join(', ')}`);
}

// bars: [{x: label, y: number}] — vertical bars, optional highlight of one bar.
export function barChart(canvas, bars, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const pad = { t: 16, r: 12, b: 30, l: 56 };
  const values = bars.map((b) => b.y);
  const ymax = Math.max(...values) * 1.12;
  const ymin = Math.min(0, ...values) * 1.1;
  const fmt = opts.format || ((v) => String(v));
  axes(ctx, w, h, pad, ymin, ymax, fmt);
  const slot = (w - pad.l - pad.r) / bars.length;
  const bw = Math.min(46, slot * 0.62);
  const yAt = (v) => pad.t + ((h - pad.t - pad.b) * (1 - (v - ymin) / (ymax - ymin)));
  bars.forEach((b, i) => {
    const x = pad.l + slot * i + (slot - bw) / 2;
    const y = yAt(Math.max(0, b.y));
    const base = yAt(Math.min(0, b.y));
    ctx.fillStyle = opts.highlight === i ? AMBER : (opts.color || TEAL);
    ctx.fillRect(x, Math.min(y, base), bw, Math.abs(base - y) || 1);
    if (opts.showValues) {
      ctx.fillStyle = INK;
      ctx.font = '11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(fmt(b.y), x + bw / 2, Math.min(y, base) - 5);
    }
  });
  ctx.fillStyle = MUTED;
  ctx.font = '11px system-ui, sans-serif';
  bars.forEach((b, i) => {
    const x = pad.l + slot * i + slot / 2;
    const label = String(b.x);
    ctx.textAlign = i === 0 ? 'left' : (i === bars.length - 1 ? 'right' : 'center');
    ctx.fillText(label.length > 12 ? label.slice(0, 11) + '…' : label, x, h - 8);
  });
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', opts.aria || `Bar chart: ${bars.map((b) => `${b.x} ${fmt(b.y)}`).join(', ')}`);
}

// Horizontal bars for ranked lists (provinces, categories).
export function hbarChart(canvas, bars, opts = {}) {
  const { ctx, w } = setup(canvas);
  const h = bars.length * 30 + 16;
  canvas.height = Math.round(h * (window.devicePixelRatio || 1));
  canvas.style.height = `${h}px`;
  const c = canvas.getContext('2d');
  c.setTransform(window.devicePixelRatio || 1, 0, 0, window.devicePixelRatio || 1, 0, 0);
  const pad = { l: 178, r: 64, t: 8, b: 8 };
  const max = Math.max(...bars.map((b) => b.y));
  const fmt = opts.format || ((v) => String(v));
  c.font = '12px system-ui, sans-serif';
  bars.forEach((b, i) => {
    const y = pad.t + i * 30;
    c.fillStyle = INK;
    c.textAlign = 'right';
    const label = String(b.x);
    c.fillText(label.length > 26 ? label.slice(0, 25) + '…' : label, pad.l - 8, y + 14);
    const bw = ((w - pad.l - pad.r) * b.y) / max;
    c.fillStyle = opts.highlight === i ? AMBER : (opts.color || GREEN);
    c.fillRect(pad.l, y, Math.max(2, bw), 18);
    c.fillStyle = INK;
    c.textAlign = 'left';
    c.fillText(fmt(b.y), pad.l + Math.max(2, bw) + 6, y + 14);
  });
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', opts.aria || `Bar chart: ${bars.map((b) => `${b.x} ${fmt(b.y)}`).join(', ')}`);
}

export { GREEN, AMBER, RED, TEAL };
