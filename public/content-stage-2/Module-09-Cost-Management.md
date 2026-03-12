# Module 09: Cost Management

## 📘 Stage 2: Intermediate Level — Planning and Managing Projects

---

```
📍 You are here: Module 9 of 25
⬅️ Previous: Module 08 - Schedule Management
➡️ Next: Module 10 - Quality Management
```

---

## 🎯 Learning Objectives

After completing this lesson, you will be able to:

- Estimate project costs using multiple techniques
- Create a project budget with contingency and management reserves
- Understand and calculate Earned Value Management (EVM) metrics
- Interpret EVM indicators to determine project health
- Control costs throughout the project

---

## 💡 What Is Cost Management? — The Simple Explanation

Cost Management answers: **"HOW MUCH will this project cost, and are we staying within budget?"**

```
┌──────────────────────────────────────────────────────────────┐
│              COST MANAGEMENT PROCESSES                        │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  1. Plan Cost Management        (How we'll manage costs)    │
│  2. Estimate Costs              (How much will it cost?)    │
│  3. Determine Budget            (Set the cost baseline)     │
│  4. Control Costs               (Track and manage spending) │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 💰 Cost Estimation Techniques

| Technique                          | Accuracy     | Description                                  |
| ---------------------------------- | ------------ | -------------------------------------------- |
| **Rough Order of Magnitude (ROM)** | -25% to +75% | Very early, ballpark estimate                |
| **Analogous**                      | -15% to +25% | Based on similar past projects               |
| **Parametric**                     | -10% to +15% | Math formula (e.g., $200/sq ft × 2000 sq ft) |
| **Bottom-Up**                      | -5% to +10%  | Sum of all detailed work package estimates   |
| **Three-Point (PERT)**             | -5% to +10%  | (O + 4M + P) / 6 applied to costs            |

```
ACCURACY RANGE OVER TIME:

    ┌─ ROM ──────────────── Very Wide Range
    │
    ├─ Analogous ────────── Moderate Range
    │
    ├─ Parametric ───────── Narrower Range
    │
    └─ Bottom-Up ────────── Most Precise

    Initiation → Planning → Executing → Closing
    (Less detailed)         (More detailed)
```

---

## 📊 Building the Budget

```
┌──────────────────────────────────────────────────────────────┐
│              FROM ESTIMATES TO BUDGET                         │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  Work Package Cost Estimates                                 │
│  ├── Activity 1: $10,000                                    │
│  ├── Activity 2: $25,000                                    │
│  ├── Activity 3: $15,000                                    │
│  └── Activity 4: $30,000                                    │
│  ────────────────────────                                    │
│  = $80,000 (Total Estimates)                                │
│                                                              │
│  + Contingency Reserve: $12,000 (15%)                       │
│    (For KNOWN risks — managed by PM)                        │
│  ────────────────────────                                    │
│  = $92,000 (COST BASELINE) ← Used for EVM tracking         │
│                                                              │
│  + Management Reserve: $8,000                                │
│    (For UNKNOWN risks — managed by Sponsor/Management)      │
│  ────────────────────────                                    │
│  = $100,000 (PROJECT BUDGET / TOTAL FUNDING)                │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Key Distinction:

```
┌─────────────────────┬──────────────────────┐
│ CONTINGENCY RESERVE │ MANAGEMENT RESERVE   │
├─────────────────────┼──────────────────────┤
│ For KNOWN risks     │ For UNKNOWN risks    │
│ ("Known unknowns")  │ ("Unknown unknowns") │
│ Part of cost        │ NOT part of cost     │
│ baseline            │ baseline             │
│ Controlled by PM    │ Controlled by        │
│                     │ management/sponsor   │
│ Example: Weather    │ Example: Unforeseen  │
│ delays in outdoor   │ regulatory change    │
│ project             │                      │
└─────────────────────┴──────────────────────┘
```

---

## 📈 Earned Value Management (EVM) — THE Key PMP Concept

EVM is the **#1 most tested cost concept** on the PMP exam. Master it!

### The 3 Core EVM Values

```
┌──────────────────────────────────────────────────────────────┐
│                    EVM CORE VALUES                            │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  PV (Planned Value)    = What we PLANNED to spend by now    │
│                          "The budget for work PLANNED"       │
│                                                              │
│  EV (Earned Value)     = Value of work ACTUALLY completed   │
│                          "The budget for work DONE"          │
│                                                              │
│  AC (Actual Cost)      = What we ACTUALLY spent             │
│                          "The real money spent"              │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### 🧠 Memory Technique: "The House Painting Analogy"

You're painting your house. Budget: $1,000 for 10 rooms.

```
Plan: Paint 5 rooms by end of Week 1 ($500 planned)

Actual at end of Week 1:
  - You painted 4 rooms (80% of planned work)
  - You spent $600 (more than planned!)

EVM Calculations:
  PV = $500 (planned to complete $500 worth of work)
  EV = $400 (actually completed $400 worth of work → 4 rooms)
  AC = $600 (actually SPENT $600)
```

### EVM Formulas — The Big Table

| Metric                               | Formula           | Meaning                       | Good Value           |
| ------------------------------------ | ----------------- | ----------------------------- | -------------------- |
| **SV** (Schedule Variance)           | EV - PV           | Ahead or behind schedule?     | Positive = ahead     |
| **CV** (Cost Variance)               | EV - AC           | Over or under budget?         | Positive = under     |
| **SPI** (Schedule Performance Index) | EV / PV           | Schedule efficiency           | > 1.0 = ahead        |
| **CPI** (Cost Performance Index)     | EV / AC           | Cost efficiency               | > 1.0 = under budget |
| **EAC** (Estimate at Completion)     | BAC / CPI         | Forecasted total cost         | Close to BAC = good  |
| **ETC** (Estimate to Complete)       | EAC - AC          | Cost to finish remaining      | Lower = better       |
| **VAC** (Variance at Completion)     | BAC - EAC         | Expected final variance       | Positive = good      |
| **TCPI** (To-Complete Perf. Index)   | (BAC-EV)/(BAC-AC) | Required efficiency to finish | < 1.0 = achievable   |

### 🧠 Memory Technique for Variances

```
ALL VARIANCES: EV comes FIRST!
  SV = EV - PV   (Schedule: EV minus PV)
  CV = EV - AC   (Cost: EV minus AC)

ALL INDICES: EV is on TOP!
  SPI = EV / PV  (Schedule: EV over PV)
  CPI = EV / AC  (Cost: EV over AC)

POSITIVE = GOOD (under budget or ahead of schedule)
NEGATIVE = BAD (over budget or behind schedule)
> 1.0 = GOOD,  < 1.0 = BAD
```

### Worked Example

```
PROJECT: Build a Website
BAC (Budget at Completion) = $100,000
Planned: 50% complete by mid-project
Actual:  40% complete, spent $55,000

PV = $100,000 × 50% = $50,000
EV = $100,000 × 40% = $40,000
AC = $55,000

SV = EV - PV = $40,000 - $50,000 = -$10,000 🔴 Behind schedule!
CV = EV - AC = $40,000 - $55,000 = -$15,000 🔴 Over budget!
SPI = EV/PV = $40,000/$50,000 = 0.80 🔴 Only 80% schedule efficiency
CPI = EV/AC = $40,000/$55,000 = 0.73 🔴 Only 73 cents per dollar!

EAC = BAC/CPI = $100,000/0.73 = $136,986 🔴 Will cost ~$137K!
ETC = EAC - AC = $136,986 - $55,000 = $81,986
VAC = BAC - EAC = $100,000 - $136,986 = -$36,986 🔴 ~$37K over!
```

### Visual: EVM S-Curve

```
Cost ($)
    ▲
    │                              ╱ AC (Actual Cost)
    │                           ╱╱
    │                        ╱╱╱    ← Over budget!
    │                     ╱╱╱
    │                  ╱╱╱──── PV (Planned Value)
    │               ╱╱╱  ╱╱╱
    │            ╱╱╱  ╱╱╱
    │         ╱╱╱ ╱╱╱
    │       ╱╱╱╱╱   EV (Earned Value)
    │    ╱╱╱╱╱ ← Behind schedule!
    │ ╱╱╱╱╱
    │╱╱╱
    └──────────────────────────────────▶ Time
              ↑
          TODAY │CV│= gap between EV and AC
                │SV│= gap between EV and PV
```

---

## ❓ Interactive Questions

### Question 1: EVM Calculation

**Project data: BAC = $200,000. At month 6, PV = $120,000, EV = $100,000, AC = $130,000.**

Calculate: SV, CV, SPI, CPI, EAC

<details>
<summary>👉 Click to reveal the answer</summary>

```
SV = EV - PV = $100K - $120K = -$20,000 🔴 Behind schedule
CV = EV - AC = $100K - $130K = -$30,000 🔴 Over budget
SPI = EV/PV = $100K/$120K = 0.83 🔴 83% schedule efficiency
CPI = EV/AC = $100K/$130K = 0.77 🔴 77 cents per dollar
EAC = BAC/CPI = $200K/0.77 = $259,740 🔴 Will cost ~$260K
```

This project is in TROUBLE — behind schedule AND over budget!

</details>

---

### Question 2: Interpret the Numbers

**CPI = 1.15 and SPI = 0.90. What does this tell you?**

<details>
<summary>👉 Click to reveal the answer</summary>

- **CPI = 1.15** → Under budget! Getting $1.15 of value for every $1 spent. 🟢
- **SPI = 0.90** → Behind schedule! Only 90% of planned work is done. 🔴

**Interpretation:** The project is spending money efficiently but not working fast enough. The PM should focus on schedule recovery (perhaps fast-tracking or crashing critical path activities).

</details>

---

### Question 3: Reserve Scenario

**Your project has a $500K total budget, including $50K contingency reserve and $30K management reserve. A known risk has materialized, costing $40K. Can you use reserve funds?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Yes — use the Contingency Reserve.** Since this is a KNOWN risk, the contingency reserve is appropriate:

- Contingency Reserve: $50K → Use $40K → Remaining: $10K ✅
- Management Reserve: $30K → NOT used (it's for unknown risks)
- The PM can authorize contingency reserve use
- Management reserve requires sponsor/management approval

</details>

---

## ✍️ Exercise: EVM Practice

**Complete the table:**

| Metric | Formula   | Your Calculation | Result   |
| ------ | --------- | ---------------- | -------- |
| BAC    | Given     |                  | $500,000 |
| PV     | Given     |                  | $250,000 |
| EV     | Given     |                  | $200,000 |
| AC     | Given     |                  | $275,000 |
| SV     | EV - PV   |                  | ?        |
| CV     | EV - AC   |                  | ?        |
| SPI    | EV / PV   |                  | ?        |
| CPI    | EV / AC   |                  | ?        |
| EAC    | BAC / CPI |                  | ?        |
| ETC    | EAC - AC  |                  | ?        |
| VAC    | BAC - EAC |                  | ?        |

<details>
<summary>👉 Click to reveal answers</summary>

| Metric | Calculation      | Result        | Status            |
| ------ | ---------------- | ------------- | ----------------- |
| SV     | $200K - $250K    | **-$50,000**  | 🔴 Behind         |
| CV     | $200K - $275K    | **-$75,000**  | 🔴 Over           |
| SPI    | $200K / $250K    | **0.80**      | 🔴 80%            |
| CPI    | $200K / $275K    | **0.73**      | 🔴 73%            |
| EAC    | $500K / 0.73     | **$684,932**  | 🔴 $185K over!    |
| ETC    | $684,932 - $275K | **$409,932**  | Still need ~$410K |
| VAC    | $500K - $684,932 | **-$184,932** | 🔴 ~$185K over    |

</details>

---

## ⚠️ Common Mistakes

### Mistake 1: Confusing EV with AC

- **EV** = Value of work DONE (measured against the PLAN)
- **AC** = Money actually SPENT

### Mistake 2: Forgetting that "positive = good" for variances

SV and CV: Positive means good, negative means bad.

### Mistake 3: Using management reserve without proper authority

Only management/sponsor can approve management reserve usage.

---

## 🎯 Professional Tips

### Tip 1: CPI Rarely Improves

> "Research shows that once a project's CPI drops below 0.80, it almost NEVER recovers. Early detection is critical!"

### Tip 2: PMP Exam EVM Strategy

1. Write down ALL EVM formulas at the start of the exam (brain dump)
2. Remember: EV is ALWAYS in the formula (first for variances, on top for indices)
3. Positive/above 1.0 = GOOD; Negative/below 1.0 = BAD

---

## 🧠 Memory Techniques & Mnemonics

### EVM Core — "EV is ALWAYS First"

For variances: **EV** - something = variance

- **SV** = EV - PV (Schedule Variance)
- **CV** = EV - AC (Cost Variance)

For indices: **EV** / something = index

- **SPI** = EV / PV (Schedule Performance Index)
- **CPI** = EV / AC (Cost Performance Index)

### Good or Bad? — "Positive & Above 1.0 = GOOD"

- Variance **positive** = GOOD (under budget or ahead of schedule)
- Index **above 1.0** = GOOD (getting more value per dollar/day)

### EAC Formulas — "Which EAC?"

- **Typical**: EAC = BAC / CPI ← "Past performance continues" (MOST COMMON on exam)
- **Atypical**: EAC = AC + (BAC - EV) ← "Past was a one-time event"
- **New estimate**: EAC = AC + Bottom-up ETC ← "Re-estimate remaining work"

### TCPI — "What CPI do I NEED going forward?"

- TCPI = (BAC - EV) / (BAC - AC) ← Remaining work / Remaining budget
- If TCPI > 1 → You need to be MORE efficient, harder to achieve!

---

## 🏛️ PMI-isms for Cost Management

```
┌──────────────────────────────────────────────────────────────┐
│  1. EVM is the PRIMARY tool for measuring project health    │
│  2. CPI rarely recovers once below 0.80 — catch it early!  │
│  3. EV is ALWAYS part of the formula                         │
│  4. Budget at Completion (BAC) = total planned budget       │
│  5. Contingency reserves are for KNOWN risks (PM controls)  │
│  6. Management reserves are for UNKNOWN risks (mgmt controls)│
│  7. Cost baseline = budget WITHOUT management reserves      │
│  8. Funding requirements include management reserves        │
│  9. Analogous = fast but less accurate; Parametric = formula│
│ 10. Bottom-up estimating = most ACCURATE (but most effort)  │
│ 11. Three-point estimate reduces BIAS in single estimates   │
│ 12. ALWAYS report EVM values honestly — no hiding bad news  │
└──────────────────────────────────────────────────────────────┘
```

---

## 📝 Lesson Summary

```
┌──────────────────────────────────────────────────────────────┐
│                    MODULE 09 SUMMARY                          │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ✅ Cost Estimation: ROM → Analogous → Parametric → Bottom-Up│
│                                                              │
│  ✅ Budget = Estimates + Contingency Reserve (known risks)   │
│            + Management Reserve (unknown risks)              │
│                                                              │
│  ✅ EVM Core: PV (planned), EV (earned), AC (actual)         │
│                                                              │
│  ✅ Variances: SV = EV-PV, CV = EV-AC (positive = good)     │
│  ✅ Indices: SPI = EV/PV, CPI = EV/AC (>1.0 = good)        │
│  ✅ Forecast: EAC = BAC/CPI                                  │
│                                                              │
│  ✅ CPI rarely recovers once it drops below 0.80            │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

**[⬅️ Previous: Module 08 — Schedule Management](Module-08-Schedule-Management.md)** | **[➡️ Next: Module 10 — Quality Management](Module-10-Quality-Management.md)**

---

_📘 Stage 2: Intermediate Level | Module 9 of 25 | PMP Learning Program_
