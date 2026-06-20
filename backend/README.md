# DALAN HEALTH — Backend (.NET 8 Web API)

Clean-architecture solution shared by all modules and exposed at `api.dalanhealth.com`.

```
src/
  DalanHealth.Api            → controllers, SignalR hubs, middleware, DI wiring
  DalanHealth.Application    → use cases, DTOs, validators, interfaces
  DalanHealth.Domain         → entities, enums, domain events, business rules
  DalanHealth.Infrastructure → EF Core, repositories, Blob/Email/Payment adapters
  DalanHealth.Shared         → cross-cutting helpers, constants, result types
tests/
  DalanHealth.UnitTests
  DalanHealth.IntegrationTests
```

**Stack:** .NET 8 · EF Core · SignalR · JWT + refresh tokens · Azure SQL · Azure Blob · Cashfree · M365.

**Next step:** generate `DalanHealth_Master` schema, then the API skeleton (auth, RBAC, wallet, queue hub).
