# 08. Data Architecture

## Purpose

The SVITLO Data Architecture defines the complete information model used throughout the platform. It provides a structured, scalable, and modular representation of operational data, artificial intelligence, analytics, and reporting.

The architecture is intentionally organized into independent datasets to ensure clear separation of concerns, maintainability, and future compatibility with backend services and cloud databases.

The current implementation uses JSON files as the primary data source. These datasets are designed to be replaced seamlessly by REST APIs, GraphQL endpoints, or database services without requiring changes to the frontend application.

---

# Design Principles

The data architecture is built around the following principles.

## Separation of Concerns

Each dataset has a single responsibility.

Infrastructure data never contains AI logic.

AI never contains operational resources.

Analytics never stores infrastructure.

Reports never generate operational data.

Every layer consumes information from previous layers while remaining independent.

---

## Layered Architecture

The platform follows a progressive data flow.

```
Infrastructure
        ↓
Operational Resources
        ↓
Telemetry
        ↓
Telemetry Rules
        ↓
Alerts & Incidents
        ↓
Mission Management
        ↓
Enterprise AI
        ↓
Business Intelligence
        ↓
Enterprise Reporting
```

Each layer builds upon the previous one while preserving loose coupling between components.

---

# Dataset Overview

## Dataset 01 — Infrastructure

Purpose

Represents every physical asset managed by the platform.

Examples include

- Cities
- Hospitals
- Shelters
- Power Stations
- Substations
- Communication Towers
- Warehouses
- Fuel Depots
- Bridges
- Roads

Responsibilities

- Asset inventory
- Geographic information
- Capacity
- Operational status
- Dependencies

Consumed by

- Resources
- Telemetry
- Alerts
- Missions
- AI
- Analytics
- Reports

---

## Dataset 02 — Operational Resources

Purpose

Represents every deployable operational resource.

Examples

- Repair Teams
- Medical Teams
- Communication Teams
- Fuel Trucks
- Generators
- Battery Units
- Drone Teams

Responsibilities

- Availability
- Assignments
- Maintenance
- Utilization
- Operational readiness

Consumed by

- Missions
- AI
- Analytics
- Reports

---

## Dataset 03 — Telemetry

Purpose

Stores real-time operational measurements.

Examples

- Voltage
- Temperature
- Battery Level
- Generator Output
- Fuel Level
- Hospital Capacity
- Communication Signal

Responsibilities

- Sensor values
- Historical measurements
- Real-time monitoring

Consumed by

- Alerts
- AI
- Analytics

---

## Dataset 03.1 — Telemetry Rules

Purpose

Defines intelligent monitoring rules.

Examples

- Thresholds
- Trigger Conditions
- Escalation Rules
- Severity Mapping

Responsibilities

- Event detection
- Alert generation
- Operational validation

Consumed by

- Alerts
- AI

---

## Dataset 04 — Alerts & Incident Management

Purpose

Represents operational events affecting infrastructure.

Examples

- Power Failure
- Communication Failure
- Flood
- Equipment Failure
- Cyber Incident

Responsibilities

- Incident lifecycle
- Alert severity
- Escalation
- Impact assessment

Consumed by

- Missions
- AI
- Analytics
- Reports

---

## Dataset 05 — Mission Management

Purpose

Coordinates operational response.

Examples

- Repair Missions
- Medical Support
- Evacuation
- Fuel Delivery
- Infrastructure Inspection

Responsibilities

- Mission lifecycle
- Resource assignments
- Mission timelines
- Operational outcomes

Consumed by

- AI
- Analytics
- Reports

---

## Dataset 06 — Enterprise AI Decision Engine

Purpose

Provides intelligent decision support.

Components

- Predictions
- Risk Assessments
- Recommendations
- Response Plans
- Decision History
- Executive Insights
- Model Performance

Responsibilities

- Situation analysis
- Decision support
- Risk prediction
- Operational optimization

Consumed by

- Analytics
- Reports
- AI Assistant

---

## Dataset 07 — Enterprise Analytics & Business Intelligence

Purpose

Transforms operational information into business intelligence.

Components

- Dashboard KPIs
- City Analytics
- Infrastructure Analytics
- Mission Analytics
- Resource Analytics
- AI Analytics
- Timeline Analytics
- Forecast Analytics
- Executive Dashboard

Responsibilities

- KPI generation
- Trend analysis
- Forecasting
- Executive metrics

Consumed by

- Dashboards
- Reports
- AI Assistant

---

## Dataset 08 — Enterprise Reporting Engine

Purpose

Transforms analytics into executive-ready reports.

Components

- Executive Briefings
- Operational Reports
- Incident Reports
- Mission Reports
- Infrastructure Reports
- Resource Reports
- AI Decision Reports
- Recovery Reports
- Forecast Reports

Responsibilities

- Executive communication
- Situation reporting
- PDF generation
- Printable reports
- Operational summaries

Consumed by

- Executive Dashboard
- Report Center
- PDF Export
- AI Assistant

---

# Data Flow

```
Infrastructure
        │
        ▼
Resources
        │
        ▼
Telemetry
        │
        ▼
Rules Engine
        │
        ▼
Alerts
        │
        ▼
Mission Management
        │
        ▼
Enterprise AI
        │
        ▼
Analytics
        │
        ▼
Reports
        │
        ▼
Frontend
```

The flow is strictly one-directional.

Lower layers never depend on higher layers.

---

# Data Relationships

Each dataset references previous datasets using unique identifiers.

Examples

Infrastructure

```
HOS-KYV-01
```

Mission

```
MSN-00015
```

Incident

```
INC-00042
```

Prediction

```
PRED-000187
```

Recommendation

```
REC-000084
```

Analytics

```
KPI-001
```

Reports

```
MRP-00015
```

This ensures referential integrity across the entire platform.

---

# Data Lineage

Every analytics object and report includes explicit source datasets.

Example

```
sourceDatasets

01-infrastructure

03-telemetry

05-missions

06-ai

07-analytics
```

This enables complete traceability and explainable decision support.

---

# Frontend Integration

The React application consumes the datasets through a service layer.

```
JSON Files
      │
      ▼
Data Services
      │
      ▼
Business Logic
      │
      ▼
React Query
      │
      ▼
State Management
      │
      ▼
UI Components
      │
      ▼
Pages
```

No UI component accesses JSON files directly.

---

# Future Backend Migration

The architecture is backend-agnostic.

The mock datasets can be replaced by

- REST APIs
- GraphQL
- PostgreSQL
- Supabase
- Firebase
- Microsoft SQL Server

without modifying the frontend architecture.

Only the service layer needs to change.

---

# Naming Conventions

Identifiers follow standardized enterprise formats.

Examples

Infrastructure

```
HOS-KYV-01
```

Resources

```
RPT-KHA-02
```

Incidents

```
INC-00015
```

Missions

```
MSN-00042
```

Predictions

```
PRED-000231
```

Recommendations

```
REC-000098
```

Reports

```
MRP-00021
```

This guarantees uniqueness and simplifies cross-dataset references.

---

# Validation Strategy

All datasets undergo enterprise validation.

Validation includes

- JSON validity
- Duplicate ID detection
- Broken reference detection
- Chronological consistency
- Cross-dataset consistency
- Schema validation
- Data lineage verification
- Report consistency
- Analytics consistency

Only validated datasets are considered production-ready.

---

# Scalability

The architecture supports

- Horizontal dataset expansion
- Additional AI models
- New infrastructure categories
- New report types
- Multiple countries
- Real-time streaming
- Cloud deployment

without redesigning the data model.

---

# Conclusion

The SVITLO Data Architecture provides a modular, scalable, and enterprise-grade foundation for intelligent critical infrastructure management.

Its layered design separates operational data, artificial intelligence, analytics, and reporting into independent domains while preserving strong relationships through standardized identifiers and data lineage.

This architecture enables maintainability, future backend integration, explainable AI, enterprise reporting, and a clean frontend implementation, making SVITLO suitable for both rapid prototyping and long-term production evolution.