# DALAN HEALTH — Clinic & Lab Ecosystem

> **Better Health** — an enterprise healthcare ecosystem for clinics, hospitals and labs in India (launch market: **Bihar**).

This repository holds the architecture specification, documentation, an overview
presentation, and the scaffolded project structure for the **DALAN HEALTH** platform.

## Contents

| Path | What it is |
|------|------------|
| [MASTER_PROMPT.md](MASTER_PROMPT.md) | The canonical, verbatim build brief (single source of truth) |
| [DOCUMENTATION.md](DOCUMENTATION.md) | Human-readable platform documentation (architecture, flows, commercials) |
| [DALAN_HEALTH_Overview.pptx](DALAN_HEALTH_Overview.pptx) | 12-slide overview deck |
| [backend/](backend/) | .NET 8 Web API — clean architecture solution layout |
| [frontend/](frontend/) | Next.js apps: clinic · lab · patient · admin · tv + shared UI |
| [database/](database/) | Azure SQL: `DalanHealth_Master`, `DalanClinic_Prod`, `DalanLab_Prod` |
| [docs/](docs/) | API / security / dev / QA / UAT / production guides |
| `.github/workflows/` | CI/CD pipelines (GitHub Actions) |

## Tech stack

**Frontend:** Next.js · TypeScript · Tailwind · ShadCN UI · Framer Motion · PWA
**Backend:** .NET 8 Web API · EF Core · SignalR · JWT + refresh tokens
**Cloud:** Azure SQL · Azure Blob · App Service · Static Web Apps · App Insights
**Integrations:** Microsoft 365 (email) · Cashfree (payments)

## Branch strategy

| Branch | Environment |
|--------|-------------|
| `develop` | Development |
| `qa` | QA |
| `uat` | UAT |
| `main` | Production |

## Scale target

Designed for **100,000+** patients, **10,000+** doctors, **5,000+** clinics and
**1,000+** labs on Azure without major rearchitecting.

---

© DALAN HEALTH · dalanhealth.com · info@dalanhealth.com
