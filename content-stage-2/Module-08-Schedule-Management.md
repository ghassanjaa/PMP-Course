# Module 08: Schedule Management

## 📘 Stage 2: Intermediate Level — Planning and Managing Projects

---

```
📍 You are here: Module 8 of 25
⬅️ Previous: Module 07 - Scope Management
➡️ Next: Module 09 - Cost Management
```

---

## 🎯 Learning Objectives

After completing this lesson, you will be able to:

- Define activities and sequence them with dependencies
- Estimate durations using multiple techniques
- Build a project schedule and Gantt chart
- Calculate the Critical Path
- Apply schedule compression techniques (crashing and fast-tracking)

---

## 💡 What Is Schedule Management? — The Simple Explanation

Schedule Management answers: **"WHEN will everything get done?"**

Think of planning a road trip. You need to know:

- What stops you'll make (activities)
- What order (sequence/dependencies)
- How long each stop takes (duration)
- The total trip time and the route that can't be shortened (critical path)

```
┌──────────────────────────────────────────────────────────────┐
│              SCHEDULE MANAGEMENT PROCESSES                     │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  1. Plan Schedule Management     (How we'll manage schedule) │
│  2. Define Activities            (Identify all tasks)        │
│  3. Sequence Activities          (Put them in order)         │
│  4. Estimate Activity Durations  (How long each takes)       │
│  5. Develop Schedule             (Build the timeline)        │
│  6. Control Schedule             (Keep it on track)          │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 📊 Step 1: Define Activities

Work packages from the WBS get decomposed into **activities**:

```
WBS Work Package          Activities
─────────────────    →    ─────────────────
1.3.1 Wireframes          • Research UX best practices
                          • Sketch initial wireframes
                          • Review with stakeholders
                          • Revise wireframes
                          • Get wireframe approval
```

---

## 🔗 Step 2: Sequence Activities (Dependencies)

### Four Types of Dependencies

```
1. FINISH-TO-START (FS) — Most Common!
   [Task A]────▶[Task B]
   "B can't start until A finishes"
   Example: Can't paint walls until they're built

2. START-TO-START (SS)
   [Task A]
   [Task B]────▶ (B starts when A starts)
   "B can't start until A starts"
   Example: Pouring concrete and leveling start together

3. FINISH-TO-FINISH (FF)
   [Task A]────▶
   [Task B]────▶ (B can't finish until A finishes)
   "B can't finish until A finishes"
   Example: Testing can't finish until coding finishes

4. START-TO-FINISH (SF) — Rarest!
   [Task B]◀────[Task A]
   "B can't finish until A starts"
   Example: Night shift can't end until day shift starts
```

### Leads and Lags

```
LAG (+) = Waiting time between tasks
   [Paint walls]───(+2 days drying)───▶[Hang pictures]

LEAD (-) = Overlap between tasks
   [Pour foundation]───(-3 days overlap)───▶[Order framing materials]
   (Start ordering materials before foundation is fully done)
```

---

## ⏱️ Step 3: Estimate Durations

### Estimation Techniques

| Technique              | Description                            | Accuracy    | When to Use                     |
| ---------------------- | -------------------------------------- | ----------- | ------------------------------- |
| **Analogous**          | Compare to similar past projects       | Low-Medium  | Early estimates, limited info   |
| **Parametric**         | Use mathematical formulas              | Medium-High | When you have historical data   |
| **Three-Point (PERT)** | Optimistic + Most Likely + Pessimistic | Medium-High | When uncertainty exists         |
| **Bottom-Up**          | Estimate each task, sum them up        | High        | Detailed planning phase         |
| **Expert Judgment**    | Ask experienced people                 | Varies      | When historical data is limited |

### Three-Point Estimating (PERT) — PMP Exam Favorite!

```
Formula: Expected Duration = (O + 4M + P) / 6

Where:
  O = Optimistic estimate (best case)
  M = Most Likely estimate (normal case)
  P = Pessimistic estimate (worst case)
```

**Example:**

```
Task: Build Login Page
O (Optimistic):  3 days  (everything goes perfectly)
M (Most Likely): 5 days  (normal scenario)
P (Pessimistic): 13 days (major troubles)

PERT = (3 + 4×5 + 13) / 6 = (3 + 20 + 13) / 6 = 36/6 = 6 days

Standard Deviation (σ) = (P - O) / 6 = (13 - 3) / 6 = 1.67 days
```

### 🧠 Memory Technique

**PERT = "Please Estimate Realistically, Thanks!"**

- **O**ptimistic (best case)
- **4 × M**ost likely (weight it most)
- **P**essimistic (worst case)
- Divide by **6**

---

## 📅 Step 4: The Critical Path Method (CPM)

### What Is the Critical Path?

> **The Critical Path is the LONGEST path through the project network. It determines the SHORTEST possible project duration.**

```
 Example Network:

     ┌──[B:3]──┐
     │          │
 [A:2]──[C:5]──[E:2]──[G:1]
     │          │
     └──[D:4]──┘
            │
         [F:3]────┘

Paths:
 Path 1: A→B→E→G = 2+3+2+1 = 8 days
 Path 2: A→C→E→G = 2+5+2+1 = 10 days  ⭐ CRITICAL PATH!
 Path 3: A→D→F→G = 2+4+3+1 = 10 days  ⭐ ALSO CRITICAL!

Project Duration = 10 days (the longest path)
```

### Key Concepts

| Term                  | Definition                                               |
| --------------------- | -------------------------------------------------------- |
| **Critical Path**     | Longest path = shortest project duration                 |
| **Float (Slack)**     | Time an activity can slip without delaying the project   |
| **Total Float**       | Time activity can slip without delaying PROJECT end date |
| **Free Float**        | Time activity can slip without delaying NEXT activity    |
| **Critical Activity** | Activity on the critical path (zero total float!)        |

```
⚠️ CRITICAL RULE:
Activities on the Critical Path have ZERO float.
If ANY critical activity is delayed, the ENTIRE project is delayed!
```

### Forward and Backward Pass

```
FORWARD PASS (calculate Early Start & Early Finish):
→ Left to Right
→ ES = max(EF of all predecessors)
→ EF = ES + Duration

BACKWARD PASS (calculate Late Start & Late Finish):
← Right to Left
← LF = min(LS of all successors)
← LS = LF - Duration

FLOAT = LS - ES = LF - EF
```

### Worked Example

```
Activities:
A (3 days) → B (4 days) → D (2 days)
A (3 days) → C (6 days) → D (2 days)

           ┌──[B:4]──┐
  [A:3]────┤          ├────[D:2]
           └──[C:6]──┘

Forward Pass:            Backward Pass:
A: ES=0, EF=3           A: LF=3, LS=0
B: ES=3, EF=7           B: LF=9, LS=5
C: ES=3, EF=9           C: LF=9, LS=3
D: ES=9, EF=11          D: LF=11, LS=9

Float:
A: LS-ES = 0-0 = 0  ⭐ CRITICAL
B: LS-ES = 5-3 = 2  (Can slip 2 days)
C: LS-ES = 3-3 = 0  ⭐ CRITICAL
D: LS-ES = 9-9 = 0  ⭐ CRITICAL

Critical Path: A → C → D (11 days)
```

---

## 📊 The Gantt Chart

```
A visual timeline of all project activities:

Task          Week 1  Week 2  Week 3  Week 4  Week 5
──────────────┬───────┬───────┬───────┬───────┬───────
Requirements  ████████│       │       │       │
Design        │  █████████████│       │       │
Development   │       │ ██████████████████████│
Testing       │       │       │    ████████████████
Deployment    │       │       │       │     ████████
──────────────┴───────┴───────┴───────┴───────┴───────
```

---

## ⚡ Schedule Compression Techniques

When the schedule is too long, use these:

### 1. Crashing

```
CRASHING = Add more resources to shorten critical path activities

Before: [Task A: 10 days, 2 developers]
After:  [Task A: 7 days, 4 developers] ← More cost!

Rules:
✅ Only crash CRITICAL PATH activities
✅ Choose the cheapest activity to crash first
⚠️ Crashing ALWAYS increases cost
⚠️ Has diminishing returns
```

### 2. Fast Tracking

```
FAST TRACKING = Do sequential activities in PARALLEL

Before: [Design]────────▶[Development]
After:  [Design]
            [Development]  ← Overlap!

Rules:
✅ Only works with activities that CAN overlap
⚠️ ALWAYS increases risk (rework if design changes)
⚠️ Not all activities can be fast-tracked
```

### Comparison

| Aspect      | Crashing              | Fast Tracking                     |
| ----------- | --------------------- | --------------------------------- |
| Method      | Add resources         | Overlap activities                |
| Cost Impact | Increases cost        | Minimal cost impact               |
| Risk Impact | Minimal risk increase | Increases risk significantly      |
| Limitation  | Budget constraints    | Only works for overlappable tasks |

---

## ❓ Interactive Questions

### Question 1: PERT Calculation

**A task has these estimates: Optimistic = 4 days, Most Likely = 7 days, Pessimistic = 16 days. What is the PERT estimate?**

<details>
<summary>👉 Click to reveal the answer</summary>

PERT = (O + 4M + P) / 6
PERT = (4 + 4×7 + 16) / 6
PERT = (4 + 28 + 16) / 6
PERT = 48 / 6
**PERT = 8 days**

Standard Deviation = (P - O) / 6 = (16 - 4) / 6 = **2 days**

</details>

---

### Question 2: Critical Path

**Given this network, find the Critical Path and project duration:**

```
A(3) → B(5) → E(2)
A(3) → C(4) → E(2)
A(3) → D(7) → F(1)
```

<details>
<summary>👉 Click to reveal the answer</summary>

Path 1: A→B→E = 3+5+2 = **10 days**
Path 2: A→C→E = 3+4+2 = 9 days
Path 3: A→D→F = 3+7+1 = **11 days** ⭐ CRITICAL PATH

**Critical Path = A→D→F**
**Project Duration = 11 days**

Float on Path 1: 11-10 = 1 day
Float on Path 2: 11-9 = 2 days

</details>

---

### Question 3: Compression Decision

**Your project is 3 weeks behind schedule. Crashing Task X costs $50K and saves 2 weeks. Crashing Task Y costs $30K and saves 1 week. Fast-tracking Tasks Z and W can save 2 weeks but increases rework risk by 40%. What do you recommend?**

<details>
<summary>👉 Click to reveal the answer</summary>

Analysis:

- Need to save 3 weeks
- Option 1: Crash Y ($30K, save 1 week) + Crash X ($50K, save 2 weeks) = $80K, save 3 weeks
- Option 2: Fast-track Z&W (save 2 weeks) + Crash Y ($30K, save 1 week) = $30K + risk, save 3 weeks
- Option 3: Crash X ($50K, save 2 weeks) + Fast-track (save 2 weeks) = $50K + risk, save 4 weeks (more than needed!)

**Recommended: Option 2** — Cheapest combination that saves 3 weeks. The risk should be discussed with stakeholders and mitigated.

</details>

---

## ✍️ Exercise: Build a Schedule

**Build a network diagram and find the critical path:**

| Activity | Duration | Predecessors |
| -------- | -------- | ------------ |
| A        | 2 days   | None         |
| B        | 4 days   | A            |
| C        | 3 days   | A            |
| D        | 5 days   | B            |
| E        | 6 days   | C            |
| F        | 2 days   | D, E         |

<details>
<summary>👉 Click to reveal the answer</summary>

```
        ┌──[B:4]──[D:5]──┐
[A:2]───┤                 ├──[F:2]
        └──[C:3]──[E:6]──┘
```

Path 1: A→B→D→F = 2+4+5+2 = 13 days
Path 2: A→C→E→F = 2+3+6+2 = **13 days**

Both paths are critical! Project duration = **13 days**. Any delay on ANY activity delays the project.

</details>

---

## ⚠️ Common Mistakes

### Mistake 1: Ignoring the Critical Path

Always know your critical path — delays on it delay the ENTIRE project.

### Mistake 2: Crashing non-critical activities

Crashing only helps if applied to **critical path** activities.

### Mistake 3: Padding estimates too much

Excessive padding (adding extra time "just in case") leads to Parkinson's Law: "Work expands to fill the time available."

---

## 🧠 Memory Techniques & Mnemonics

### Critical Path — "LONGEST = SHORTEST"

The **longest** path through the network = the **shortest** time to complete the project. Counterintuitive but critical!

### Float (Slack) — "CPF = 0" (Critical Path Float = Zero)

Activities on the critical path have **ZERO float**. Any delay = project delay.

### PERT Formula — "O + 4M + P / 6"

- **O** = Optimistic (best case)
- **M** = Most Likely (× 4 weight!)
- **P** = Pessimistic (worst case)
- Divide by **6** (because 1+4+1=6 weights)

### Crashing vs. Fast Tracking — "CASH vs. RISK"

- **Crashing** = Add resources = Costs **CASH** (more money, no new risk)
- **Fast Tracking** = Overlap activities = Takes **RISK** (more risk of rework)

### Dependencies — "MEND" (Mandatory External Natural Discretionary)

- **M**andatory = Hard logic (can't skip)
- **E**xternal = Outside the project
- **N**atural = Inherent to the work (pour concrete, then build walls)
- **D**iscretionary = Soft logic (best practice, but flexible)

---

## 🏛️ PMI-isms for Schedule Management

```
┌──────────────────────────────────────────────────────────────┐
│  1. Critical path determines the MINIMUM project duration   │
│  2. Crashing adds COST; Fast tracking adds RISK             │
│  3. Only crash CRITICAL PATH activities                      │
│  4. Resource leveling can EXTEND the schedule                │
│  5. Resource smoothing stays within float — no delay         │
│  6. PERT uses weighted average (O+4M+P)/6                    │
│  7. Schedule baseline vs. schedule — baseline is approved    │
│  8. Leads = overlap (negative lag); Lags = waiting time     │
│  9. 90% of exam schedule questions involve Critical Path    │
│ 10. Activity duration ≠ effort (8 hrs work ≠ 8 hrs elapsed)│
│ 11. Always try CRASHING before fast tracking (less risk)    │
│ 12. Monte Carlo simulation gives probability of completion  │
└──────────────────────────────────────────────────────────────┘
```

---

## 📝 Lesson Summary

```
┌──────────────────────────────────────────────────────────────┐
│                    MODULE 08 SUMMARY                          │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ✅ Dependencies: FS (most common), SS, FF, SF (rare)        │
│  ✅ PERT = (O + 4M + P) / 6                                 │
│  ✅ Critical Path = Longest path = Shortest project duration │
│  ✅ Float = Time activity can slip (0 float = critical!)     │
│  ✅ Crashing = Add resources (increases COST)                │
│  ✅ Fast Tracking = Overlap tasks (increases RISK)           │
│  ✅ Only crash/fast-track CRITICAL PATH activities           │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

**[⬅️ Previous: Module 07 — Scope Management](Module-07-Scope-Management.md)** | **[➡️ Next: Module 09 — Cost Management](Module-09-Cost-Management.md)**

---

_📘 Stage 2: Intermediate Level | Module 8 of 25 | PMP Learning Program_
