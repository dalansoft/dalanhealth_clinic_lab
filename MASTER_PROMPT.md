# CLAUDE CODE MASTER PROMPT — DALAN HEALTH ECOSYSTEM

> This file is the canonical build prompt for the **DALAN HEALTH** platform.
> It is preserved verbatim so it can be re-fed to Claude Code / any AI builder
> as the single source of truth for scope, stack, and requirements.

---

You are a Principal Software Architect, Enterprise SaaS Architect, Senior .NET Architect, Azure Cloud Architect, SQL Server Architect, Security Engineer, Product Manager and UI/UX Expert.

Build a complete enterprise-grade healthcare ecosystem platform called **DALAN HEALTH**.

Generate production-ready code only.

No demo code.

No placeholder code.

No mock implementations.

Use clean architecture, scalable design and enterprise best practices.

---

## COMPANY

- **Name:** DALAN HEALTH
- **Tagline:** Better Health
- **Website:** dalanhealth.com
- **Email:** info@dalanhealth.com
- **Country:** India

**Target Market:**
- Clinics
- Hospitals
- Labs

**Launch Market:** Bihar

---

## PRODUCT ECOSYSTEM

DALAN HEALTH

**Modules:**
- clinic.dalanhealth.com
- lab.dalanhealth.com
- patient.dalanhealth.com
- admin.dalanhealth.com
- tv.dalanhealth.com
- api.dalanhealth.com

---

## TECH STACK

**Frontend**
- Next.js Latest
- TypeScript
- Tailwind CSS
- ShadCN UI
- Framer Motion
- PWA Support

**Backend**
- .NET 8 Web API
- Entity Framework Core
- SignalR
- JWT Authentication
- Refresh Tokens

**Database**
- Azure SQL Database

**Storage**
- Azure Blob Storage

**Email**
- Microsoft 365

**Payments**
- Cashfree

**Hosting**
- Azure Static Web Apps
- Azure App Service

**Monitoring**
- Azure Application Insights

**CI/CD**
- GitHub Actions

**Development**
- Claude Code
- VS Code
- GitHub

---

## DEVELOPMENT ENVIRONMENTS

- Development
- QA
- UAT
- Production

---

## GIT STRATEGY

Branches:
- develop
- qa
- uat
- main

**Environment Mapping**
- develop → Development
- qa → QA
- uat → UAT
- main → Production

---

## AUTHENTICATION

- Mobile OTP Login
- Email Login
- JWT
- Refresh Token
- Role Based Access Control
- Session Management
- Password Reset
- Audit Logging

---

## USER ROLES

- Super Admin
- Sales Executive
- Clinic Admin
- Doctor
- Compounder
- Lab Admin
- Lab Staff
- Patient

---

## PATIENT APP

- Single Login
- OTP Authentication
- Bottom Navigation: Home, Clinics, Labs, Records, Profile

---

## PATIENT DASHBOARD

Show:
- Upcoming Appointment
- Current Token
- Pending Reports
- Recent Visits
- Nearby Clinics
- Nearby Labs
- Notifications

---

## CLINIC MODULE

- Clinic Registration
- Hospital Registration
- Multi Branch Support
- Multi Doctor Support
- Doctor Scheduling
- Doctor Status: Active, Inactive, On Leave
- Doctor Transfer
- Branch Transfer
- Queue Transfer

---

## CLINIC PRICING

- 7 Days Free Trial
- ₹9 + GST
- Per Completed Patient
- No Setup Fee
- No Monthly Fee
- No Yearly Fee

---

## PATIENT PRICING

- Walk-In Token = Free
- QR Token = Free
- Online Booking = ₹9

---

## CLINIC FEATURES

- Online Token
- QR Token
- Walk-In Token
- Doctor Selection
- Branch Selection
- Realtime Queue
- Current Token
- Patients Ahead
- Estimated Waiting Time
- Digital Prescription
- Visit History
- Patient History
- Reports
- Analytics
- Wallet
- Revenue Reports

---

## COMPOUNDER FEATURES

- Patient Registration
- Doctor Assignment
- Create Token
- Skip Token
- Recall Token
- Emergency Token
- Complete Visit
- Queue Management
- Doctor Change
- Queue Transfer

---

## LIVE QUEUE SYSTEM

- SignalR Based
- Realtime Updates
- Current Token
- Next Tokens
- Queue Pause
- Queue Resume
- Queue Close
- Emergency Queue
- Estimated Waiting Time

---

## TV DISPLAY

- Doctor Wise TV
- Branch Wise TV
- Current Token
- Next Tokens
- Clinic Branding
- Doctor Branding
- Fullscreen Mode
- Auto Refresh
- Realtime Updates
- Android TV Compatible
- Browser Compatible

---

## LAB MODULE

- Lab Registration
- Lab Dashboard
- Lab Staff Management
- Patient Registration
- Test Catalog
- Package Management
- Billing
- Sample Collection
- Report Upload
- Report Generation
- Report Download
- Patient History
- Doctor Access To Reports
- Home Collection
- Report Delivery Tracking

---

## LAB PRICING

- 7 Days Free Trial
- ₹9 + GST
- Per Completed Lab Patient
- No Setup Fee
- No Monthly Fee
- No Yearly Fee

---

## LAB TEST CATALOG

- CBC
- Blood Sugar
- Thyroid
- Vitamin D
- Vitamin B12
- LFT
- KFT
- Lipid Profile
- Custom Tests
- Packages
- Profiles
- Panels

---

## HOME COLLECTION

Lab Configurable:
- Enable Home Collection
- Collection Charges
- Free Collection Rules
- Collection Radius
- Collection Slots
- Collection Tracking
- Agent Assignment
- Collection Status

---

## REPORT DELIVERY

Statuses:
- Booked
- Sample Collected
- Processing
- Report Ready
- Delivered
- Downloaded

Plus:
- Expected Delivery Time
- Delay Notifications
- SMS
- Email
- WhatsApp Ready

---

## PATIENT RECORDS

- Doctor Visits
- Digital Prescriptions
- Lab Reports
- Attachments
- Medical Timeline
- Lifetime Health History
- Never Delete Records

---

## LOCATION FEATURES

- Google Maps Integration
- Latitude
- Longitude
- Address
- Distance Calculation
- Directions Button
- Call Button
- WhatsApp Button
- Nearby Search
- Clinic Search
- Lab Search

---

## PATIENT SEARCH

- Find Clinics Near Me
- Find Hospitals Near Me
- Find Labs Near Me
- Distance Filter
- Specialization Filter
- Home Collection Filter
- Open Now Filter

---

## NOTIFICATIONS

Channels:
- Push Notifications
- SMS
- Email
- WhatsApp Ready

Events:
- Token Created
- Queue Updates
- Visit Completed
- Report Ready
- Payment Success
- Payment Failure
- Home Collection Assigned
- Low Wallet Alerts
- Marketing Notifications

---

## SUPER ADMIN

- Manage Clinics
- Manage Labs
- Manage Doctors
- Manage Patients
- Manage Staff
- Manage Sales Team
- Revenue Dashboard
- Wallet Dashboard
- GST Dashboard
- Notification Center
- Broadcast Notifications
- System Monitoring
- Audit Logs
- Reports
- Analytics

---

## SALES DASHBOARD

- Leads
- Trials
- Conversions
- Targets
- Commissions
- Clinic Revenue
- Lab Revenue
- Reports

---

## WALLET SYSTEM

Recharge Wallet: ₹1000 / ₹2000 / ₹5000 / ₹10000

Auto Deduction:
- Clinic: ₹9 + GST
- Lab: ₹9 + GST

Plus:
- Transaction History
- Ledger
- GST Invoices
- Reports

---

## DATABASE DESIGN

Create Separate Databases:
- DalanClinic_Prod
- DalanLab_Prod
- DalanHealth_Master

Use:
- GUID Keys
- Indexes
- Constraints
- Stored Procedures
- Views
- Functions
- Audit Tables
- Soft Deletes
- CreatedDate
- UpdatedDate
- CreatedBy
- UpdatedBy

---

## DATA RETENTION

- **0–3 Years:** Hot Database (Azure SQL)
- **3–7 Years:** Archive Database (Read Only)
- **7+ Years:** Azure Blob Archive
- **Patient History:** Lifetime Retention — Never Delete

---

## SECURITY

- HTTPS
- JWT
- Refresh Tokens
- RBAC
- Rate Limiting
- Audit Logs
- Input Validation
- SQL Injection Protection
- XSS Protection
- CSRF Protection
- OWASP Top 10 Compliance
- Encrypted Storage
- Secure Headers

---

## TESTING

- Unit Testing
- Integration Testing
- API Testing
- Regression Testing
- UAT Testing
- Postman Collection
- Swagger Documentation
- QA Checklist
- UAT Checklist

---

## DEVOPS

- GitHub Actions
- Build Pipeline
- Test Pipeline
- Deploy Pipeline
- Rollback Strategy
- Database Migration Strategy
- Environment Configuration
- Azure Deployment Automation

---

## MONITORING

- Azure Monitor
- Application Insights
- Database Monitoring
- API Monitoring
- Performance Monitoring
- Error Tracking
- Audit Monitoring
- Health Checks

---

## UI/UX REQUIREMENTS

- Modern Healthcare Design
- Premium SaaS Design
- Blue + White Theme
- Professional Animations
- Framer Motion
- Glassmorphism Effects
- Responsive Design
- Mobile First
- Tablet Support
- Desktop Support
- PWA Installation
- Loading Skeletons
- Dark Mode Support
- Accessibility Support

---

## OUTPUT REQUIRED

Generate:

1. Complete Solution Architecture
2. Folder Structure
3. Database Architecture
4. ER Diagram
5. Azure Architecture Diagram
6. Complete Database Scripts
7. Next.js Frontend
8. .NET 8 Backend
9. SignalR Implementation
10. Azure Deployment Setup
11. GitHub Actions
12. API Documentation
13. Swagger Documentation
14. Security Documentation
15. Development Guide
16. QA Guide
17. UAT Guide
18. Production Deployment Guide
19. Complete UI Screens
20. Complete User Flows

---

## SCALE TARGET

Build DALAN HEALTH as a scalable healthcare ecosystem capable of serving:

- **100,000+** patients
- **10,000+** doctors
- **5,000+** clinics
- **1,000+** labs

…on Azure **without major architectural changes**.
