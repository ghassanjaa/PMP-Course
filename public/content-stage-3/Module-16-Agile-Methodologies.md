# Module 16: Agile Methodologies

## 📙 Stage 3: Advanced Level — Leadership, Risk, and Strategic Delivery

---

```
📍 You are here: Module 16 of 25
⬅️ Previous: Module 15 - Stakeholder Management
➡️ Next: Module 17 - Hybrid Approaches
```

---

## 🎯 Learning Objectives

After completing this lesson, you will be able to:

- Understand the Agile Manifesto and its 12 principles
- Explain the Scrum framework (roles, events, artifacts)
- Understand Kanban and its principles
- Compare Agile approaches: Scrum, Kanban, XP, Lean
- Apply Agile estimation and planning techniques
- Understand when to use Agile vs. Predictive

---

## 💡 What Is Agile?

> **Agile is not a single methodology — it's a MINDSET based on iterative and incremental delivery of value.**

```
PREDICTIVE (Waterfall):
Plan everything → Build everything → Deliver at the end
[===========================================] → 📦 One big delivery

AGILE (Iterative):
Plan a little → Build a little → Deliver → Repeat
[====] → 📦 [====] → 📦 [====] → 📦 [====] → 📦
Sprint1   Sprint2    Sprint3    Sprint4
```

---

## 📜 The Agile Manifesto (4 Values)

```
┌──────────────────────────────────────────────────────────────┐
│              THE AGILE MANIFESTO (2001)                       │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  We value:                                                   │
│                                                              │
│  INDIVIDUALS & INTERACTIONS  over  Processes & tools         │
│  WORKING SOFTWARE            over  Comprehensive docs        │
│  CUSTOMER COLLABORATION      over  Contract negotiation      │
│  RESPONDING TO CHANGE        over  Following a plan          │
│                                                              │
│  While items on the right have value,                        │
│  we value items on the LEFT more.                            │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### The 12 Agile Principles (Grouped)

```
CUSTOMER VALUE:
1. Highest priority = satisfy customer through early & continuous delivery
2. Welcome changing requirements, even late in development
3. Deliver working software frequently (weeks, not months)

TEAM & COLLABORATION:
4. Business people & developers work together DAILY
5. Build projects around MOTIVATED individuals
6. Face-to-face conversation is the most effective communication
7. Working software is the primary measure of progress

SUSTAINABLE & QUALITY:
8. Agile promotes sustainable development pace
9. Continuous attention to technical excellence
10. Simplicity — maximize the amount of work NOT done

SELF-ORGANIZATION & IMPROVEMENT:
11. Best architectures emerge from self-organizing teams
12. Team regularly reflects and adjusts behavior (retrospectives)
```

### 🧠 Analogy: Agile = Making a TV Series

```
PREDICTIVE = Making a Movie
  Script everything → Film everything → Release once
  (If audience doesn't like it... too late!)

AGILE = Making a TV Series
  Write Season 1 → Release → Get feedback → Adjust Season 2
  (Each episode = a sprint, each season = a release)
  (Can adapt the story based on audience reaction!)
```

---

## 📊 Scrum Framework — The Most Popular Agile Approach

### Scrum Overview

```
┌──────────────────────────────────────────────────────────────┐
│                    THE SCRUM FRAMEWORK                        │
│                                                              │
│  ┌──────────┐    ┌─────────────────────────────────┐        │
│  │ PRODUCT  │    │         SPRINT (1-4 weeks)       │        │
│  │ BACKLOG  │───▶│ ┌──────────┐                    │        │
│  │ (Ordered │    │ │  SPRINT  │  Daily ┌────────┐  │        │
│  │  list of │    │ │  BACKLOG │  Scrum │ Working│  │        │
│  │  features│    │ │  (Sprint │──────▶│Product │  │        │
│  │  & items)│    │ │   items) │       │INCREMENT│  │        │
│  └──────────┘    │ └──────────┘       └────────┘  │        │
│                  │                                  │        │
│                  │ Sprint    Sprint      Sprint     │        │
│                  │ Planning → Work ──→ Review  ──┐ │        │
│                  │                     Retro  ◀──┘ │        │
│                  └─────────────────────────────────┘        │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Scrum Roles (The Scrum Team)

| Role                 | Responsibility                                                        | NOT Like...                                     |
| -------------------- | --------------------------------------------------------------------- | ----------------------------------------------- |
| **Product Owner**    | Owns the product backlog, defines priorities, represents the customer | NOT a traditional PM — focused on WHAT to build |
| **Scrum Master**     | Facilitates Scrum, removes impediments, coaches the team              | NOT a manager — a servant-leader                |
| **Development Team** | Self-organizing team that delivers the increment (3-9 people)         | NOT told HOW to do the work                     |

```
┌───────────────┐
│ PRODUCT OWNER │ "WHAT to build and in what order"
│  • Owns backlog│
│  • Prioritizes │
│  • Accepts work│
└───────┬───────┘
        │ collaborates
┌───────▼───────┐
│  SCRUM MASTER │ "Protects the PROCESS"
│  • Facilitates │
│  • Removes     │
│    impediments │
│  • Coaches     │
└───────┬───────┘
        │ serves
┌───────▼───────┐
│   DEV TEAM    │ "HOW to build it"
│  • Self-org   │
│  • Cross-func │
│  • Delivers   │
│    increment  │
└───────────────┘
```

### Scrum Events (Ceremonies)

| Event                    | Purpose                             | Timebox             | Who Attends         |
| ------------------------ | ----------------------------------- | ------------------- | ------------------- |
| **Sprint Planning**      | Plan what to deliver this sprint    | 8 hrs (4-wk sprint) | Whole Scrum Team    |
| **Daily Scrum**          | Sync, identify impediments          | 15 minutes          | Dev Team            |
| **Sprint Review**        | Demo work; get stakeholder feedback | 4 hrs (4-wk sprint) | Team + Stakeholders |
| **Sprint Retrospective** | How to improve the process          | 3 hrs (4-wk sprint) | Scrum Team          |

**The Daily Scrum — 3 Questions:**

```
1. What did I do YESTERDAY?
2. What will I do TODAY?
3. Any IMPEDIMENTS blocking me?
```

### Scrum Artifacts

| Artifact            | Description                                      | Transparency       |
| ------------------- | ------------------------------------------------ | ------------------ |
| **Product Backlog** | Ordered list of everything the product needs     | Product Goal       |
| **Sprint Backlog**  | Items selected for Sprint + plan to deliver them | Sprint Goal        |
| **Increment**       | Sum of all completed items — must be usable      | Definition of Done |

---

## 📊 Kanban

```
┌──────────────────────────────────────────────────────────────┐
│                    KANBAN BOARD                               │
│                                                              │
│  TO DO (5)    │  IN PROGRESS (3)  │  REVIEW (2)  │  DONE    │
│  ─────────    │  ──────────────   │  ─────────   │  ────    │
│  ┌─────┐      │  ┌─────┐          │  ┌─────┐     │  ┌─────┐ │
│  │Task F│     │  │Task C│          │  │Task A│     │  │Task 1│ │
│  └─────┘      │  └─────┘          │  └─────┘     │  └─────┘ │
│  ┌─────┐      │  ┌─────┐          │  ┌─────┐     │  ┌─────┐ │
│  │Task G│     │  │Task D│          │  │Task B│     │  │Task 2│ │
│  └─────┘      │  └─────┘          │               │  └─────┘ │
│  ┌─────┐      │  ┌─────┐          │               │  ┌─────┐ │
│  │Task H│     │  │Task E│          │               │  │Task 3│ │
│  └─────┘      │  └─────┘          │               │  └─────┘ │
│               │                   │               │          │
│  WIP Limit: 5│  WIP Limit: 3     │ WIP Limit: 2  │No limit  │
└──────────────────────────────────────────────────────────────┘
```

**Kanban Principles:**

1. **Visualize** the workflow
2. **Limit Work in Progress (WIP)** — don't start too many things
3. **Manage flow** — focus on throughput
4. **Make policies explicit** — everyone knows the rules
5. **Implement feedback loops** — regular review points
6. **Improve collaboratively** — evolve experimentally

**Key Metrics:**

- **Lead Time** = Time from request to delivery
- **Cycle Time** = Time from work started to work completed
- **Throughput** = Number of items delivered per time period

---

## 📊 Agile Estimation

### Story Points & Relative Sizing

```
STORY POINTS use the Fibonacci Sequence:
1, 2, 3, 5, 8, 13, 21...

T-Shirt Sizing:    Fibonacci Equivalent:
XS ─────────────── 1-2 points
S  ─────────────── 3 points
M  ─────────────── 5 points
L  ─────────────── 8 points
XL ─────────────── 13 points
XXL ────────────── 21+ points (BREAK IT DOWN!)
```

### Velocity

```
VELOCITY = Story points completed per sprint

Sprint 1: 20 points completed
Sprint 2: 25 points completed
Sprint 3: 22 points completed

Average Velocity = (20+25+22) / 3 = ~22 points/sprint

If backlog = 200 points remaining:
Sprints needed ≈ 200 / 22 ≈ 9-10 sprints
```

### Burndown Chart

```
Story
Points
  100│╲
   80│  ╲  Ideal burndown (straight line)
   60│    ╲___
   40│    ╱   ╲___  Actual burndown
   20│   ╱        ╲___
    0│──────────────────╲──
    └──────────────────────
     S1  S2  S3  S4  S5  S6
```

---

## 📊 Agile vs. Predictive Comparison

| Factor               | Predictive (Waterfall)        | Agile                     |
| -------------------- | ----------------------------- | ------------------------- |
| Requirements         | Fixed upfront                 | Evolve over time          |
| Planning             | Comprehensive upfront         | Adaptive, iterative       |
| Delivery             | One delivery at end           | Frequent increments       |
| Changes              | Controlled, costly            | Welcomed, expected        |
| Customer Involvement | Beginning & end               | Throughout                |
| Documentation        | Heavy                         | Light ("just enough")     |
| Risk                 | High at end (late feedback)   | Low (frequent feedback)   |
| Best for             | Stable, well-understood scope | Uncertain, evolving needs |

---

## ❓ Interactive Questions

### Question 1: Scrum Roles

**In Scrum, who prioritizes the product backlog?**

<details>
<summary>👉 Click to reveal the answer</summary>

**The Product Owner.** The PO is the SOLE person responsible for managing and ordering the product backlog. The development team may provide input, but the PO has final authority on priority.

</details>

### Question 2: Velocity Forecast

**Your team's velocity over 4 sprints: 18, 22, 20, 24. The remaining backlog is 150 story points. How many sprints to complete?**

<details>
<summary>👉 Click to reveal the answer</summary>

Average Velocity = (18+22+20+24) / 4 = 84/4 = **21 points/sprint**
Sprints needed = 150 / 21 = **~7.1 sprints → 8 sprints** (round up)

</details>

### Question 3: Kanban WIP

**Your Kanban board's "In Progress" column has a WIP limit of 3. All 3 slots are full. A developer finishes their task and wants to pull a new one, but another developer is struggling. What should happen?**

<details>
<summary>👉 Click to reveal the answer</summary>

The developer who finished should **help the struggling developer** first. In Kanban, the goal is to **finish work** (improve flow), not start new work. Only when a slot opens in "In Progress" should new work be pulled. This is the essence of WIP limits — they force collaboration and prevent bottlenecks.

</details>

---

## ⚠️ Common Mistakes & Exam Traps

```
┌──────────────────────────────────────────────────────────────┐
│                AGILE EXAM TRAPS                               │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ❌ TRAP: Scrum Master assigns tasks to the team            │
│  ✅ FIX:  Team is SELF-ORGANIZING — they choose their work  │
│                                                              │
│  ❌ TRAP: Product Owner writes all user stories alone        │
│  ✅ FIX:  PO prioritizes backlog; team collaborates on      │
│           stories and estimates                               │
│                                                              │
│  ❌ TRAP: Sprint can be extended for unfinished work         │
│  ✅ FIX:  Sprint is TIME-BOXED — never extended!            │
│           Unfinished work goes back to the backlog           │
│                                                              │
│  ❌ TRAP: Daily standup is a status report to the SM         │
│  ✅ FIX:  It's team-to-TEAM synchronization                 │
│                                                              │
│  ❌ TRAP: Velocity is used to compare teams                  │
│  ✅ FIX:  Velocity is for ONE team's planning only          │
│           NEVER compare velocities between teams             │
│                                                              │
│  ❌ TRAP: Kanban has sprints                                  │
│  ✅ FIX:  Kanban has NO sprints — it uses continuous flow    │
│           with WIP limits                                    │
│                                                              │
│  ❌ TRAP: Retrospective is optional                          │
│  ✅ FIX:  It's ESSENTIAL — continuous improvement is core    │
│           to Agile. Never skip the retro!                    │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 🧠 Memory Techniques & Mnemonics

### Scrum Events — "SPRINT DRRS" (Sprint + Daily, Review, Retro, Sprint Planning)

- **Sprint** = The container (2-4 weeks)
- **D**aily Standup (15 min, same time/place)
- **R**eview (demo to stakeholders at sprint end)
- **R**etrospective (team reflects on process)
- **S**print Planning (what + how for this sprint)

### Scrum Roles — "POS" (Product Owner, Organization/SM, Self-organizing team)

- **P**roduct Owner = WHAT to build (prioritizes backlog)
- **O** = Scrum Master = HOW to improve (servant leader, removes impediments)
- **S** = Self-organizing team = WHO does the work

### Agile Manifesto — "IRWC" (Individuals, Responding, Working, Customer)

Value LEFT over right:

- **I**ndividuals & interactions > processes & tools
- **R**esponding to change > following a plan
- **W**orking software > comprehensive documentation
- **C**ustomer collaboration > contract negotiation

### XP Practices — "PRCT" (Pair, Refactor, CI, TDD)

- **P**air Programming
- **R**efactoring
- **C**ontinuous Integration
- **T**est-Driven Development

---

## 🏛️ PMI-isms for Agile

```
┌──────────────────────────────────────────────────────────────┐
│  1. Agile is VALUE-driven, not plan-driven                  │
│  2. Self-organizing teams choose HOW to do the work         │
│  3. Servant leadership is the #1 leadership style in Agile  │
│  4. Working product > comprehensive documentation           │
│  5. Time-boxing is NON-NEGOTIABLE (don't extend sprints)    │
│  6. Retrospectives drive CONTINUOUS IMPROVEMENT              │
│  7. Velocity is for team planning ONLY — never compare teams│
│  8. The Product Owner speaks with ONE voice for stakeholders │
│  9. WIP limits improve FLOW (Kanban's core concept)         │
│ 10. Embrace change, even late in development                │
│ 11. Deliver frequently — shorter timescale preferred        │
│ 12. Face-to-face conversation is the BEST communication     │
└──────────────────────────────────────────────────────────────┘
```

---

## 📝 Lesson Summary

```
┌──────────────────────────────────────────────────────────────┐
│                    MODULE 16 SUMMARY                          │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ✅ Agile = Mindset based on iterative, incremental delivery │
│  ✅ 4 Values + 12 Principles = Agile Manifesto               │
│  ✅ Scrum: Product Owner + Scrum Master + Dev Team           │
│  ✅ Scrum Events: Planning, Daily, Review, Retrospective     │
│  ✅ Kanban: Visualize work, Limit WIP, Manage flow           │
│  ✅ Story Points + Velocity = Agile estimation & forecasting │
│  ✅ Agile = evolving requirements; Predictive = fixed upfront│
│  ✅ ~50% of PMP exam covers Agile/Hybrid!                    │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

**[⬅️ Previous: Module 15 — Stakeholder Management](../Stage-2-Intermediate/Module-15-Stakeholder-Management.md)** | **[➡️ Next: Module 17 — Hybrid Approaches](Module-17-Hybrid-Approaches.md)**

---

_📙 Stage 3: Advanced Level | Module 16 of 25 | PMP Learning Program_
