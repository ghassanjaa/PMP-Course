# Module 07: Scope Management

## 📘 Stage 2: Intermediate Level — Planning and Managing Projects

---

```
📍 You are here: Module 7 of 25
⬅️ Previous: Module 06 - Integration Management
➡️ Next: Module 08 - Schedule Management
```

---

## 🎯 Learning Objectives

After completing this lesson, you will be able to:

- Define project scope and product scope
- Collect and document requirements
- Create a Work Breakdown Structure (WBS)
- Validate and control scope
- Prevent and manage scope creep

---

## 💡 What Is Scope Management? — The Simple Explanation

Imagine you're **remodeling your kitchen**. Scope Management answers: **"What EXACTLY are we building?"**

- Paint the walls? ✅ In scope
- Replace the countertop? ✅ In scope
- Add a swimming pool in the backyard? ❌ Out of scope!

> **Scope Management ensures we do ALL the work required — and ONLY the work required — to complete the project successfully.**

```
┌──────────────────────────────────────────────────────────────┐
│              SCOPE MANAGEMENT PROCESSES                       │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  1. Plan Scope Management        (How we'll manage scope)   │
│  2. Collect Requirements         (What stakeholders need)   │
│  3. Define Scope                 (What's in and out)        │
│  4. Create WBS                   (Break it down)            │
│  5. Validate Scope               (Get acceptance)           │
│  6. Control Scope                (Prevent scope creep)      │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Two Types of Scope

| Type              | Definition                                        | Example                                         |
| ----------------- | ------------------------------------------------- | ----------------------------------------------- |
| **Product Scope** | Features and functions of the product/deliverable | "The app must have login, search, and checkout" |
| **Project Scope** | The WORK needed to deliver the product            | "Design, develop, test, deploy, train users"    |

---

## 📋 Requirements Collection

### Requirements Gathering Techniques

```
┌────────────────────────────────────────────────────────┐
│         HOW TO COLLECT REQUIREMENTS                     │
├────────────────────────────────────────────────────────┤
│                                                        │
│  👥 INTERVIEWS ──── One-on-one conversations           │
│  👥 FOCUS GROUPS ── Small group discussions             │
│  📋 SURVEYS ─────── Questionnaires sent broadly        │
│  🧠 BRAINSTORMING ─ Free-form idea generation          │
│  📊 BENCHMARKING ── Compare with best practices        │
│  📈 PROTOTYPING ─── Build a model to test ideas        │
│  👀 OBSERVATION ─── Watch users work (Job shadowing)   │
│  📃 DOCUMENT       Review existing documentation       │
│     ANALYSIS                                           │
│  🗳️ VOTING ──────── Prioritize with group voting       │
│  📝 STORY MAPPING ─ Map user journeys (Agile)          │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Requirements Traceability Matrix (RTM)

The RTM tracks each requirement from origin to deliverable:

| Req ID  | Description             | Source          | Priority | Status       | Linked Deliverable |
| ------- | ----------------------- | --------------- | -------- | ------------ | ------------------ |
| REQ-001 | User login with email   | Marketing VP    | High     | Approved     | Login Module       |
| REQ-002 | Product search function | Customer survey | High     | Approved     | Search Engine      |
| REQ-003 | Social media sharing    | Marketing team  | Medium   | Under review | Share Module       |
| REQ-004 | Dark mode UI            | UX Designer     | Low      | Deferred     | UI Framework       |

---

## 📊 The Work Breakdown Structure (WBS)

The WBS is one of the MOST important tools in project management!

### What Is a WBS?

> **A WBS is a hierarchical decomposition of the TOTAL SCOPE of work to accomplish project objectives and create deliverables.**

### 🧠 Analogy: The Pizza Analogy

Imagine you need to deliver a pizza:

```
                    🍕 Deliver a Pizza
                    ─────────────────
            ┌───────────┼───────────┐
            │           │           │
      ┌─────▼─────┐┌───▼────┐┌────▼────┐
      │  Prepare  ││  Cook  ││ Deliver │
      │  Pizza    ││  Pizza ││ Pizza   │
      └─────┬─────┘└───┬────┘└────┬────┘
        ┌───┼───┐    ┌─┼─┐    ┌──┼──┐
        │   │   │    │   │    │     │
      Make Roll  Add Put  Bake Box  Drive
      Dough Flat Topping in         to
                      Oven         Customer
```

**Each bottom-level item is called a WORK PACKAGE** — the smallest unit of work that can be estimated, scheduled, and assigned.

### 🏗️ Real-World WBS: Website Redesign Project

```
1.0 Website Redesign Project
├── 1.1 Project Management
│   ├── 1.1.1 Project Planning
│   ├── 1.1.2 Status Reporting
│   └── 1.1.3 Project Closure
├── 1.2 Requirements
│   ├── 1.2.1 Stakeholder Interviews
│   ├── 1.2.2 Requirements Document
│   └── 1.2.3 Requirements Approval
├── 1.3 Design
│   ├── 1.3.1 Wireframes
│   ├── 1.3.2 Visual Design
│   ├── 1.3.3 Prototype
│   └── 1.3.4 Design Approval
├── 1.4 Development
│   ├── 1.4.1 Front-End Development
│   ├── 1.4.2 Back-End Development
│   ├── 1.4.3 Database Setup
│   └── 1.4.4 Integration
├── 1.5 Testing
│   ├── 1.5.1 Unit Testing
│   ├── 1.5.2 Integration Testing
│   ├── 1.5.3 User Acceptance Testing
│   └── 1.5.4 Bug Fixes
└── 1.6 Deployment
    ├── 1.6.1 Server Setup
    ├── 1.6.2 Data Migration
    ├── 1.6.3 Go-Live
    └── 1.6.4 Post-Launch Support
```

### WBS Rules

```
┌──────────────────────────────────────────────────────────┐
│                WBS GOLDEN RULES                           │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  ✅ 100% Rule: WBS must capture 100% of project scope    │
│     (Nothing missing, nothing extra)                     │
│                                                          │
│  ✅ Decompose to WORK PACKAGES (manageable chunks)       │
│     Typically 8-80 hours of work per package             │
│                                                          │
│  ✅ WBS shows DELIVERABLES, not activities                │
│     ("Foundation" not "Pour concrete")                   │
│                                                          │
│  ✅ Each element has only ONE parent                      │
│                                                          │
│  ✅ Lowest level = Work Package = can be estimated        │
│     and assigned                                         │
│                                                          │
│  ❌ WBS does NOT show sequence or dependencies            │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

### The WBS Dictionary

Every work package gets a description in the **WBS Dictionary**:

| Field                   | Example                                                       |
| ----------------------- | ------------------------------------------------------------- |
| **WBS ID**              | 1.4.1                                                         |
| **Name**                | Front-End Development                                         |
| **Description**         | Develop responsive HTML/CSS/JS pages per approved designs     |
| **Responsible**         | Development Team                                              |
| **Duration**            | 6 weeks                                                       |
| **Cost**                | $45,000                                                       |
| **Acceptance Criteria** | Passes all UI test cases, responsive on mobile/tablet/desktop |

---

## 🔍 Scope Baseline

```
SCOPE BASELINE = 3 Components:

┌─────────────────────────────────────────┐
│                                         │
│  1. PROJECT SCOPE STATEMENT             │
│     (What's included and excluded)      │
│                                         │
│  2. WBS                                 │
│     (Hierarchical breakdown)            │
│                                         │
│  3. WBS DICTIONARY                      │
│     (Details for each work package)     │
│                                         │
│  Together = What you PROMISED to deliver│
│  Changes require formal change control! │
│                                         │
└─────────────────────────────────────────┘
```

---

## 🐛 Scope Creep vs. Gold Plating

```
┌──────────────────────┬──────────────────────┐
│    SCOPE CREEP 🐛    │  GOLD PLATING ✨      │
├──────────────────────┼──────────────────────┤
│ Uncontrolled changes │ Adding extra features │
│ to scope WITHOUT     │ that were NOT         │
│ approved change      │ requested by the      │
│ requests             │ customer              │
│                      │                       │
│ Example:             │ Example:              │
│ Client keeps asking  │ Developer adds a cool │
│ for "just one more   │ animation that nobody │
│ little thing"        │ asked for             │
│                      │                       │
│ Caused by: Weak      │ Caused by: Team       │
│ change control       │ wanting to impress    │
│                      │                       │
│ ⚠️ BOTH ARE BAD!     │ ⚠️ BOTH ARE BAD!     │
│ Both waste time,     │ Both increase risk    │
│ money, and increase  │ and delay the         │
│ risk of failure      │ project               │
└──────────────────────┴──────────────────────┘
```

---

## 📊 Validate Scope vs. Control Quality

This distinction is critical for the PMP exam:

| Aspect     | Validate Scope                    | Control Quality                      |
| ---------- | --------------------------------- | ------------------------------------ |
| **Who**    | Customer/Sponsor                  | QA Team/PM                           |
| **What**   | Formal acceptance of deliverables | Checking deliverables meet standards |
| **When**   | After quality control             | During execution                     |
| **Output** | Accepted deliverables             | Verified deliverables                |
| **Focus**  | "Is this what you asked for?"     | "Is this built correctly?"           |

```
Build it → Control Quality → Validate Scope
           (Is it correct?)   (Is it accepted?)
                QA Team          Customer
```

---

## ❓ Interactive Questions

### Question 1: WBS Construction

**You're building a house. Create a Level 2 WBS (just the main categories).**

```
1.0 Build a House
├── 1.1 _______________
├── 1.2 _______________
├── 1.3 _______________
├── 1.4 _______________
├── 1.5 _______________
└── 1.6 _______________
```

<details>
<summary>👉 Click to reveal a sample answer</summary>

```
1.0 Build a House
├── 1.1 Project Management (Planning, meetings, closure)
├── 1.2 Site Preparation (Clearing, grading, permits)
├── 1.3 Foundation (Excavation, concrete, waterproofing)
├── 1.4 Structure (Framing, roofing, exterior walls)
├── 1.5 Interior (Plumbing, electrical, HVAC, finishing)
└── 1.6 Landscaping (Driveway, garden, fencing)
```

</details>

---

### Question 2: Scope Creep Scenario

**Your software project is halfway done. The VP of Sales says: "Can you also add a chatbot? It would only take a couple of days." What do you do?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Never say "sure, no problem" without following the process!**

Correct approach:

1. **Thank them** for the suggestion
2. **Log it** as a formal change request
3. **Evaluate the impact** on scope, schedule, cost, quality, and risk
4. **Present the analysis** to the change control board (CCB)
5. **Implement only if approved** and update the baselines

"A couple of days" from a non-technical stakeholder almost NEVER means a couple of days!

</details>

---

### Question 3: Validate vs. Quality

**You've built a report generator. The QA team confirms it works perfectly with no bugs. The customer reviews it and says "This isn't what I asked for." Which process failed?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Requirements Collection** and potentially **Validate Scope** failed.

- **Control Quality** passed (no bugs — it works technically)
- **Validate Scope** failed (the customer doesn't accept it)
- Root cause: **Requirements** were not properly collected or understood

This shows why requirements gathering is SO critical. Building the right thing is more important than building the thing right.

</details>

---

## ✍️ Exercise: Create a WBS

**Scenario: You are managing a project to organize a company Annual Conference for 500 attendees.**

Create a WBS down to Level 3:

```
1.0 Annual Company Conference
├── 1.1 ________________
│   ├── 1.1.1 __________
│   ├── 1.1.2 __________
│   └── 1.1.3 __________
├── 1.2 ________________
│   ├── 1.2.1 __________
│   ├── 1.2.2 __________
│   └── 1.2.3 __________
├── 1.3 ________________
│   ├── 1.3.1 __________
│   └── 1.3.2 __________
├── 1.4 ________________
│   ├── 1.4.1 __________
│   ├── 1.4.2 __________
│   └── 1.4.3 __________
└── 1.5 ________________
    ├── 1.5.1 __________
    └── 1.5.2 __________
```

<details>
<summary>👉 Click to see a sample answer</summary>

```
1.0 Annual Company Conference
├── 1.1 Project Management
│   ├── 1.1.1 Project Planning & Kickoff
│   ├── 1.1.2 Status Meetings & Reporting
│   └── 1.1.3 Project Closure & Lessons Learned
├── 1.2 Venue & Logistics
│   ├── 1.2.1 Venue Selection & Booking
│   ├── 1.2.2 Catering Arrangements
│   └── 1.2.3 AV Equipment & Technology Setup
├── 1.3 Content & Speakers
│   ├── 1.3.1 Speaker Identification & Invitation
│   └── 1.3.2 Agenda & Schedule Design
├── 1.4 Marketing & Registration
│   ├── 1.4.1 Promotional Materials & Campaign
│   ├── 1.4.2 Registration System Setup
│   └── 1.4.3 Attendee Communication
└── 1.5 Event Execution & Follow-up
    ├── 1.5.1 On-site Event Management
    └── 1.5.2 Post-Event Survey & Report
```

</details>

---

## ⚠️ Common Mistakes

### Mistake 1: Confusing WBS with a task list

The WBS shows **deliverables**, not activities. "Write code" is an activity. "Login Module" is a deliverable.

### Mistake 2: Not applying the 100% Rule

If your WBS doesn't capture ALL the project work, you'll miss scope and underestimate the project.

### Mistake 3: Allowing scope creep "because it's small"

Even small changes add up. Always go through change control.

---

## 🎯 Professional Tips

### Tip 1: Get the Team Involved in WBS Creation

> "The people doing the work should help break down the work. This improves accuracy and buy-in."

### Tip 2: PMP Exam on Scope

- WBS is ALWAYS the answer when asked about "defining the scope of work"
- **Validate Scope** = Customer acceptance
- **Control Quality** = Technical verification
- Scope Creep = Bad (uncontrolled); Gold Plating = Bad (unnecessary extras)

---

## 🧠 Memory Techniques & Mnemonics

### Scope Processes — "PCDC VaC" (Please Can Daddy Cook? Very Appetizing Chicken!)

- **P**lan Scope Management
- **C**ollect Requirements
- **D**efine Scope
- **C**reate WBS
- **Va**lidate Scope (customer acceptance)
- **C**ontrol Scope (prevent scope creep)

### WBS Rule — "100% Rule"

The WBS must capture **100% of the project scope**. No less, no more. If it's not in the WBS, it's NOT in the project!

### Validate vs. Control — "VC = Very Clear"

- **V**alidate Scope = **V**ictory lap → Customer ACCEPTS the deliverables
- **C**ontrol Scope = **C**atching problems → PM PREVENTS scope creep

### Scope Creep vs. Gold Plating

- **Scope Creep** = UNCONTROLLED changes (sneaky extras without approval)
- **Gold Plating** = UNAUTHORIZED extras added by the team ("let me add this cool feature")
- Both are BAD! All changes must go through change control.

---

## 🏛️ PMI-isms for Scope Management

```
┌──────────────────────────────────────────────────────────────┐
│  1. WBS is the CORNERSTONE of project planning              │
│  2. Validate Scope = formal ACCEPTANCE by customer          │
│  3. Control Quality ≠ Validate Scope (tech check vs accept) │
│  4. Work NOT in the WBS is NOT in the project               │
│  5. Requirements must be TRACED back to business objectives │
│  6. Scope baseline = Scope statement + WBS + WBS Dictionary │
│  7. Gold plating is NEVER acceptable                         │
│  8. Scope creep is managed through change control           │
│  9. Product scope = features; Project scope = work to do    │
│ 10. Decomposition stops at WORK PACKAGES (lowest WBS level) │
│ 11. Activities come from work packages (not WBS directly)   │
│ 12. Requirements traceability matrix links needs to tests    │
└──────────────────────────────────────────────────────────────┘
```

---

## 📝 Lesson Summary

```
┌──────────────────────────────────────────────────────────────┐
│                    MODULE 07 SUMMARY                          │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ✅ Scope Management = What's IN and OUT of the project      │
│                                                              │
│  ✅ WBS = Hierarchical decomposition of ALL project work     │
│     (100% Rule: captures everything)                         │
│                                                              │
│  ✅ Work Package = Lowest level of WBS (8-80 hours)          │
│                                                              │
│  ✅ Scope Baseline = Scope Statement + WBS + WBS Dictionary  │
│                                                              │
│  ✅ Scope Creep = Uncontrolled changes (BAD!)                │
│  ✅ Gold Plating = Unnecessary extras (ALSO BAD!)            │
│                                                              │
│  ✅ Validate Scope = Customer acceptance                     │
│  ✅ Control Quality = Technical verification                 │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

**[⬅️ Previous: Module 06 — Integration Management](Module-06-Integration-Management.md)** | **[➡️ Next: Module 08 — Schedule Management](Module-08-Schedule-Management.md)**

---

_📘 Stage 2: Intermediate Level | Module 7 of 25 | PMP Learning Program_
