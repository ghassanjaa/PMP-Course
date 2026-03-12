# Module 15: Stakeholder Management

## 📘 Stage 2: Intermediate Level — Planning and Managing Projects

---

```
📍 You are here: Module 15 of 25
⬅️ Previous: Module 14 - Procurement Management
➡️ Next: Module 16 - Agile Methodologies
```

---

## 🎯 Learning Objectives

After completing this lesson, you will be able to:

- Identify and classify stakeholders systematically
- Analyze stakeholder power, interest, and influence
- Use the Stakeholder Cube and Direction of Influence model
- Build and maintain a Stakeholder Register
- Create stakeholder engagement strategies
- Manage difficult and negative stakeholders
- Use the Issue Log for stakeholder concerns
- Monitor stakeholder engagement throughout the project

---

## 💡 What Is Stakeholder Management?

> **A stakeholder is any person, group, or organization that may affect, be affected by, or perceive itself to be affected by a project decision, activity, or outcome.**

```
┌──────────────────────────────────────────────────────────────┐
│              STAKEHOLDER MANAGEMENT PROCESSES                 │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  1. Identify Stakeholders         (Who are they?)           │
│  2. Plan Stakeholder Engagement   (How to engage each one)  │
│  3. Manage Stakeholder Engagement (Execute the plan)        │
│  4. Monitor Stakeholder Engagement(Track effectiveness)     │
│                                                              │
│  KEY: Stakeholder management is CONTINUOUS —                │
│  not just at the start of the project!                      │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 📋 Stakeholder Register

The output of "Identify Stakeholders" — a living document that captures all stakeholder info:

```
┌──────────────────────────────────────────────────────────────┐
│                   STAKEHOLDER REGISTER                        │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  IDENTIFICATION INFO:                                        │
│  • Name, title, role, contact info                           │
│  • Department/organization                                   │
│  • Location                                                  │
│                                                              │
│  ASSESSMENT INFO:                                            │
│  • Power/Authority level                                     │
│  • Interest level in the project                             │
│  • Influence on project outcomes                             │
│  • Current engagement level                                  │
│  • Desired engagement level                                  │
│  • Classification (internal/external, supporter/resistor)   │
│                                                              │
│  STAKEHOLDER CLASSIFICATION:                                 │
│  • Impact on project                                         │
│  • Phase of most interest                                    │
│  • Requirements and expectations                             │
│  • Potential influence strategy                              │
│                                                              │
│  ⚠️ This document can be SENSITIVE — restrict access!        │
│  (Contains information about perceptions and attitudes)     │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Sample Stakeholder Register Entry

| Field             | Detail                                         |
| ----------------- | ---------------------------------------------- |
| **Name**          | Sarah Chen                                     |
| **Title/Role**    | VP of Operations                               |
| **Department**    | Operations                                     |
| **Power**         | High                                           |
| **Interest**      | Medium                                         |
| **Current Level** | Neutral                                        |
| **Desired Level** | Supportive                                     |
| **Key Concern**   | Impact on existing workflows                   |
| **Strategy**      | Keep Satisfied → monthly demos, involve in UAT |
| **Communication** | Bi-weekly email + monthly face-to-face         |

---

## 📊 Stakeholder Analysis Models

### 1. Power/Interest Grid

```
HIGH  ┌────────────────────┬────────────────────┐
      │  KEEP SATISFIED     │  MANAGE CLOSELY     │
      │  (Meet their needs) │  (Key players!)      │
P     │  Senior Mgmt,       │  Sponsor, Key        │
O     │  Regulators          │  Customer, PM        │
W     ├────────────────────┼────────────────────┤
E     │  MONITOR             │  KEEP INFORMED       │
R     │  (Minimal effort)   │  (Regular updates)   │
      │  General public      │  Team, End users     │
LOW   └────────────────────┴────────────────────┘
      LOW                                      HIGH
                      INTEREST
```

### 2. Stakeholder Cube (3D Extension)

The Stakeholder Cube adds a **third dimension** to the grid for richer analysis:

```
                    POWER
                   ╱     │
                 ╱       │
         HIGH  ╱─────────┼──────────┐
             ╱  ┌────────┼─────┐    │
           ╱    │ MANAGE │     │    │
         ╱──────┤CLOSELY │     │    │  URGENCY
       ╱   KEEP │        │     │   ─┼───────▶
     ╱  SATISFIED│       │     │    │    HIGH
   ╱  ─ ─ ─ ─ ─┼─ ─ ─ ─┤ ─ ─ ┤    │
  │    MONITOR  │  KEEP  │     │    │
  │             │INFORMED│     │    │
  │             │        │     │   ─┼───────▶
  │   LOW       └────────┼─────┘    │    LOW
  └─────────────┬────────┴──────────┘
              LOW ─────────────── HIGH
                      INTEREST

Three dimensions analyzed:
• POWER (authority to influence)
• INTEREST (concern about outcomes)
• URGENCY (need for immediate attention)
```

> **PMP Tip:** The cube helps prioritize when two stakeholders have similar power/interest but different urgency levels.

### 3. Direction of Influence

Stakeholders influence projects from different directions:

```
┌──────────────────────────────────────────────────────────────┐
│              DIRECTION OF INFLUENCE                           │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ⬆️ UPWARD                                                   │
│    Senior management, Sponsor, Steering Committee            │
│    (Higher authority than the PM)                            │
│                                                              │
│  ⬇️ DOWNWARD                                                  │
│    Team members, Supporting staff                            │
│    (Under PM's authority)                                    │
│                                                              │
│  ➡️ OUTWARD                                                   │
│    Customers, Suppliers, Regulators, Public                  │
│    (External to the organization)                            │
│                                                              │
│  ↔️ SIDEWARD                                                  │
│    Other PMs, Department heads, Peer managers                │
│    (Same organizational level)                               │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### 4. Salience Model

```
                    POWER
                    /    \
                   /      \
                  / DEFINITIVE\
                 /  (All 3)    \
                /________________\
               /   |           |  \
              / DOMINANT  DANGEROUS \
             /  (Power+    (Power+   \
            /   Legitimacy) Urgency)   \
           /________________________________\
          /    |        |         |          \
LEGITIMACY  DEPENDENT  DISCRETIONARY  DEMANDING  URGENCY
          (Legit+Urg) (Legit only)  (Urg only)
```

Categorizes stakeholders by 3 attributes: **Power**, **Legitimacy**, **Urgency**

| Class             | Attributes               | Priority  | Example                    |
| ----------------- | ------------------------ | --------- | -------------------------- |
| **Definitive**    | Power+Legitimacy+Urgency | HIGHEST   | Sponsor with urgent issue  |
| **Dominant**      | Power + Legitimacy       | High      | Senior management          |
| **Dangerous**     | Power + Urgency          | High (⚠️) | Angry executive            |
| **Dependent**     | Legitimacy + Urgency     | Moderate  | Employee needing approval  |
| **Dormant**       | Power only               | Low       | Government regulator       |
| **Discretionary** | Legitimacy only          | Low       | NGOs, community groups     |
| **Demanding**     | Urgency only             | Low       | Vocal but powerless person |

### 5. Stakeholder Engagement Assessment Matrix

| Stakeholder | Unaware | Resistant | Neutral | Supportive | Leading |
| ----------- | ------- | --------- | ------- | ---------- | ------- |
| Sponsor     |         |           |         |            | C/D     |
| Customer    |         |           | C       | D          |         |
| Dev Team    |         |           |         | C/D        |         |
| Legal Dept  | C       | D         |         |            |         |
| End Users   | C       |           | D       |            |         |

**C** = Current engagement level | **D** = Desired engagement level

The PM's job: Move stakeholders from **C** to **D**!

### Engagement Levels Explained

```
UNAWARE    → Doesn't know the project exists
RESISTANT  → Actively opposes the project
NEUTRAL    → Knows about it, doesn't care either way
SUPPORTIVE → Supports the project, willing to help
LEADING    → Actively champions and drives the project

Movement strategy:
RESISTANT → show benefits, address fears, involve them
UNAWARE → inform them about the project and its impact
NEUTRAL → show how project affects THEIR work/goals
SUPPORTIVE → give them ownership, ask for advocacy
```

---

## 📝 Issue Log for Stakeholder Management

The Issue Log tracks stakeholder concerns, disputes, and action items:

```
┌─────┬──────────────┬──────────────┬──────────┬───────┬───────┐
│ ID  │ Issue        │ Raised By    │ Priority │ Owner │Status │
├─────┼──────────────┼──────────────┼──────────┼───────┼───────┤
│ 001 │ Data privacy │ Legal Dept   │ High     │ PM    │ Open  │
│     │ concerns     │              │          │       │       │
├─────┼──────────────┼──────────────┼──────────┼───────┼───────┤
│ 002 │ Budget for   │ Finance VP   │ Medium   │ PM    │ In    │
│     │ extra testing│              │          │       │Progress│
├─────┼──────────────┼──────────────┼──────────┼───────┼───────┤
│ 003 │ Training     │ End Users    │ Medium   │ Lead  │ Open  │
│     │ schedule     │              │          │ BA    │       │
├─────┼──────────────┼──────────────┼──────────┼───────┼───────┤
│ 004 │ Go-live date │ Sponsor      │ High     │ PM    │Resolved│
│     │ conflict     │              │          │       │       │
└─────┴──────────────┴──────────────┴──────────┴───────┴───────┘
```

> **PMP Exam:** The Issue Log is created during **Manage Stakeholder Engagement** and updated throughout the project.

---

## 🏗️ Real-World Example: Hospital Construction

| Stakeholder              | Power  | Interest | Strategy       | Engagement         |
| ------------------------ | ------ | -------- | -------------- | ------------------ |
| Hospital Board (Sponsor) | High   | High     | Manage Closely | Weekly meetings    |
| Patients (future)        | Low    | High     | Keep Informed  | Community updates  |
| Construction Crew        | Low    | High     | Keep Informed  | Daily standups     |
| City Council             | High   | Medium   | Keep Satisfied | Monthly reports    |
| Neighboring Businesses   | Low    | Low      | Monitor        | Quarterly updates  |
| Medical Staff (future)   | Medium | High     | Keep Informed  | Design reviews     |
| Environmental Agency     | High   | Medium   | Keep Satisfied | Compliance reports |
| Local Media              | Medium | High     | Keep Informed  | Press releases     |

---

## 🛡️ Managing Difficult Stakeholders

### Types of Difficult Stakeholders

```
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│  😡 THE RESISTOR — Opposes the project actively              │
│     Strategy: Understand WHY, address concerns, involve them │
│                                                              │
│  🙈 THE IGNORER — Doesn't respond or engage                  │
│     Strategy: Find their communication preference,           │
│              show them the impact on THEIR goals             │
│                                                              │
│  🎯 THE SCOPE CREATOR — Always wants to add more             │
│     Strategy: Redirect through change control process        │
│                                                              │
│  👑 THE MICROMANAGER — Wants to control everything            │
│     Strategy: Frequent updates to build trust, set boundaries│
│                                                              │
│  🦈 THE POLITICAL PLAYER — Uses project for personal agenda   │
│     Strategy: Align project benefits to their objectives,    │
│              document everything                              │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Engagement Techniques by Stakeholder Type

| Stakeholder Type      | Technique                                           |
| --------------------- | --------------------------------------------------- |
| **Decision Maker**    | Executive summaries, clear decision points, options |
| **Influencer**        | Early involvement, ask for input, give credit       |
| **End User**          | Demos, prototypes, beta testing, feedback sessions  |
| **Regulator**         | Compliance documentation, formal communications     |
| **Negative/Resistor** | One-on-one meetings, empathy, address root concerns |
| **Champion/Advocate** | Give ownership, ask them to influence others        |

### The ENGAGE Framework

```
E — Establish trust (build relationships early)
N — Navigate their concerns (listen actively)
G — Generate shared understanding (align expectations)
A — Adjust your approach (tailor communication)
G — Get commitment (formalize agreements)
E — Evaluate regularly (monitor engagement)
```

---

## ❓ Interactive Questions

### Question 1: Stakeholder Strategy

**A department head opposes your project because it will automate tasks currently done by their team (they fear job losses). What should you do?**

<details>
<summary>👉 Click to reveal the answer</summary>

1. **Acknowledge** their concern — it's valid and real
2. **Meet privately** to understand their specific fears
3. **Show benefits** — explain how automation frees their team for higher-value work
4. **Involve them** in planning the transition (give them ownership)
5. **Create a plan** for reskilling/redeploying affected staff
6. **Communicate** the organizational support for transitioning employees
7. **Escalate to sponsor** if they remain resistant after genuine engagement

**PMI Approach:** Never ignore resistant stakeholders. Always engage and address root concerns.

</details>

### Question 2: Engagement Assessment

**Your project sponsor was initially "Leading" (highly engaged and championing the project). Now they seem "Neutral" — showing up less and delegating their decisions. What should you do?**

<details>
<summary>👉 Click to reveal the answer</summary>

This is a red flag! A disengaged sponsor puts the entire project at risk.

Actions:

1. **Schedule a one-on-one** meeting with the sponsor
2. **Ask directly** about their priorities and concerns
3. **Reconnect** the project's value to their objectives
4. **Make it easy** for them to stay engaged (concise updates, clear decisions needed)
5. **Assess** if organizational changes are affecting their support
6. If you can't re-engage them, **escalate** to get a new sponsor or additional support

</details>

### Question 3: Stakeholder Cube

**Two stakeholders both have high power and high interest. Stakeholder A has a safety compliance deadline in 2 weeks. Stakeholder B wants feature enhancements. How do you prioritize?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Use the Stakeholder Cube's third dimension: Urgency.**

Stakeholder A has HIGH urgency (compliance deadline) while Stakeholder B has LOW urgency (enhancements can wait). Even though both have high power/interest, Stakeholder A's urgent compliance need takes priority.

This is exactly why the Stakeholder Cube is more useful than a simple Power/Interest grid — it adds urgency as a tiebreaker.

</details>

### Question 4: Direction of Influence

**Your project needs approval from the CFO (your boss's boss) and cooperation from the IT department head (same level as your boss). What directions of influence are these?**

<details>
<summary>👉 Click to reveal the answer</summary>

- CFO (your boss's boss) = **Upward** influence — they have higher authority
- IT Department Head (peer level) = **Sideward** influence — same organizational level

Different influence strategies needed:

- Upward: Build business case, use data, be concise, respect their time
- Sideward: Build relationship, reciprocity, find mutual benefits, negotiate trade-offs

</details>

---

## ✍️ Exercise: Stakeholder Analysis

**Scenario: You're PM for a new Employee Training Platform project.**

1. List at least 8 stakeholders
2. Plot them on a Power/Interest grid
3. Define an engagement strategy for the top 3

<details>
<summary>👉 Click to see a sample answer</summary>

**Stakeholders:**

1. HR Director (Sponsor) — High Power, High Interest → Manage Closely
2. CEO — High Power, Low Interest → Keep Satisfied
3. IT Department — Medium Power, High Interest → Keep Informed
4. Training Managers — Low Power, High Interest → Keep Informed
5. Employees (end users) — Low Power, Medium Interest → Keep Informed
6. External Training Vendor — Low Power, High Interest → Keep Informed
7. Finance VP — High Power, Low Interest → Keep Satisfied
8. Legal/Compliance — Medium Power, Low Interest → Monitor

**Top 3 Strategies:**

1. **HR Director:** Weekly meetings, co-decision on requirements, first to see demos
2. **CEO:** Monthly executive summary, only escalate critical issues
3. **IT Department:** Bi-weekly technical reviews, early involvement in architecture decisions

</details>

---

## ⚠️ Common Mistakes & Exam Traps

```
┌──────────────────────────────────────────────────────────────┐
│              STAKEHOLDER MANAGEMENT EXAM TRAPS                │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ❌ TRAP: Identifying stakeholders only at project start    │
│  ✅ FIX:  Stakeholder identification is CONTINUOUS —        │
│           new stakeholders can emerge at any phase           │
│                                                              │
│  ❌ TRAP: Ignoring resistant stakeholders                    │
│  ✅ FIX:  ENGAGE them! Understand why they resist. PMI      │
│           never recommends ignoring stakeholders              │
│                                                              │
│  ❌ TRAP: Treating all stakeholders the same way            │
│  ✅ FIX:  TAILOR engagement to each stakeholder's power,    │
│           interest, urgency, and preferences                 │
│                                                              │
│  ❌ TRAP: Thinking stakeholder register is public           │
│  ✅ FIX:  It contains SENSITIVE info about attitudes —      │
│           restrict access!                                   │
│                                                              │
│  ❌ TRAP: Skipping the engagement assessment matrix         │
│  ✅ FIX:  Always know CURRENT vs DESIRED engagement         │
│           and have a plan to close the gap                   │
│                                                              │
│  ❌ TRAP: Not using the Issue Log                            │
│  ✅ FIX:  Track ALL stakeholder concerns formally —         │
│           ensures nothing falls through the cracks           │
│                                                              │
│  ❌ TRAP: Trying to make all stakeholders "Leading"         │
│  ✅ FIX:  Not every stakeholder needs to be a champion.     │
│           "Supportive" or even "Neutral" may be fine.       │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 🧠 Memory Techniques & Mnemonics

### Engagement Levels — "**U**nder **R**ain, **N**obody **S**tops **L**aughing"

- **U**naware → **R**esistant → **N**eutral → **S**upportive → **L**eading

### Power/Interest Grid — "**M**onitor, **I**nform, **S**atisfy, **M**anage" (MISM)

- Low Power + Low Interest = **M**onitor
- Low Power + High Interest = Keep **I**nformed
- High Power + Low Interest = Keep **S**atisfied
- High Power + High Interest = **M**anage Closely

### Salience Model — "**P**ower + **L**egitimacy + **U**rgency = **PLU**mbing the depths"

- All 3 = Definitive (highest priority)
- 2 of 3 = Important (moderate priority)
- 1 of 3 = Latent (low priority)

### Direction of Influence — "**U**p **D**own **O**ut **S**ide" (UDOS)

- **U**pward = Boss's boss
- **D**ownward = Your team
- **O**utward = External parties
- **S**ideward = Peer managers

---

## 🏛️ PMI-isms for Stakeholder Management

```
┌──────────────────────────────────────────────────────────────┐
│  1. Identify stakeholders EARLY — the earlier, the better   │
│  2. Stakeholder identification is CONTINUOUS (never stops)  │
│  3. NEVER ignore a stakeholder, even negative ones          │
│  4. Engagement strategy must be TAILORED to each person     │
│  5. The Stakeholder Register is SENSITIVE — protect it      │
│  6. Sponsor engagement is the MOST CRITICAL to manage       │
│  7. Active listening is the #1 tool for managing stakeholders│
│  8. Always address ROOT CAUSES of resistance                │
│  9. Issue Log tracks concerns formally                       │
│ 10. Moving from Resistant to Neutral is progress!           │
│ 11. Not every stakeholder needs to be "Leading"             │
│ 12. Stakeholder management = relationship management        │
└──────────────────────────────────────────────────────────────┘
```

---

## 📝 Lesson Summary

```
┌──────────────────────────────────────────────────────────────┐
│                    MODULE 15 SUMMARY                          │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ✅ Identify stakeholders EARLY and CONTINUOUSLY             │
│  ✅ Stakeholder Register = living doc (SENSITIVE!)           │
│  ✅ Power/Interest grid for classification                   │
│  ✅ Stakeholder Cube adds Urgency as 3rd dimension          │
│  ✅ Direction of Influence: Upward, Downward, Outward, Sideward│
│  ✅ Salience Model: Power + Legitimacy + Urgency             │
│  ✅ Engagement Assessment: Current vs. Desired levels        │
│  ✅ Never ignore negative/resistant stakeholders             │
│  ✅ Issue Log tracks stakeholder concerns formally           │
│  ✅ Tailor engagement strategy to each stakeholder           │
│  ✅ Sponsor engagement is CRITICAL — re-engage if declining  │
│  ✅ Active listening and empathy = most effective tools      │
│                                                              │
│  🏆 STAGE 2 COMPLETE! You've covered all 10 Knowledge Areas │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

```
PROGRESS: ████████████░░░░░░░░ 60% Complete (15/25 modules)
```

---

**[⬅️ Previous: Module 14 — Procurement Management](Module-14-Procurement-Management.md)** | **[➡️ Next: Module 16 — Agile Methodologies](../Stage-3-Advanced/Module-16-Agile-Methodologies.md)**

---

_📘 Stage 2: Intermediate Level | Module 15 of 25 | PMP Learning Program_
