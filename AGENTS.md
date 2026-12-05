# AGENTS.md — Desert Air HVAC Demo Prototype

This repository is a **demo-only clickable prototype** for a managed enquiry, follow-up, and retention service aimed at independent US residential HVAC contractors.

## Core Rules

1. **Demo only:** No backend, database, API calls, authentication, or real messaging (no SMS, email, or webhook integrations).
2. **Single source of truth:** All data must come from `src/data/demo-data.js`. Never hardcode customer names, counts, dollar amounts, or metrics inside UI components.
3. **Interaction scope:** Buttons and controls may only navigate between screens, switch views/filters on the sample dataset, or play scripted animations (such as the phone text-back replay).
4. **Screen count:** Build **exactly four screens plus one embedded phone mockup**:
   - **Screen 1:** Revenue Leakage Summary
   - **Screen 2:** Lead and Estimate Pipeline Board
   - **Screen 3:** Automation Timeline for One Customer (with the Phone Text Mockup)
   - **Screen 4:** Monthly Performance Report
5. **Sample data badge:** Display a small, visible `"Sample data"` label on every screen.
6. **Honest claims:** Do not claim guaranteed results, ROI promises, or invented percentage improvements. Present only the sample month's recorded numbers.
7. **Consistent fictional company:** All screens represent one fictional company: **Desert Air HVAC** (Phoenix, AZ). The same customers must appear across all screens, and every summary total must reconcile with the underlying records in `src/data/demo-data.js`.
8. **Tone:** Professional, plain language, written for a busy HVAC business owner. No marketing hype, jargon, or buzzwords.
9. **Approval gate:** **Do not write any application or screen code** until both the Implementation Plan and the Design Direction are reviewed and approved by the project owner.
