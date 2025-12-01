# MediCare Pro - Patient Management System

## Overview
A comprehensive Patient Management System designed for healthcare providers to manage patient records, appointments, prescriptions, billing, and medical history.

## Current State
Frontend prototype with mock data demonstrating all core features.

## Features
- **Dashboard**: Overview with stats, today's appointments, pending bills, recent patients
- **Patient Management**: Register, view, edit, and delete patient records with search/filter
- **Appointment Scheduling**: Schedule, confirm, complete, or cancel appointments with list/calendar views
- **Medical Records**: View patient medical history with expandable timeline and attachments
- **Prescriptions**: Manage medications with refill tracking and status indicators
- **Billing**: Create and manage invoices with payment tracking
- **Settings**: Profile, notifications, security, appearance, and clinic settings

## Project Architecture
```
client/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── examples/        # Component examples for testing
│   │   ├── ui/              # Shadcn UI components
│   │   ├── AppSidebar.tsx   # Navigation sidebar
│   │   ├── StatCard.tsx     # Dashboard stat cards
│   │   ├── PatientCard.tsx  # Patient display card
│   │   ├── AppointmentCard.tsx
│   │   ├── PrescriptionCard.tsx
│   │   ├── BillingCard.tsx
│   │   ├── MedicalHistoryItem.tsx
│   │   ├── SearchBar.tsx
│   │   ├── PatientForm.tsx
│   │   ├── AppointmentForm.tsx
│   │   └── ThemeToggle.tsx
│   ├── pages/               # Page components
│   │   ├── Dashboard.tsx
│   │   ├── Patients.tsx
│   │   ├── Appointments.tsx
│   │   ├── Prescriptions.tsx
│   │   ├── Billing.tsx
│   │   ├── MedicalRecords.tsx
│   │   └── Settings.tsx
│   ├── hooks/               # Custom hooks
│   ├── lib/                 # Utilities
│   └── App.tsx              # Main app with routing
server/
├── routes.ts                # API routes (to be implemented)
└── storage.ts               # Data storage interface
shared/
└── schema.ts                # Data models and types
```

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
- **Routing**: Wouter
- **State**: TanStack Query
- **Backend**: Express.js (ready for implementation)
- **Storage**: In-memory (can upgrade to PostgreSQL)

## Design
- Professional healthcare theme with clean blue primary color
- Inter font for readability
- Dark/light mode support
- Responsive sidebar navigation
- Accessible form controls and status indicators

## Recent Changes
- December 1, 2025: Initial frontend prototype created with all core features
