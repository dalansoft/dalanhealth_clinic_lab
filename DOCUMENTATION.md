# DALAN HEALTH — Platform Documentation

> **Tagline:** Better Health
> **Company:** DALAN HEALTH (India) · dalanhealth.com · info@dalanhealth.com
> **Launch Market:** Bihar
> **Status:** Architecture & build specification

This document explains *what* DALAN HEALTH is, *how* it is structured, and *how*
the pieces fit together. The authoritative, verbatim build brief lives in
[MASTER_PROMPT.md](MASTER_PROMPT.md); this file is the human-readable companion.

---

## 1. Overview

DALAN HEALTH is an enterprise-grade, multi-tenant **healthcare ecosystem** that
connects three sides of local healthcare in India:

- **Clinics & Hospitals** — token/queue management, digital prescriptions, analytics.
- **Diagnostic Labs** — test catalog, billing, sample collection, report delivery.
- **Patients** — a single app to find providers, hold tokens, and keep a lifetime
  health record.

It is delivered as a set of independently deployable web modules sharing one
.NET 8 API and a set of SQL Server (Azure SQL) databases.

### Design goals

| Goal | How it is met |
|------|----------------|
| Production-ready only | Clean architecture, no mock/placeholder code |
| Real-time experience | SignalR-driven live queues & TV displays |
| Pay-per-use economics | ₹9 + GST per completed patient; wallet auto-deduction |
| Lifetime patient records | Tiered retention (hot → archive → blob), never deleted |
| Scale without rearchitecting | 100k+ patients, 10k+ doctors, 5k+ clinics, 1k+ labs |

---

## 2. Product Ecosystem (Modules)

| Subdomain | Module | Primary Users |
|-----------|--------|----------------|
| `clinic.dalanhealth.com` | Clinic / Hospital console | Clinic Admin, Doctor, Compounder |
| `lab.dalanhealth.com` | Lab console | Lab Admin, Lab Staff |
| `patient.dalanhealth.com` | Patient PWA | Patient |
| `admin.dalanhealth.com` | Super Admin & Sales console | Super Admin, Sales Executive |
| `tv.dalanhealth.com` | Waiting-room TV display | (Display only) |
| `api.dalanhealth.com` | Shared backend API | All modules |

---

## 3. Technology Stack

**Frontend** — Next.js (latest) · TypeScript · Tailwind CSS · ShadCN UI ·
Framer Motion · PWA support.

**Backend** — .NET 8 Web API · Entity Framework Core · SignalR · JWT +
Refresh Tokens.

**Data & Infra** — Azure SQL Database · Azure Blob Storage · Microsoft 365
(email) · Cashfree (payments) · Azure Static Web Apps + Azure App Service
(hosting) · Azure Application Insights (monitoring).

**Delivery** — GitHub + GitHub Actions (CI/CD) · Claude Code + VS Code (dev).

---

## 4. Solution Architecture

```
                         ┌──────────────────────────────────────┐
   Patients / Staff ───► │  Next.js Modules (Static Web Apps)     │
                         │  clinic · lab · patient · admin · tv   │
                         └───────────────┬──────────────────────┘
                                         │ HTTPS / JWT
                                         ▼
                         ┌──────────────────────────────────────┐
                         │  api.dalanhealth.com (.NET 8 App Svc)  │
                         │  REST controllers + SignalR hubs       │
                         │  Auth · RBAC · Wallet · Billing        │
                         └───┬───────────┬───────────┬───────────┘
                             │           │           │
                  ┌──────────▼──┐ ┌──────▼──────┐ ┌──▼──────────┐
                  │ DalanClinic │ │  DalanLab   │ │ DalanHealth │
                  │   _Prod     │ │   _Prod     │ │  _Master    │
                  └─────────────┘ └─────────────┘ └─────────────┘
                             │           │           │
                  ┌──────────▼───────────▼───────────▼──────────┐
                  │  Azure Blob Storage · App Insights · M365     │
                  │  Cashfree · (SMS / WhatsApp ready)            │
                  └──────────────────────────────────────────────┘
```

Recommended clean-architecture layering inside the API:

```
DalanHealth.Api            → controllers, SignalR hubs, middleware, DI wiring
DalanHealth.Application    → use cases, DTOs, validators, interfaces
DalanHealth.Domain         → entities, enums, domain events, business rules
DalanHealth.Infrastructure → EF Core, repositories, Blob/Email/Payment adapters
DalanHealth.Shared         → cross-cutting helpers, constants, result types
```

---

## 5. Suggested Folder Structure

```
dalanhealth2/
├─ MASTER_PROMPT.md
├─ DOCUMENTATION.md
├─ backend/
│  └─ DalanHealth.sln
│     ├─ src/
│     │  ├─ DalanHealth.Api/
│     │  ├─ DalanHealth.Application/
│     │  ├─ DalanHealth.Domain/
│     │  ├─ DalanHealth.Infrastructure/
│     │  └─ DalanHealth.Shared/
│     └─ tests/
│        ├─ DalanHealth.UnitTests/
│        └─ DalanHealth.IntegrationTests/
├─ frontend/
│  ├─ clinic/        (Next.js app)
│  ├─ lab/           (Next.js app)
│  ├─ patient/       (Next.js PWA)
│  ├─ admin/         (Next.js app)
│  ├─ tv/            (Next.js app)
│  └─ packages/ui/   (shared ShadCN component library)
├─ database/
│  ├─ DalanHealth_Master/   (tables, SPs, views, functions, seed)
│  ├─ DalanClinic_Prod/
│  └─ DalanLab_Prod/
├─ docs/             (API, security, dev, QA, UAT, prod guides)
└─ .github/workflows/ (build · test · deploy pipelines)
```

---

## 6. Database Architecture

Three databases keep tenant data isolated while a master DB holds shared
identity and billing:

| Database | Holds |
|----------|-------|
| `DalanHealth_Master` | Users, roles, sessions, wallets, transactions, GST invoices, sales/leads, notifications, audit logs |
| `DalanClinic_Prod` | Clinics, branches, doctors, schedules, tokens/queues, visits, prescriptions |
| `DalanLab_Prod` | Labs, staff, test catalog/packages, orders, samples, reports, deliveries |

**Standards applied to every table**

- **GUID** primary keys
- Indexes, constraints, stored procedures, views, functions
- Audit tables + soft deletes (`IsDeleted`)
- Standard audit columns: `CreatedDate`, `UpdatedDate`, `CreatedBy`, `UpdatedBy`

### Data retention tiers

| Age | Tier | Storage |
|-----|------|---------|
| 0–3 years | Hot | Azure SQL (live) |
| 3–7 years | Archive | Read-only archive DB |
| 7+ years | Cold | Azure Blob archive |
| Patient history | **Lifetime** | **Never deleted** |

---

## 7. Core Domain Flows

### 7.1 Authentication & RBAC
Mobile OTP **or** email login → JWT issued with short-lived access token +
refresh token. Sessions tracked server-side; password reset, audit logging, and
role-based access control gate every endpoint.

**Roles:** Super Admin · Sales Executive · Clinic Admin · Doctor · Compounder ·
Lab Admin · Lab Staff · Patient.

### 7.2 Token & Live Queue (Clinic)
1. Token created via **Walk-In (free)**, **QR (free)**, or **Online booking (₹9)**.
2. Compounder registers patient and assigns a doctor.
3. SignalR pushes live updates: current token, patients ahead, estimated wait.
4. Queue controls: pause · resume · close · skip · recall · emergency · transfer.
5. On **visit completion** the clinic wallet is auto-debited **₹9 + GST**.

### 7.3 TV Display
Doctor-wise or branch-wise full-screen boards show the current and next tokens
with clinic/doctor branding, auto-refresh, and real-time SignalR updates. Works
on Android TV and any browser.

### 7.4 Lab Order Lifecycle
`Booked → Sample Collected → Processing → Report Ready → Delivered → Downloaded`,
with expected delivery times and delay notifications. Optional **home collection**
(configurable charges, radius, slots, agent assignment, tracking). Reports upload
to Blob; doctors can be granted access. Wallet auto-debits **₹9 + GST** per
completed lab patient.

### 7.5 Patient Records
A lifetime medical timeline aggregating doctor visits, digital prescriptions, lab
reports, and attachments — never deleted.

---

## 8. Commercial Model

| Party | Charge |
|-------|--------|
| Clinic | 7-day free trial, then **₹9 + GST per completed patient**. No setup/monthly/yearly fee. |
| Lab | 7-day free trial, then **₹9 + GST per completed lab patient**. No setup/monthly/yearly fee. |
| Patient | Walk-in token free · QR token free · Online booking ₹9 |

**Wallet system:** recharge ₹1000 / ₹2000 / ₹5000 / ₹10000 via Cashfree;
auto-deduction on completion; transaction history, ledger, GST invoices, reports;
low-wallet alerts.

---

## 9. Notifications

- **Channels:** Push · SMS · Email · WhatsApp-ready.
- **Events:** token created, queue updates, visit completed, report ready,
  payment success/failure, home collection assigned, low wallet, marketing.

---

## 10. Security

HTTPS everywhere · JWT + refresh tokens · RBAC · rate limiting · audit logs ·
input validation · SQL-injection / XSS / CSRF protection · OWASP Top-10
compliance · encrypted storage · secure headers.

---

## 11. Environments, Git & CI/CD

| Branch | Environment |
|--------|-------------|
| `develop` | Development |
| `qa` | QA |
| `uat` | UAT |
| `main` | Production |

GitHub Actions runs **build → test → deploy** with a rollback strategy, database
migration strategy, per-environment configuration, and automated Azure deploys.

---

## 12. Monitoring

Azure Monitor + Application Insights cover database, API, and performance
monitoring, plus error tracking, audit monitoring, and health checks.

---

## 13. UI / UX Principles

Modern, premium SaaS healthcare design · **Blue + White** theme · Framer Motion
animations · glassmorphism · mobile-first responsive (mobile/tablet/desktop) ·
PWA install · loading skeletons · dark mode · accessibility.

---

## 14. Scale Targets

Designed to serve **100,000+ patients, 10,000+ doctors, 5,000+ clinics, and
1,000+ labs** on Azure without major architectural changes.

---

## 15. Deliverables Checklist

From the master prompt, the full build is expected to produce:

- [ ] Solution architecture & folder structure
- [ ] Database architecture, ER diagram, full DB scripts
- [ ] Azure architecture diagram & deployment setup
- [ ] Next.js frontends (all 5 modules)
- [ ] .NET 8 backend + SignalR implementation
- [ ] GitHub Actions pipelines
- [ ] API + Swagger documentation
- [ ] Security documentation
- [ ] Development / QA / UAT / Production guides
- [ ] Complete UI screens & user flows

---

*Companion file: [MASTER_PROMPT.md](MASTER_PROMPT.md) — the verbatim build brief.*
