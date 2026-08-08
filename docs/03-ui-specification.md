# SVITLO - UI Specification

Version: 1.0

---

# Global Navigation

After entering the platform, the sidebar contains

Home

Digital Twin

AI Command

Missions

Infrastructure

Analytics

Reports

Alerts

Settings

Each page has its own responsibility.

No duplicated functionality.

---

# Header

Visible on every page.

Contains

Project Logo

SVITLO

Simulation Mode Badge

Critical Alerts Counter

Current UTC Time

LIVE Indicator

Emergency Coordinator Profile

Settings Shortcut

---

# Layout

Sidebar

300px

Header

80px

Content

Fluid

Maximum Width

1800px

Spacing

24px

---

# Sidebar

Always visible.

Contains

Logo

Navigation

User

Settings

Collapse Button

Active page

Gold indicator

Gold text

Gold hover glow

Hover

Soft animation

---

# Header

Visible on every page.

Contains

Platform Name

Simulation Mode Badge

Current UTC Time

LIVE Indicator

Notifications

User Profile

---

# Cards

Every card contains

Icon

Title

Primary Metric

Secondary Description

Trend

Hover Animation

Gold glow on hover

Rounded Corners

Glass Background

---

# Buttons

Primary

Gold (#D4AF37)

Dark Navy Text (#08111F)

Hover

Slightly brighter gold

Secondary

Dark background

Thin border

White text

Ghost

Transparent

Gold border on hover

Danger

Red

Success

Green

Every button

Rounded

Animated

Accessible

---

# Tables

Sticky Header

Rounded Container

Hover Row

Soft gold glow

Colored Status Badges

Selected rows

Gold border

Selected tabs

Gold underline

Gold text

Search

Filters

Pagination

Export

---

# Charts

Use

Recharts

Chart.js

Supported Charts

Line

Area

Bar

Pie

Radar

Donut

Heatmap

Timeline

Every chart

Dark Theme

Animated

Responsive

Tooltips Enabled

Consistent Palette

Critical

Red (#EB5757)

Warning

Orange (#F59E0B)

Operational

Green (#22C55E)

Information

Blue (#3B82F6)

Primary Trend

Gold (#D4AF37)

Avoid random colors.

Every chart should use this palette consistently.

---

# Icons

Use Lucide React

Never mix icon libraries.

---

# Animations

Framer Motion

Fade

Slide

Scale

Count Up

Progress

Map Marker Pulse

Mission Movement

Card Hover

Chart Growth

Everything subtle.

---

# Loading States

Skeleton Loaders

Spinner

Progress Bar

Map Loading

Chart Loading

Never leave blank screens.

---

# Empty States

Every page must have

Friendly illustration

Short explanation

Call To Action

Example

"No active missions."

---

# Error States

Network Error

Sensor Offline

Database Error

Simulation Paused

Permission Denied

Each has

Icon

Message

Retry Button

---

# ==========================================================
# LANDING PAGE
# ==========================================================

## Purpose

The Landing Page introduces SVITLO before the user enters the platform.

It is **NOT** part of the Command Center.

It is displayed only once.

After pressing **Enter Command Center**, the application switches to the operational dashboard.

The landing page should resemble a premium enterprise SaaS product rather than a marketing website.

---

# Objectives

The landing page must answer four questions in under 20 seconds.

1. What is SVITLO?
2. What problem does it solve?
3. Why is it important?
4. How do I enter the platform?

Nothing else.

No unnecessary marketing.

No long paragraphs.

Everything should immediately communicate value.

---

# Navigation Bar

Minimal.

Located at the top.

Contains only:

Logo

SVITLO

Contact

Enter Command Center

There are NO pages called

Features

Pricing

About

How It Works

Blog

Resources

Documentation

The landing page is intentionally minimal.

---

# Hero Section

Full screen.

Dark background.

Animated map of Ukraine.

Subtle moving glowing infrastructure points.

Power grid lines softly animated.

Small moving data particles.

Title

SVITLO

Subtitle

AI-Powered Digital Twin for Emergency Operations

Hero Text

Transforming fragmented infrastructure signals into coordinated emergency action.

By combining Digital Twin technology, Artificial Intelligence, IoT, and predictive analytics, the platform helps Emergency Operations Centers protect critical infrastructure during wars and disasters.

Primary Button

Watch Solution

Secondary Button

Enter Command Center

---

# Hero Animation

The background is never static.

Hospitals blink softly.

Generators pulse.

Power lines animate.

Energy flows through the network.

Weather particles move.

Nothing distracting.

Everything subtle.

---

# Problem Section

Title

The Challenge

Four cards.

Hospitals losing electricity

Generators deployed too late

Emergency data scattered

Critical decisions made with incomplete information

Each card contains

Icon

Short title

One sentence

---

# Solution Section

Title

One Intelligent Platform

Four large feature cards.

Digital Twin

Real-time map of national energy infrastructure.

Artificial Intelligence

Predict failures and recommend emergency actions.

Mission Management

Coordinate teams, generators, batteries and fuel.

Analytics

Real-time insights and predictive forecasting.

---

# Workflow Section

Horizontal workflow.

IoT Sensors

↓

Cloud Platform

↓

Digital Twin

↓

Artificial Intelligence

↓

Emergency Coordinator

↓

Mission Execution

Every block glows on hover.

---

# CTA Section

Large centered section.

Ready to explore the Emergency Command Center?

Button

Enter Command Center

---

# Footer

Simple.

Project

Contact

GitHub

Hackathon

Copyright

---

# Landing Page Animations

Fade in

Scroll reveal

Button hover

Animated background

Moving particles

Map glow

Glass reflections

No excessive motion.

Everything elegant.

---

# ==========================================================
# HOME PAGE
# ==========================================================

Purpose

The Home page is Mission Control.

It immediately tells the Emergency Coordinator what is happening.

The coordinator should understand the situation within five seconds.

---

# Header

Good afternoon, Emergency Coordinator 👋

Current Date

UTC Time

National Risk Badge

Simulation Mode

LIVE

---

# KPI Cards

Exactly six cards.

Critical Hospitals

Active Incidents

Available Generators

Population at Risk

Shelters Near Capacity

Grid Health

Each card contains

Large number

Small description

Icon

Trend

View All button

Hover animation

---

# AI Situation Summary

Large card.

Center of the page.

Contains

Animated AI logo.

Summary

Example

Three hospitals are predicted to lose backup power within four hours.

One water station has reached a critical battery level.

Two shelters have exceeded safe occupancy.

I recommend dispatching two generators, one fuel truck and redirecting civilians to nearby shelters.

Button

View AI Recommendations

Confidence badge

AI Confidence

High

---

# Critical Infrastructure Table

Columns

Infrastructure

Type

Status

Remaining Power

Priority

Rows

Hospitals

Shelters

Substations

Water Stations

Generators

Batteries

Every row clickable.

---

# Active Missions

Mission cards.

Mission

Destination

Status

ETA

Color coded.

Green

Orange

Red

---

# Live Events

Timeline.

Newest first.

Example

Fuel truck dispatched

Hospital became critical

Generator assigned

Power restored

Substation damaged

---

# Situation Map

Small Digital Twin preview.

Interactive.

Clicking opens Digital Twin page.

Contains

Hospitals

Generators

Shelters

Water Stations

Batteries

Substations

Legend below.

---

# Quick Actions

Five large buttons.

Open Digital Twin

AI Recommendations

Manage Missions

Simulate Crisis

View Reports

---

# Page Behavior

Every 10 seconds

Numbers update.

Timeline grows.

Risk changes.

Mission progresses.

The platform feels alive.

---

# ==========================================================
# DIGITAL TWIN PAGE
# ==========================================================

Purpose

This is the heart of the project.

The entire country is represented digitally.

Everything important appears on one map.

---

# Layout

Large map.

Left sidebar.

Right details panel.

Top filters.

---

# Filters

Hospitals

Shelters

Generators

Solar Farms

Water Stations

Fuel Trucks

Communication Towers

Repair Teams

Substations

Batteries

Users can toggle visibility.

---

# Interactive Map

Dark style.

Ukraine centered.

Animated network.

Colored infrastructure.

Icons

Hospital

Shelter

Generator

Battery

Solar

Fuel Truck

Substation

Water Station

---

# Asset Popup

Every marker opens a card.

Example

Kyiv Central Hospital

Patients

540

ICU

36

Fuel

18%

Remaining Power

3h

Status

Critical

AI Recommendation

Dispatch Generator G12

Button

Open in AI Command

---

# Right Panel

Selected asset details.

Photo

Telemetry

IoT Sensors

Maintenance

Mission History

Map

Actions

---

# Live Telemetry

Updated every few seconds.

Fuel

Battery

Power Consumption

Temperature

IoT Source

Signal Quality

Health Score

---

# Simulation

User clicks

Simulate Missile Strike

Map updates instantly.

Hospitals change.

Power lines fail.

AI recalculates.

Mission recommendations update.

---

# Animations

Map zoom.

Pulse.

Glow.

Marker hover.

Moving vehicles.

Energy flow.

Real-time updates.

---

# Design Principle

This page should make judges think

"This looks like a real emergency operations center."

---

# ==========================================================
# AI COMMAND
# ==========================================================

## Purpose

AI Command is the intelligence layer of SVITLO.

It is NOT a chatbot.

It is NOT ChatGPT.

It is an AI Decision Support System that continuously analyzes the current emergency situation and recommends concrete operational actions.

The AI never makes autonomous decisions.

Every recommendation must be approved by an Emergency Coordinator.

---

## Philosophy

Think of this page as having an experienced emergency operations officer working beside the user.

Instead of asking questions, the AI continuously produces:

- Situation Assessment
- Risk Analysis
- Infrastructure Priorities
- Recommended Missions
- Impact Analysis
- Confidence Score

The AI speaks with confidence and professionalism.

Never use conversational language.

Never ask:

"How can I help you?"

---

# AI Visual Identity

AI Command uses gold as its primary accent color.

AI Confidence

Gold badge

AI Recommendations

Gold border

Gold icon

AI Situation Assessment

Gold header

Gold accent line

AI Badges

Gold background

Dark text

This reinforces the meaning of "SVITLO" — light, intelligence, and hope.

---

# AI Rules

Every AI recommendation must be generated from available telemetry.

The AI must never recommend actions that contradict the current simulation state.

---

# Layout

Large professional dashboard.

Three columns.

LEFT

Current Situation

CENTER

AI Recommendations

RIGHT

Mission Details

---

# Current Situation

Displays

Critical Hospitals

Critical Shelters

Grid Health

Available Resources

Population at Risk

National Risk Level

Each metric updates automatically.

---

# AI Situation Assessment

Large AI card.

Example

--------------------------------

AI Situation Assessment

National Risk

HIGH

The system has analyzed

286 infrastructure assets.

Three hospitals are predicted to lose power within four hours.

One water station has entered critical battery mode.

Two shelters have exceeded safe occupancy.

Six emergency missions are recommended.

Confidence

96%

--------------------------------

---

# Recommended Missions

Every recommendation appears as a Mission Card.

Mission Card contains

Priority

Asset

Problem

Recommendation

Estimated Impact

Confidence

Approve Button

Modify Button

Reject Button

---

Example

Hospital Alpha

Priority

CRITICAL

Problem

Remaining Power

3h

Recommendation

Dispatch Generator G-12

Impact

Restore power for 18 hours

Confidence

96%

---

# Why This Recommendation

Expandable section.

Contains

Current Fuel

Consumption Rate

Remaining Time

Distance to Generator

Available Alternatives

Estimated Lives Protected

Explanation

The AI must always justify its recommendation.

Never output unexplained recommendations.

---

# AI Confidence

Every recommendation includes

Confidence Score

Data Quality

Prediction Reliability

Last Updated

---

# AI Recommendation Workflow

IoT Data

↓

Infrastructure Analysis

↓

Risk Detection

↓

Prediction

↓

Recommendation

↓

Coordinator Approval

↓

Mission Created

---

# Animations

Cards appear gradually.

Numbers count smoothly.

Risk badges pulse softly.

Mission cards slide into view.

---

# ==========================================================
# MISSIONS PAGE
# ==========================================================

Purpose

Track all emergency operations.

Every approved AI recommendation becomes a Mission.

---

# Layout

Mission Statistics

Mission Filters

Mission Table

Mission Details

Mission Timeline

---

# Mission Statistics

Cards

Total Missions

Active

Completed

Pending

Cancelled

Average Response Time

---

# Mission Table

Columns

Mission ID

Priority

Asset

Destination

Assigned Team

ETA

Status

Each row opens Mission Details.

---

# Mission Status

Waiting

Approved

Dispatched

In Progress

Completed

Cancelled

---

# Mission Details

Contains

Mission Name

Description

Assigned Vehicle

Assigned Team

Estimated Duration

Route

Resources

Mission History

Current GPS Position

---

# Timeline

Mission Created

Mission Approved

Vehicle Departed

Asset Delivered

Mission Completed

Displayed vertically.

Newest event first.

---

# Live Vehicle Tracking

Fuel Trucks

Generators

Repair Teams

Displayed on small embedded map.

---

# Mission Filters

Priority

Status

Region

Infrastructure Type

Assigned Team

Search

---

# ==========================================================
# INFRASTRUCTURE PAGE
# ==========================================================

Purpose

Display every monitored infrastructure asset.

Think of this page as the asset inventory of the country.

---

# Asset Categories

Hospitals

Shelters

Generators

Batteries

Solar Farms

Water Stations

Communication Towers

Substations

Fuel Trucks

Repair Teams

---

# Infrastructure Cards

Top cards

Total Assets

Operational Assets

Critical Assets

Offline Assets

Maintenance Required

---

# Asset Table

Columns

Name

Type

Status

Region

Battery

Fuel

Health

Risk

Last Updated

---

# Asset Details

Every asset has

Overview

Telemetry

Maintenance

Mission History

IoT Sensors

Location

Weather

---

# IoT Telemetry

Fuel

Battery

Power Consumption

Temperature

Signal Quality

GPS

Sensor Status

Health Score

---

# Maintenance

Last Inspection

Next Inspection

Current Issues

Maintenance History

---

# ==========================================================
# ANALYTICS PAGE
# ==========================================================

Purpose

Provide strategic insights.

Used by commanders and decision makers.

Not operational teams.

---

# KPI Cards

Grid Health

Energy Production

Energy Consumption

Population Protected

Active Missions

Infrastructure Availability

---

# Charts

Power Consumption

Generator Usage

Fuel Consumption

Battery Health

Infrastructure Status

Mission Success

Population at Risk

Energy Sources

Weather Impact

Prediction Accuracy

---

# AI Forecast

Contains

Next 6 Hours

Next 12 Hours

Next 24 Hours

Forecasts

Hospital Failures

Fuel Demand

Generator Usage

Battery Capacity

---

# Regional Analysis

Interactive map.

Region

Infrastructure

Risk

Population

Energy Supply

---

# ==========================================================
# REPORTS PAGE
# ==========================================================

Purpose

Generate operational reports.

Every report is exportable.

---

# Report Types

Situation Report

Mission Report

Infrastructure Report

Analytics Report

Executive Summary

Incident Report

---

# Filters

Date

Region

Infrastructure

Mission

Priority

---

# Export

PDF

CSV

Excel

---

# Report Preview

Displays

Summary

Charts

Tables

AI Insights

Mission Outcomes

---

# ==========================================================
# ALERTS PAGE
# ==========================================================

Purpose

Display every important event in one location.

This page acts as the emergency notification center.

---

# Alert Levels

Critical

High

Medium

Low

Information

---

# Alert Card

Title

Description

Time

Region

Asset

Priority

Suggested Action

Button

Open Asset

---

# Filters

Region

Priority

Asset

Time

Status

---

# Alerts Examples

Hospital losing power

Fuel shortage

Battery critical

Generator failure

Water station offline

Substation damaged

Communication tower offline

---

# ==========================================================
# SETTINGS PAGE
# ==========================================================

Purpose

Configure the platform.

---

# Sections

General

Profile

Appearance

Notifications

Simulation

Map Layers

AI

IoT

Security

Data

About

---

# General

Language

Time Zone

Units

Date Format

---

# Appearance

Theme

Animations

Density

Font Size

---

# Notifications

Critical Alerts

Mission Alerts

Email

SMS

Push

---

# Simulation

Simulation Speed

Normal

Fast

Real Time

Scenario

Missile Strike

Power Plant Failure

Winter Storm

Cyber Attack

Flood

Earthquake

---

# AI

Prediction Interval

Confidence Threshold

Recommendation Style

Auto Refresh

---

# IoT

Sensor Frequency

Signal Monitoring

Gateway Status

Connected Devices

Mock Data Toggle

---

# Security

Password

Two Factor Authentication

Session Timeout

Audit Logs

---

# About

Platform Version

Build

License

Project Information

Hackathon Information

Development Team

---

# END OF UI SPECIFICATION