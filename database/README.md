# DALAN HEALTH — Database

Three separate Azure SQL databases. Each folder holds tables, stored procedures, views, functions, and seed scripts.

| Folder | Database | Holds |
|--------|----------|-------|
| `DalanHealth_Master/` | DalanHealth_Master | Users, roles, sessions, wallets, transactions, GST invoices, sales/leads, notifications, audit logs |
| `DalanClinic_Prod/` | DalanClinic_Prod | Clinics, branches, doctors, schedules, tokens/queues, visits, prescriptions |
| `DalanLab_Prod/` | DalanLab_Prod | Labs, staff, test catalog/packages, orders, samples, reports, deliveries |

**Standards:** GUID PKs · indexes · constraints · soft deletes (`IsDeleted`) · audit columns (`CreatedDate`, `UpdatedDate`, `CreatedBy`, `UpdatedBy`) · audit tables.

**Retention:** 0–3y hot SQL → 3–7y read-only archive → 7y+ Azure Blob. Patient history: lifetime, never deleted.
