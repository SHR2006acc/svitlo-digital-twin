# SVITLO - Software Architecture

Version: 1.0

---

# Architecture Philosophy

SVITLO must be built like a modern enterprise SaaS platform.

The architecture must be

- scalable
- modular
- maintainable
- reusable
- type-safe

Every page must consume the same centralized data.

Never duplicate data.

Every component must receive data from a single source of truth.

---

# Technology Stack

## Frontend

Next.js 15

React 19

TypeScript

TailwindCSS

Framer Motion

Leaflet

React Query

React Hook Form

Lucide React

Chart.js

Recharts

Zustand

shadcn/ui

---

## Backend

Node.js

Express

TypeScript

Supabase

REST API

---

## Database

Supabase PostgreSQL

---

## Authentication

Supabase Auth

Emergency Coordinator Login

Role Based Access

---

## Deployment

Frontend

Vercel

Backend

Railway

or

Render

Database

Supabase

---

# Component Library

Use shadcn/ui as the primary component library.

Only create custom components when the design requires it.

All components should inherit the SVITLO design system.

---

# Folder Structure

src/

app/

components/

features/

hooks/

lib/

types/

constants/

services/

store/

utils/

styles/

mock/

assets/

---

# Components Folder

components/

Navbar

Sidebar

Header

StatusCard

MissionCard

AlertCard

ChartCard

TelemetryCard

InfrastructureTable

MapPopup

Timeline

KPI

Badge

Button

Dialog

LoadingScreen

SimulationBadge

Footer

Everything reusable.

---

# Feature Modules

features/

home/

digitalTwin/

aiCommand/

missions/

infrastructure/

analytics/

reports/

alerts/

settings/

Each feature owns

components

hooks

services

types

mock data

---

# State Management

Use Zustand.

Stores

Auth Store

Mission Store

Infrastructure Store

Alert Store

Simulation Store

Analytics Store

UI Store

AI Store

---

# API Layer

Every page communicates only with services.

Never access mock data directly inside UI components.

Example

services/

missionService.ts

aiService.ts

assetService.ts

reportService.ts

analyticsService.ts

---

# Mock Data

Every page must consume centralized mock data.

The mock data should simulate a live production system.

Values should automatically change every 5–10 seconds to create the feeling of a real Emergency Operations Center.

---

# Mock Data Folder

mock/

hospitals.json

shelters.json

generators.json

batteries.json

missions.json

alerts.json

analytics.json

weather.json

iot.json

reports.json

Everything centralized.

---

# Data Philosophy

Every page consumes the SAME dataset.

Example

Hospital Alpha

Fuel

18%

Digital Twin

↓

Infrastructure

↓

AI Command

↓

Reports

↓

Analytics

↓

Home

Everything references exactly the same object.

---

# Database Tables

Users

Infrastructure

Telemetry

Missions

Alerts

Reports

AnalyticsSnapshots

Weather

SimulationEvents

AIRecommendations

MissionHistory

AuditLogs

Settings

---

# Infrastructure Table

Fields

id

name

type

region

latitude

longitude

status

battery

fuel

health

risk

temperature

lastUpdated

signalQuality

populationServed

patients

icuPatients

capacity

occupancy

---

# Missions Table

Mission ID

Title

Priority

Status

Assigned Team

Vehicle

ETA

Origin

Destination

AI Recommendation ID

Created At

Updated At

Completed At

---

# Alerts Table

Alert ID

Infrastructure

Priority

Description

Suggested Action

Created At

Resolved

---

# AI Recommendation Table

Recommendation ID

Infrastructure

Priority

Confidence

Reason

Expected Impact

Required Resources

Mission Generated

Created At

---

# Telemetry Table

Telemetry ID

Asset ID

Fuel

Battery

Power Consumption

Temperature

Voltage

Current

Signal

Timestamp

---

# Reports Table

Report ID

Title

Type

Date

Summary

PDF

CSV

Created By

---

# Weather Table

Region

Temperature

Wind

Clouds

Solar Radiation

Humidity

Forecast

---

# API Endpoints

GET

/api/dashboard

/api/infrastructure

/api/missions

/api/alerts

/api/reports

/api/analytics

/api/weather

/api/simulation

/api/ai

---

POST

/api/missions

/api/reports

/api/simulation

---

PUT

/api/missions/:id

/api/settings

/api/infrastructure/:id

---

DELETE

/api/missions/:id

---

# Authentication

Emergency Coordinator

Administrator

Observer

Read Only

Different permissions.

---

# Simulation Engine

This project DOES NOT connect to live infrastructure.

Instead,

a simulation engine continuously updates mock data.

Every few seconds

fuel decreases

battery changes

weather updates

missions progress

alerts appear

AI recommendations regenerate

Everything feels alive.

---

# Simulation Rules

Example

Generator Running

↓

Fuel

-2%

every update

---

Battery

↓

Power Consumption

↓

Remaining Time recalculated

---

Hospital

↓

Power reaches 15%

↓

Critical Alert Generated

↓

AI Recommendation Created

↓

Mission Suggested

---

# Time Engine

Every update

10 seconds

Simulation clock continues.

Historical events stored.

Timeline grows.

---

# Weather Simulation

Randomized

Clouds

Rain

Temperature

Wind

Solar Output

Weather directly affects

Solar Farms

Battery Charging

Power Consumption

---

# Regional Data

Regions

Kyiv

Kharkiv

Lviv

Dnipro

Odesa

Zaporizhzhia

Mykolaiv

Chernihiv

Each region contains

Hospitals

Generators

Shelters

Substations

Water Stations

---

# Error Handling

Missing Sensor

↓

Warning

Offline Infrastructure

↓

Critical

Generator Failure

↓

Immediate Alert

Network Delay

↓

Connection Warning

---

# Logging

Every action

stored

Mission Approved

Mission Completed

Alert Created

AI Recommendation Generated

Simulation Event

User Login

Everything recorded.

---

# Performance Goals

Map loads

<2 sec

Charts

<500ms

Navigation

Instant

Animation

60 FPS

Lazy Loading

Enabled

Code Splitting

Enabled

---

# Security

JWT Authentication

HTTPS

Role Based Access

Input Validation

Protected Routes

Audit Logging

---

# END OF SOFTWARE ARCHITECTURE