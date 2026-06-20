const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.author = "DALAN HEALTH";
pres.title = "DALAN HEALTH — Enterprise Healthcare Ecosystem";

const W = 13.333, H = 7.5, M = 0.6;

// ---- Palette (Blue + White brand) ----
const NAVY = "0B2545", NAVY2 = "13315C";
const BLUE = "1D4ED8", BLUE2 = "2563EB";
const CYAN = "06B6D4", TEAL = "0EA5A4";
const ICE = "EAF2FD", ICE2 = "DCEAFB";
const INK = "0F1B33", SLATE = "5A6B86";
const WHITE = "FFFFFF", GREEN = "16A34A", AMBER = "D97706";

const HEAD = "Trebuchet MS", BODY = "Calibri";

const sh = () => ({ type: "outer", color: "0B2545", blur: 9, offset: 3, angle: 135, opacity: 0.16 });
const shSoft = () => ({ type: "outer", color: "0B2545", blur: 7, offset: 2, angle: 90, opacity: 0.10 });

// ---------- helpers ----------
function eyebrow(slide, text, color = CYAN, x = M, y = 0.42) {
  slide.addText(text.toUpperCase(), { x, y, w: W - 2 * M, h: 0.3, fontFace: HEAD, fontSize: 12, bold: true, color, charSpacing: 3, margin: 0 });
}
function title(slide, text, color = INK, x = M, y = 0.7, w = W - 2 * M) {
  slide.addText(text, { x, y, w, h: 0.8, fontFace: HEAD, fontSize: 30, bold: true, color, margin: 0 });
}
function card(slide, x, y, w, h, fill = WHITE, radius = 0.1) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: ICE2, width: 1 }, rectRadius: radius, shadow: shSoft() });
}
function chip(slide, x, y, d, fill, label, labelColor = WHITE, fs = 18) {
  slide.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, shadow: sh() });
  slide.addText(label, { x, y, w: d, h: d, align: "center", valign: "middle", fontFace: HEAD, fontSize: fs, bold: true, color: labelColor, margin: 0 });
}
function footer(slide, dark = false) {
  slide.addText("dalanhealth.com  ·  Better Health", { x: M, y: H - 0.42, w: 6, h: 0.3, fontFace: BODY, fontSize: 9, color: dark ? "8FA6C9" : SLATE, margin: 0 });
}

// =================================================================
// SLIDE 1 — TITLE
// =================================================================
let s = pres.addSlide();
s.background = { color: NAVY };
// decorative circles
s.addShape(pres.shapes.OVAL, { x: 10.4, y: -1.6, w: 4.6, h: 4.6, fill: { color: BLUE, transparency: 72 } });
s.addShape(pres.shapes.OVAL, { x: 11.7, y: 4.6, w: 3.4, h: 3.4, fill: { color: CYAN, transparency: 78 } });
// medical cross motif
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.85, y: 1.45, w: 0.95, h: 0.32, fill: { color: CYAN }, rectRadius: 0.06 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 1.16, y: 1.14, w: 0.32, h: 0.95, fill: { color: CYAN }, rectRadius: 0.06 });

s.addText("DALAN HEALTH", { x: 0.8, y: 2.55, w: 11, h: 1.1, fontFace: HEAD, fontSize: 58, bold: true, color: WHITE, charSpacing: 1, margin: 0 });
s.addText("Better Health", { x: 0.85, y: 3.7, w: 9, h: 0.6, fontFace: HEAD, fontSize: 24, italic: true, color: CYAN, margin: 0 });
s.addText("An enterprise healthcare ecosystem connecting clinics, hospitals & labs", { x: 0.85, y: 4.45, w: 10.5, h: 0.5, fontFace: BODY, fontSize: 16, color: ICE, margin: 0 });
s.addShape(pres.shapes.LINE, { x: 0.88, y: 5.25, w: 4.2, h: 0, line: { color: BLUE2, width: 2 } });
s.addText([
  { text: "India", options: { bold: true } }, { text: "   ·   Launch market: " },
  { text: "Bihar", options: { bold: true } }, { text: "   ·   .NET 8 · Next.js · Azure" }
], { x: 0.85, y: 5.45, w: 11, h: 0.4, fontFace: BODY, fontSize: 13, color: "9FB6D8", margin: 0 });

// =================================================================
// SLIDE 2 — OVERVIEW (three sides of care)
// =================================================================
s = pres.addSlide();
s.background = { color: WHITE };
eyebrow(s, "Overview");
title(s, "One ecosystem, three sides of local care");
s.addText("DALAN HEALTH is a multi-tenant SaaS platform built on a single .NET 8 API and shared Azure SQL databases — production-grade, real-time, and pay-per-use.", { x: M, y: 1.55, w: W - 2 * M, h: 0.5, fontFace: BODY, fontSize: 14, color: SLATE, margin: 0 });

const pillars = [
  ["1", BLUE, "Clinics & Hospitals", "Token & live-queue management, doctor scheduling, digital prescriptions, multi-branch, analytics & wallet."],
  ["2", CYAN, "Diagnostic Labs", "Test catalog & packages, billing, sample collection, report upload & delivery tracking, home collection."],
  ["3", TEAL, "Patients", "One OTP login to find providers, hold tokens, track reports and keep a lifetime medical record."],
];
let cx = M, cw = (W - 2 * M - 2 * 0.4) / 3;
pillars.forEach(([n, col, head, body], i) => {
  const x = M + i * (cw + 0.4);
  card(s, x, 2.35, cw, 3.7);
  chip(s, x + 0.4, 2.75, 0.85, col, n, WHITE, 26);
  s.addText(head, { x: x + 0.4, y: 3.8, w: cw - 0.8, h: 0.5, fontFace: HEAD, fontSize: 19, bold: true, color: INK, margin: 0 });
  s.addText(body, { x: x + 0.4, y: 4.35, w: cw - 0.8, h: 1.5, fontFace: BODY, fontSize: 13.5, color: SLATE, margin: 0, lineSpacingMultiple: 1.05 });
});
footer(s);

// =================================================================
// SLIDE 3 — PRODUCT ECOSYSTEM (6 modules)
// =================================================================
s = pres.addSlide();
s.background = { color: WHITE };
eyebrow(s, "Product Ecosystem");
title(s, "Six independently deployable modules");

const mods = [
  ["clinic", "Clinic & Hospital console", "Admin · Doctor · Compounder", BLUE],
  ["lab", "Lab console", "Lab Admin · Lab Staff", CYAN],
  ["patient", "Patient PWA", "Patients", TEAL],
  ["admin", "Super Admin & Sales", "Super Admin · Sales", BLUE2],
  ["tv", "Waiting-room display", "Doctor / branch-wise TV", "7C3AED"],
  ["api", "Shared backend API", ".NET 8 · SignalR", NAVY2],
];
const gw = (W - 2 * M - 2 * 0.35) / 3, gh = 1.95;
mods.forEach(([sub, name, users, col], i) => {
  const r = Math.floor(i / 3), c = i % 3;
  const x = M + c * (gw + 0.35), y = 1.75 + r * (gh + 0.35);
  card(s, x, y, gw, gh);
  s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.1, h: gh, fill: { color: col } });
  s.addText([{ text: sub, options: { bold: true, color: col } }, { text: ".dalanhealth.com", options: { color: SLATE } }],
    { x: x + 0.35, y: y + 0.28, w: gw - 0.6, h: 0.35, fontFace: "Consolas", fontSize: 14, margin: 0 });
  s.addText(name, { x: x + 0.35, y: y + 0.78, w: gw - 0.6, h: 0.5, fontFace: HEAD, fontSize: 17, bold: true, color: INK, margin: 0 });
  s.addText(users, { x: x + 0.35, y: y + 1.32, w: gw - 0.6, h: 0.4, fontFace: BODY, fontSize: 12.5, color: SLATE, margin: 0 });
});
footer(s);

// =================================================================
// SLIDE 4 — TECH STACK
// =================================================================
s = pres.addSlide();
s.background = { color: WHITE };
eyebrow(s, "Technology");
title(s, "A modern, Azure-native stack");

const stack = [
  ["Frontend", BLUE, ["Next.js (latest)", "TypeScript", "Tailwind CSS", "ShadCN UI", "Framer Motion", "PWA support"]],
  ["Backend", CYAN, [".NET 8 Web API", "EF Core", "SignalR", "JWT + refresh tokens", "RBAC", "Clean architecture"]],
  ["Data & Infra", TEAL, ["Azure SQL Database", "Azure Blob Storage", "M365 email", "Cashfree payments", "Static Web Apps", "App Service"]],
  ["Delivery", BLUE2, ["GitHub + Actions", "App Insights", "Build / Test / Deploy", "4 environments", "Health checks", "Auto Azure deploy"]],
];
const sw = (W - 2 * M - 3 * 0.3) / 4;
stack.forEach(([head, col, items], i) => {
  const x = M + i * (sw + 0.3);
  card(s, x, 1.75, sw, 4.35);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.75, w: sw, h: 0.7, fill: { color: col }, rectRadius: 0.1 });
  s.addShape(pres.shapes.RECTANGLE, { x, y: 2.1, w: sw, h: 0.35, fill: { color: col } });
  s.addText(head, { x, y: 1.75, w: sw, h: 0.7, align: "center", valign: "middle", fontFace: HEAD, fontSize: 17, bold: true, color: WHITE, margin: 0 });
  s.addText(items.map((t, k) => ({ text: t, options: { bullet: { code: "2022", indent: 14 }, breakLine: true, paraSpaceAfter: 7 } })),
    { x: x + 0.3, y: 2.7, w: sw - 0.5, h: 3.2, fontFace: BODY, fontSize: 13, color: INK, margin: 0 });
});
footer(s);

// =================================================================
// SLIDE 5 — SOLUTION ARCHITECTURE (diagram)
// =================================================================
s = pres.addSlide();
s.background = { color: "F4F8FE" };
eyebrow(s, "Architecture");
title(s, "Clean, layered & horizontally scalable");

// Top: frontend module chips
const fe = ["clinic", "lab", "patient", "admin", "tv"];
const feW = 1.95, feGap = 0.3, feTotal = fe.length * feW + (fe.length - 1) * feGap;
let startX = (W - feTotal) / 2;
fe.forEach((m, i) => {
  const x = startX + i * (feW + feGap);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.65, w: feW, h: 0.7, fill: { color: BLUE }, rectRadius: 0.08, shadow: shSoft() });
  s.addText(m, { x, y: 1.65, w: feW, h: 0.7, align: "center", valign: "middle", fontFace: HEAD, fontSize: 14, bold: true, color: WHITE, margin: 0 });
});
s.addText("Next.js modules  ·  Azure Static Web Apps", { x: M, y: 2.42, w: W - 2 * M, h: 0.3, align: "center", fontFace: BODY, fontSize: 11, italic: true, color: SLATE, margin: 0 });

// connector
s.addShape(pres.shapes.LINE, { x: W / 2, y: 2.78, w: 0, h: 0.32, line: { color: SLATE, width: 1.5 } });
s.addText("HTTPS · JWT", { x: W / 2 + 0.1, y: 2.78, w: 1.6, h: 0.3, fontFace: BODY, fontSize: 9, color: SLATE, margin: 0 });

// API band
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 2.4, y: 3.1, w: W - 4.8, h: 0.95, fill: { color: NAVY }, rectRadius: 0.1, shadow: sh() });
s.addText("api.dalanhealth.com  —  .NET 8 Web API  ·  REST + SignalR hubs  ·  Auth · RBAC · Wallet · Billing", { x: 2.4, y: 3.1, w: W - 4.8, h: 0.95, align: "center", valign: "middle", fontFace: HEAD, fontSize: 15, bold: true, color: WHITE, margin: 0 });

// connector
s.addShape(pres.shapes.LINE, { x: W / 2, y: 4.05, w: 0, h: 0.3, line: { color: SLATE, width: 1.5 } });

// 3 databases
const dbs = [["DalanHealth_Master", "Users · wallet · billing · audit"], ["DalanClinic_Prod", "Clinics · queues · prescriptions"], ["DalanLab_Prod", "Labs · tests · reports"]];
const dbW = 3.5, dbGap = 0.4, dbTotal = dbs.length * dbW + (dbs.length - 1) * dbGap;
startX = (W - dbTotal) / 2;
dbs.forEach(([n, d], i) => {
  const x = startX + i * (dbW + dbGap);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 4.45, w: dbW, h: 0.95, fill: { color: WHITE }, line: { color: CYAN, width: 1.5 }, rectRadius: 0.08, shadow: shSoft() });
  s.addText([{ text: n + "\n", options: { bold: true, color: INK, fontSize: 13 } }, { text: d, options: { color: SLATE, fontSize: 10.5 } }],
    { x: x + 0.15, y: 4.45, w: dbW - 0.3, h: 0.95, align: "center", valign: "middle", fontFace: BODY, margin: 0 });
});
// bottom azure services
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 5.7, w: W - 2 * M, h: 0.7, fill: { color: ICE }, line: { color: ICE2, width: 1 }, rectRadius: 0.08 });
s.addText("Azure Blob Storage   ·   Application Insights   ·   Microsoft 365   ·   Cashfree   ·   SMS / WhatsApp-ready", { x: M, y: 5.7, w: W - 2 * M, h: 0.7, align: "center", valign: "middle", fontFace: BODY, fontSize: 12.5, bold: true, color: NAVY2, margin: 0 });
footer(s);

// =================================================================
// SLIDE 6 — DATA & RETENTION
// =================================================================
s = pres.addSlide();
s.background = { color: WHITE };
eyebrow(s, "Data Strategy");
title(s, "Three databases, lifetime patient history");

// left: standards
card(s, M, 1.8, 5.0, 4.3, ICE);
s.addText("Built-in across every table", { x: M + 0.35, y: 2.05, w: 4.3, h: 0.4, fontFace: HEAD, fontSize: 16, bold: true, color: NAVY, margin: 0 });
const std = ["GUID primary keys", "Indexes, constraints & FKs", "Stored procedures · views · functions", "Soft deletes (IsDeleted)", "Audit columns: Created/Updated By & Date", "Dedicated audit tables"];
s.addText(std.map(t => ({ text: t, options: { bullet: { code: "2022", indent: 14 }, breakLine: true, paraSpaceAfter: 9 } })),
  { x: M + 0.35, y: 2.6, w: 4.4, h: 3.3, fontFace: BODY, fontSize: 13.5, color: INK, margin: 0 });

// right: retention timeline
const rx = 6.1;
s.addText("Tiered retention", { x: rx, y: 1.85, w: 6, h: 0.4, fontFace: HEAD, fontSize: 16, bold: true, color: NAVY, margin: 0 });
const tiers = [["0–3 yrs", "Hot — Azure SQL (live)", BLUE], ["3–7 yrs", "Read-only archive database", CYAN], ["7+ yrs", "Azure Blob cold archive", TEAL], ["Lifetime", "Patient history — never deleted", GREEN]];
tiers.forEach(([t, d, col], i) => {
  const y = 2.4 + i * 0.92;
  s.addShape(pres.shapes.OVAL, { x: rx, y: y + 0.05, w: 0.55, h: 0.55, fill: { color: col } });
  s.addText(String(i + 1), { x: rx, y: y + 0.05, w: 0.55, h: 0.55, align: "center", valign: "middle", fontFace: HEAD, fontSize: 15, bold: true, color: WHITE, margin: 0 });
  if (i < 3) s.addShape(pres.shapes.LINE, { x: rx + 0.275, y: y + 0.6, w: 0, h: 0.32, line: { color: ICE2, width: 2 } });
  s.addText([{ text: t + "   ", options: { bold: true, color: INK, fontSize: 15 } }, { text: d, options: { color: SLATE, fontSize: 13 } }],
    { x: rx + 0.75, y: y, w: 5.85, h: 0.65, valign: "middle", fontFace: BODY, margin: 0 });
});
footer(s);

// =================================================================
// SLIDE 7 — LIVE QUEUE & TOKEN FLOW
// =================================================================
s = pres.addSlide();
s.background = { color: WHITE };
eyebrow(s, "Clinic · Real-time");
title(s, "Live token & queue, powered by SignalR");

const steps = [["1", "Token created", "Walk-in / QR (free) or online (₹9)"], ["2", "Patient registered", "Compounder assigns doctor"], ["3", "Live queue", "Current token · patients ahead · ETA"], ["4", "Visit completed", "Digital prescription issued"], ["5", "Wallet debit", "₹9 + GST auto-deducted"]];
const stW = 2.15, stGap = 0.27, stTot = steps.length * stW + (steps.length - 1) * stGap;
startX = (W - stTot) / 2;
steps.forEach(([n, h, d], i) => {
  const x = startX + i * (stW + stGap);
  card(s, x, 2.05, stW, 2.5);
  chip(s, x + (stW - 0.7) / 2, 2.3, 0.7, i === 4 ? GREEN : BLUE, n, WHITE, 20);
  s.addText(h, { x: x + 0.15, y: 3.15, w: stW - 0.3, h: 0.6, align: "center", fontFace: HEAD, fontSize: 14, bold: true, color: INK, margin: 0 });
  s.addText(d, { x: x + 0.15, y: 3.7, w: stW - 0.3, h: 0.8, align: "center", fontFace: BODY, fontSize: 11, color: SLATE, margin: 0 });
  if (i < steps.length - 1) s.addText("›", { x: x + stW - 0.02, y: 2.05, w: stGap, h: 2.5, align: "center", valign: "middle", fontFace: HEAD, fontSize: 26, bold: true, color: CYAN, margin: 0 });
});
// callout
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 4.95, w: W - 2 * M, h: 1.15, fill: { color: NAVY }, rectRadius: 0.1, shadow: sh() });
s.addText([{ text: "Queue controls:  ", options: { bold: true, color: CYAN } }, { text: "pause · resume · close · skip · recall · emergency · doctor change · queue transfer", options: { color: WHITE } }],
  { x: M + 0.4, y: 5.1, w: W - 2 * M - 0.8, h: 0.35, fontFace: BODY, fontSize: 13.5, margin: 0 });
s.addText([{ text: "TV display:  ", options: { bold: true, color: CYAN } }, { text: "doctor- / branch-wise full-screen boards · clinic branding · auto-refresh · Android TV & browser", options: { color: WHITE } }],
  { x: M + 0.4, y: 5.55, w: W - 2 * M - 0.8, h: 0.35, fontFace: BODY, fontSize: 13.5, margin: 0 });
footer(s);

// =================================================================
// SLIDE 8 — LAB ORDER LIFECYCLE
// =================================================================
s = pres.addSlide();
s.background = { color: "F4F8FE" };
eyebrow(s, "Lab · Workflow");
title(s, "From booking to downloaded report");

const lab = ["Booked", "Sample\nCollected", "Processing", "Report\nReady", "Delivered", "Downloaded"];
const lw = 1.85, lgap = 0.18, ltot = lab.length * lw + (lab.length - 1) * lgap;
startX = (W - ltot) / 2;
lab.forEach((t, i) => {
  const x = startX + i * (lw + lgap);
  const col = i === lab.length - 1 ? GREEN : (i % 2 === 0 ? BLUE : CYAN);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.2, w: lw, h: 1.15, fill: { color: WHITE }, line: { color: col, width: 1.5 }, rectRadius: 0.08, shadow: shSoft() });
  s.addShape(pres.shapes.OVAL, { x: x + lw / 2 - 0.22, y: 1.98, w: 0.44, h: 0.44, fill: { color: col } });
  s.addText(String(i + 1), { x: x + lw / 2 - 0.22, y: 1.98, w: 0.44, h: 0.44, align: "center", valign: "middle", fontFace: HEAD, fontSize: 13, bold: true, color: WHITE, margin: 0 });
  s.addText(t, { x, y: 2.5, w: lw, h: 0.75, align: "center", valign: "middle", fontFace: HEAD, fontSize: 13.5, bold: true, color: INK, margin: 0 });
});
s.addText("Expected delivery times · delay notifications via SMS / Email / WhatsApp-ready · doctor access to reports", { x: M, y: 3.65, w: W - 2 * M, h: 0.4, align: "center", fontFace: BODY, fontSize: 12.5, italic: true, color: SLATE, margin: 0 });

// two callout cards
const cc = (W - 2 * M - 0.4) / 2;
card(s, M, 4.4, cc, 1.8);
s.addText("Home collection (lab-configurable)", { x: M + 0.35, y: 4.6, w: cc - 0.7, h: 0.4, fontFace: HEAD, fontSize: 15, bold: true, color: BLUE, margin: 0 });
s.addText("Enable/disable · charges & free rules · collection radius · time slots · agent assignment · live tracking & status", { x: M + 0.35, y: 5.05, w: cc - 0.7, h: 1.0, fontFace: BODY, fontSize: 12.5, color: SLATE, margin: 0, lineSpacingMultiple: 1.05 });
card(s, M + cc + 0.4, 4.4, cc, 1.8);
s.addText("Test catalog & packages", { x: M + cc + 0.75, y: 4.6, w: cc - 0.7, h: 0.4, fontFace: HEAD, fontSize: 15, bold: true, color: TEAL, margin: 0 });
s.addText("CBC · Blood Sugar · Thyroid · Vitamin D / B12 · LFT · KFT · Lipid Profile · plus custom tests, profiles, panels & packages", { x: M + cc + 0.75, y: 5.05, w: cc - 0.7, h: 1.0, fontFace: BODY, fontSize: 12.5, color: SLATE, margin: 0, lineSpacingMultiple: 1.05 });
footer(s);

// =================================================================
// SLIDE 9 — COMMERCIAL MODEL
// =================================================================
s = pres.addSlide();
s.background = { color: WHITE };
eyebrow(s, "Commercials");
title(s, "Pay only for completed care");

const price = [
  ["Clinics", "₹9", "+ GST per completed patient", "7-day free trial · no setup, monthly or yearly fee", BLUE],
  ["Labs", "₹9", "+ GST per completed lab patient", "7-day free trial · no setup, monthly or yearly fee", CYAN],
  ["Patients", "FREE", "walk-in & QR tokens", "Online booking just ₹9 · lifetime records included", TEAL],
];
const pw = (W - 2 * M - 2 * 0.4) / 3;
price.forEach(([h, big, sub, note, col], i) => {
  const x = M + i * (pw + 0.4);
  card(s, x, 1.8, pw, 2.95);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.8, w: pw, h: 0.65, fill: { color: col }, rectRadius: 0.1 });
  s.addShape(pres.shapes.RECTANGLE, { x, y: 2.12, w: pw, h: 0.33, fill: { color: col } });
  s.addText(h, { x, y: 1.8, w: pw, h: 0.65, align: "center", valign: "middle", fontFace: HEAD, fontSize: 17, bold: true, color: WHITE, margin: 0 });
  s.addText(big, { x, y: 2.65, w: pw, h: 0.95, align: "center", fontFace: HEAD, fontSize: 52, bold: true, color: INK, margin: 0 });
  s.addText(sub, { x: x + 0.25, y: 3.62, w: pw - 0.5, h: 0.4, align: "center", fontFace: BODY, fontSize: 12.5, color: SLATE, margin: 0 });
  s.addText(note, { x: x + 0.3, y: 4.05, w: pw - 0.6, h: 0.6, align: "center", fontFace: BODY, fontSize: 11.5, italic: true, color: SLATE, margin: 0 });
});
// wallet strip
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 5.05, w: W - 2 * M, h: 1.1, fill: { color: NAVY }, rectRadius: 0.1, shadow: sh() });
s.addText("Prepaid wallet", { x: M + 0.4, y: 5.2, w: 3, h: 0.8, valign: "middle", fontFace: HEAD, fontSize: 16, bold: true, color: CYAN, margin: 0 });
["₹1,000", "₹2,000", "₹5,000", "₹10,000"].forEach((v, i) => {
  const x = 3.9 + i * 1.9;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 5.32, w: 1.65, h: 0.56, fill: { color: NAVY2 }, line: { color: BLUE2, width: 1 }, rectRadius: 0.08 });
  s.addText(v, { x, y: 5.32, w: 1.65, h: 0.56, align: "center", valign: "middle", fontFace: HEAD, fontSize: 15, bold: true, color: WHITE, margin: 0 });
});
s.addText("Auto-deduction · ledger · GST invoices · low-balance alerts", { x: 11.5, y: 5.2, w: 1.3, h: 0.8, valign: "middle", fontFace: BODY, fontSize: 10.5, color: "9FB6D8", margin: 0 });
footer(s);

// =================================================================
// SLIDE 10 — SECURITY & COMPLIANCE
// =================================================================
s = pres.addSlide();
s.background = { color: WHITE };
eyebrow(s, "Security");
title(s, "Enterprise security by default");
s.addText("OWASP Top-10 compliant across the stack, with auditability built into the data model.", { x: M, y: 1.55, w: W - 2 * M, h: 0.4, fontFace: BODY, fontSize: 14, color: SLATE, margin: 0 });

const sec = ["HTTPS everywhere", "JWT + refresh tokens", "Role-based access (RBAC)", "Rate limiting", "Input validation", "SQL-injection protection", "XSS protection", "CSRF protection", "Encrypted storage", "Secure HTTP headers", "Full audit logging", "Session management"];
const scw = (W - 2 * M - 3 * 0.3) / 4, sch = 1.0;
sec.forEach((t, i) => {
  const r = Math.floor(i / 4), c = i % 4;
  const x = M + c * (scw + 0.3), y = 2.25 + r * (sch + 0.3);
  card(s, x, y, scw, sch, ICE);
  s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: y + 0.3, w: 0.4, h: 0.4, fill: { color: i % 2 ? CYAN : BLUE } });
  s.addText("✓", { x: x + 0.25, y: y + 0.3, w: 0.4, h: 0.4, align: "center", valign: "middle", fontFace: HEAD, fontSize: 14, bold: true, color: WHITE, margin: 0 });
  s.addText(t, { x: x + 0.8, y, w: scw - 0.95, h: sch, valign: "middle", fontFace: BODY, fontSize: 13, bold: true, color: INK, margin: 0 });
});
footer(s);

// =================================================================
// SLIDE 11 — BUILT TO SCALE
// =================================================================
s = pres.addSlide();
s.background = { color: WHITE };
eyebrow(s, "Scale");
title(s, "Built for growth on Azure — no rearchitecting");

const stats = [["100,000+", "Patients", BLUE], ["10,000+", "Doctors", CYAN], ["5,000+", "Clinics", TEAL], ["1,000+", "Labs", BLUE2]];
const stw = (W - 2 * M - 3 * 0.4) / 4;
stats.forEach(([n, l, col], i) => {
  const x = M + i * (stw + 0.4);
  card(s, x, 2.0, stw, 2.0);
  s.addShape(pres.shapes.RECTANGLE, { x, y: 2.0, w: stw, h: 0.12, fill: { color: col } });
  s.addText(n, { x, y: 2.4, w: stw, h: 0.85, align: "center", fontFace: HEAD, fontSize: 34, bold: true, color: col, margin: 0 });
  s.addText(l, { x, y: 3.3, w: stw, h: 0.5, align: "center", fontFace: BODY, fontSize: 15, color: SLATE, margin: 0 });
});

// environments strip
s.addText("Environments & delivery", { x: M, y: 4.45, w: 8, h: 0.4, fontFace: HEAD, fontSize: 16, bold: true, color: NAVY, margin: 0 });
const envs = [["develop", "Development"], ["qa", "QA"], ["uat", "UAT"], ["main", "Production"]];
const ew = (W - 2 * M - 3 * 0.4) / 4;
envs.forEach(([b, e], i) => {
  const x = M + i * (ew + 0.4);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 4.95, w: ew, h: 1.0, fill: { color: i === 3 ? NAVY : ICE }, line: { color: ICE2, width: 1 }, rectRadius: 0.08, shadow: shSoft() });
  s.addText(b, { x, y: 5.1, w: ew, h: 0.45, align: "center", fontFace: "Consolas", fontSize: 16, bold: true, color: i === 3 ? CYAN : BLUE, margin: 0 });
  s.addText("→ " + e, { x, y: 5.5, w: ew, h: 0.35, align: "center", fontFace: BODY, fontSize: 12, color: i === 3 ? "CFE0F5" : SLATE, margin: 0 });
});
s.addText("GitHub Actions: build → test → deploy · rollback strategy · DB migrations · automated Azure deploys", { x: M, y: 6.1, w: W - 2 * M, h: 0.35, align: "center", fontFace: BODY, fontSize: 11.5, italic: true, color: SLATE, margin: 0 });
footer(s);

// =================================================================
// SLIDE 12 — CLOSING
// =================================================================
s = pres.addSlide();
s.background = { color: NAVY };
s.addShape(pres.shapes.OVAL, { x: -1.6, y: 4.0, w: 4.8, h: 4.8, fill: { color: BLUE, transparency: 76 } });
s.addShape(pres.shapes.OVAL, { x: 11.2, y: -1.4, w: 4.0, h: 4.0, fill: { color: CYAN, transparency: 80 } });
// cross motif
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.85, y: 1.6, w: 0.95, h: 0.32, fill: { color: CYAN }, rectRadius: 0.06 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 1.16, y: 1.29, w: 0.32, h: 0.95, fill: { color: CYAN }, rectRadius: 0.06 });

s.addText("DALAN HEALTH", { x: 0.8, y: 2.7, w: 11, h: 0.9, fontFace: HEAD, fontSize: 44, bold: true, color: WHITE, margin: 0 });
s.addText("Better Health — for every clinic, lab and patient.", { x: 0.85, y: 3.65, w: 11, h: 0.55, fontFace: HEAD, fontSize: 20, italic: true, color: CYAN, margin: 0 });
s.addShape(pres.shapes.LINE, { x: 0.88, y: 4.45, w: 4.5, h: 0, line: { color: BLUE2, width: 2 } });
s.addText([
  { text: "dalanhealth.com", options: { bold: true, color: WHITE } },
  { text: "      info@dalanhealth.com", options: { color: "9FB6D8" } },
], { x: 0.85, y: 4.7, w: 11, h: 0.4, fontFace: BODY, fontSize: 15, margin: 0 });
s.addText("Production-ready · Clean architecture · 100k+ patients · 10k+ doctors · 5k+ clinics · 1k+ labs", { x: 0.85, y: 5.4, w: 11.5, h: 0.4, fontFace: BODY, fontSize: 12, color: "7E97BE", margin: 0 });

pres.writeFile({ fileName: "DALAN_HEALTH_Overview.pptx" }).then(f => console.log("WROTE", f));
