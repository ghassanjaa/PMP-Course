# Module 10: Quality Management

## 📘 Stage 2: Intermediate Level — Planning and Managing Projects

---

```
📍 You are here: Module 10 of 25
⬅️ Previous: Module 09 - Cost Management
➡️ Next: Module 11 - Resource Management
```

---

## 🎯 Learning Objectives

After completing this lesson, you will be able to:

- Differentiate between quality planning, assurance, and control
- Apply the Cost of Quality concept
- Use quality tools (Pareto, Ishikawa, Control Charts, etc.)
- Understand the difference between prevention and inspection
- Distinguish between precision and accuracy
- Apply continuous improvement principles (PDCA, Kaizen)
- Understand Six Sigma, DOE, and benchmarking
- Know control limits vs. specification limits
- Apply quality audits and metrics

---

## 💡 What Is Quality Management?

Quality answers: **"Are we building it RIGHT, and is it GOOD ENOUGH?"**

> **Quality = The degree to which a set of inherent characteristics fulfills requirements.** — ISO 9000

```
┌──────────────────────────────────────────────────────────────┐
│              QUALITY MANAGEMENT PROCESSES                     │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  1. Plan Quality Management    (Define quality standards)    │
│  2. Manage Quality             (Audit processes = Assurance) │
│  3. Control Quality            (Inspect deliverables)        │
│                                                              │
│  KEY PRINCIPLE:                                              │
│  ✅ PREVENTION over INSPECTION                               │
│  "It's cheaper to prevent defects than to find and fix them" │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Quality vs. Grade

| Concept     | Definition                            | Example                                            |
| ----------- | ------------------------------------- | -------------------------------------------------- |
| **Quality** | Meeting requirements, free of defects | A $20 watch that keeps perfect time = HIGH quality |
| **Grade**   | Category of features/complexity       | A $10,000 Rolex with many features = HIGH grade    |

- Low quality is ALWAYS a problem ❌
- Low grade may be acceptable ✅ (if it meets requirements)

---

## 🎯 Precision vs. Accuracy — Critical PMP Distinction

These are **NOT** the same thing. The PMP exam will test this!

```
         ACCURATE + PRECISE       ACCURATE + NOT PRECISE
         (Ideal! ✅)               (Scattered around center)

            ●●●                        ●
           ●●●●●                    ●     ●
            ●●●                   ●    ●
                                     ●

         NOT ACCURATE + PRECISE   NOT ACCURATE + NOT PRECISE
         (Consistently wrong)      (Random mess ❌)

                       ●●●          ●        ●
                      ●●●●●     ●
                       ●●●            ●   ●
                                  ●          ●
```

| Concept       | Definition                                            | Example                          |
| ------------- | ----------------------------------------------------- | -------------------------------- |
| **Accuracy**  | How close measurements are to the TRUE value          | Hitting the bullseye             |
| **Precision** | How close measurements are to EACH OTHER (repeatable) | Hitting the same spot repeatedly |

> **PMP Exam Tip:** You want BOTH accuracy AND precision. But if forced to choose, **accuracy** matters more — being consistently wrong (precise but not accurate) doesn't help!

---

## 📊 Cost of Quality (COQ)

```
┌──────────────────────────────────────────────────────────────┐
│                    COST OF QUALITY                            │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  COST OF CONFORMANCE          COST OF NON-CONFORMANCE       │
│  (Money spent to PREVENT      (Money lost due to            │
│   problems)                    FAILURES)                     │
│                                                              │
│  ┌─────────────────┐         ┌─────────────────┐           │
│  │ Prevention Costs│         │ Internal Failure│           │
│  │ • Training      │         │ • Rework        │           │
│  │ • Process docs  │         │ • Scrap/waste   │           │
│  │ • Equipment     │         │ • Re-testing    │           │
│  │ • Quality plan  │         │                 │           │
│  └─────────────────┘         └─────────────────┘           │
│  ┌─────────────────┐         ┌─────────────────┐           │
│  │ Appraisal Costs │         │ External Failure│           │
│  │ • Testing       │         │ • Warranty      │           │
│  │ • Inspections   │         │ • Lawsuits      │           │
│  │ • Audits        │         │ • Lost customers│           │
│  │ • Reviews       │         │ • Reputation    │           │
│  └─────────────────┘         └─────────────────┘           │
│                                                              │
│  💡 Spending MORE on conformance REDUCES non-conformance!   │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Optimal Cost of Quality

```
Cost │╲                              ╱
     │  ╲  Cost of                 ╱  Cost of
     │    ╲ Non-Conformance      ╱    Conformance
     │      ╲                  ╱
     │        ╲              ╱
     │          ╲    ★     ╱    ← OPTIMAL POINT
     │            ╲──────╱        (Minimum total cost)
     │              ╲╱
     └─────────────────────────────────────▶
      Low Quality                    High Quality (Effort)

★ = The sweet spot where TOTAL cost is minimized
    Going past this point means you're OVER-investing in quality
```

---

## 🛠️ The 7 Basic Quality Tools

### 1. Cause-and-Effect Diagram (Ishikawa / Fishbone)

```
         People       Process      Materials
            \           |           /
             \          |          /
              \         |         /
               ╲        │        ╱
                ╲───────┼───────╱
                  ──────┼──────  ──▶ DEFECT/PROBLEM
                ╱───────┼───────╲
               ╱        │        ╲
              /         |         \
             /          |          \
            /           |           \
       Equipment    Environment    Methods
```

**Use it to:** Find the ROOT CAUSE of a problem

### 2. Pareto Chart (80/20 Rule)

```
Defects │ ████████████████████ 40%  │──────── 80% of
        │ ██████████████      28%  │  defects come
        │ ██████████          12%  │  from 20% of
        │ ████                 8%  │  causes!
        │ ███                  7%  │
        │ ██                   5%  │
        └──────────────────────────│
         Bug A  Bug B  Bug C  Others
```

**Use it to:** Prioritize which problems to fix first

### 3. Control Chart

```
    ┌──────────────────────────────── UCL (Upper Control Limit)
    │    ×                    ×
    │  ×   ×    ×    ×    ×
    │──×─────×────×────×──────────── Mean (Average)
    │    ×      ×    ×    ×
    │      ×          ×
    └──────────────────────────────── LCL (Lower Control Limit)

    Points within limits = Process is IN CONTROL ✅
    Points outside limits = Process is OUT OF CONTROL ❌
    "Rule of 7" = 7+ consecutive points on one side = investigate!
```

### 4. Flowchart

Shows the sequence of steps in a process. Used to identify bottlenecks and inefficiencies.

### 5. Histogram

Bar chart showing frequency distribution. Reveals patterns, spread, and central tendency of data.

### 6. Scatter Diagram

Shows correlation between two variables. Helps determine if a relationship exists (positive, negative, or none).

### 7. Check Sheet

Simple data collection form. A structured tally of defect types, frequencies, and locations.

---

## 📏 Control Limits vs. Specification Limits — Know the Difference!

This is a **frequent PMP exam question**:

```
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│  CONTROL LIMITS (UCL / LCL)      SPECIFICATION LIMITS       │
│  ─────────────────────────       ────────────────────       │
│  Set by the PROCESS              Set by the CUSTOMER        │
│  (Statistically calculated)      (Requirements/tolerance)   │
│                                                              │
│  Show what the process IS doing  Show what it SHOULD do     │
│  Based on ±3 sigma from mean     Based on requirements      │
│                                                              │
│  Used in: CONTROL CHARTS         Used in: SPECIFICATIONS    │
│  Purpose: Monitor process        Purpose: Accept/reject     │
│           stability                       deliverables      │
│                                                              │
│  ⚠️ A process can be IN CONTROL but OUT OF SPECIFICATION!   │
│     (Consistently producing items that don't meet specs)    │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

| Aspect          | Control Limits            | Specification Limits    |
| --------------- | ------------------------- | ----------------------- |
| **Set by**      | Process data (statistics) | Customer / requirements |
| **Purpose**     | Monitor process stability | Define acceptable range |
| **If exceeded** | Investigate the process   | Reject the deliverable  |
| **Found in**    | Control charts            | Quality requirements    |
| **Represents**  | Voice of the Process      | Voice of the Customer   |

---

## 🔬 Design of Experiments (DOE)

DOE is a **statistical method** to determine which factors affect a process outcome.

```
EXAMPLE: Website load time depends on several factors:

Factor A: Server type     (Cloud vs. On-premise)
Factor B: Image compression (Low vs. High)
Factor C: Caching         (Enabled vs. Disabled)

┌──────────┬──────────┬──────────┬──────────────┐
│ Test Run │ Server   │ Images   │ Caching      │ Load Time │
├──────────┼──────────┼──────────┼──────────────┤
│ 1        │ Cloud    │ Low      │ Enabled      │   0.8s ✅ │
│ 2        │ Cloud    │ High     │ Disabled     │   2.1s    │
│ 3        │ On-prem  │ Low      │ Disabled     │   3.4s    │
│ 4        │ On-prem  │ High     │ Enabled      │   1.9s    │
│ 5        │ Cloud    │ Low      │ Disabled     │   1.2s    │
│ 6        │ On-prem  │ Low      │ Enabled      │   1.5s    │
└──────────┴──────────┴──────────┴──────────────┘

RESULT: Caching has the BIGGEST impact on load time
        → Focus improvement efforts on caching strategy
```

**Key Points:**

- Tests multiple factors simultaneously (more efficient than one-at-a-time)
- Identifies which factors have the most influence
- Finds the OPTIMAL combination of settings
- Used in Plan Quality Management

---

## 📈 Six Sigma & DMAIC

Six Sigma is a quality methodology that aims for **3.4 defects per million opportunities**.

### Sigma Levels

```
Sigma Level │ Defects per Million │ Accuracy
────────────┼────────────────────┼──────────
    1σ      │    691,462         │  30.9%
    2σ      │    308,538         │  69.1%
    3σ      │     66,807         │  93.3%
    4σ      │      6,210         │  99.4%
    5σ      │        233         │  99.98%
    6σ      │          3.4       │  99.9997% ✅
```

### DMAIC Process (Six Sigma's Problem-Solving Method)

```
D ─── DEFINE    ──→ What is the problem? Define goals and scope
│
M ─── MEASURE   ──→ Collect data on current performance
│
A ─── ANALYZE   ──→ Find root cause of defects
│
I ─── IMPROVE   ──→ Implement solutions
│
C ─── CONTROL   ──→ Sustain improvements, monitor ongoing
```

> **Memory Trick:** "**D**umb **M**istakes **A**re **I**ndeed **C**ostly"

---

## 🔄 PDCA Cycle (Deming Cycle) & Continuous Improvement

```
         ┌──────────┐
    ┌───▶│   PLAN   │───┐     Continuous improvement
    │    │(Identify │   │     is a CORE PMI principle.
    │    │ problem) │   │
    │    └──────────┘   ▼     Each cycle improves
┌───┴────┐         ┌────────┐  the process further.
│  ACT   │         │   DO   │
│(Adopt  │         │(Test   │
│ or     │         │ the    │
│ adjust)│         │ change)│
└───┬────┘         └────┬───┘
    │    ┌──────────┐   │
    │    │  CHECK   │   │
    └────│(Evaluate │◀──┘
         │ results) │
         └──────────┘
```

### Related Continuous Improvement Concepts

| Concept          | Description                                            |
| ---------------- | ------------------------------------------------------ |
| **Kaizen**       | Small, continuous improvements by everyone             |
| **TQM**          | Total Quality Management — org-wide quality commitment |
| **JIT**          | Just-In-Time — produce only what's needed, when needed |
| **Lean**         | Eliminate waste (MUDA) in all forms                    |
| **Benchmarking** | Compare your processes against industry best practices |

---

## 🏆 Benchmarking

Comparing your project's quality practices against **best-in-class** organizations.

```
Types of Benchmarking:

┌─────────────────────┬────────────────────────────────────────┐
│ Internal             │ Compare with other departments/projects│
│ Competitive          │ Compare with direct competitors        │
│ Functional           │ Compare with similar functions in      │
│                      │ different industries                   │
│ Generic              │ Compare processes across all industries│
└─────────────────────┴────────────────────────────────────────┘

Example: Your software team's defect rate is 5 per 1000 lines.
         Industry benchmark is 2 per 1000 lines.
         Gap = 3 per 1000 → Target for improvement!
```

---

## 📊 Statistical Sampling

When you can't inspect 100% of deliverables, you take a **sample**.

```
ATTRIBUTE SAMPLING:
  Result is BINARY — Pass/Fail, Yes/No, Conforming/Non-conforming
  Example: Does the feature work? ✅ or ❌

VARIABLE SAMPLING:
  Result is on a CONTINUOUS SCALE — measured on a degree
  Example: Response time is 2.3 seconds (measured value)
```

| Sampling Type | Measures             | Result          | Example                   |
| ------------- | -------------------- | --------------- | ------------------------- |
| **Attribute** | Conformance (Y/N)    | Pass or Fail    | "Does it boot up?"        |
| **Variable**  | Degree of conformity | Numerical value | "Boot time = 4.2 seconds" |

> **PMP Tip:** Variable sampling is MORE informative but MORE expensive than attribute sampling.

---

## 🔍 Quality Audits

A **quality audit** is a structured, independent review to determine if project activities comply with policies and processes.

```
┌──────────────────────────────────────────────────────────────┐
│                    QUALITY AUDIT                              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  WHO:   Independent auditors (internal or external)          │
│  WHEN:  During Manage Quality (Executing process)           │
│  WHY:   • Identify best practices                           │
│         • Confirm compliance with standards                  │
│         • Find inefficiencies & gaps                        │
│         • Share lessons learned across projects              │
│                                                              │
│  KEY:   Audits examine PROCESSES, not deliverables!         │
│         (Control Quality inspects deliverables)              │
│                                                              │
│  OUTPUT: Quality Report (follows organizational audit       │
│          processes)                                           │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 📊 Quality Metrics

Quality metrics define **what** to measure and **how** to measure it.

| Metric                | What It Measures                            | Target Example   |
| --------------------- | ------------------------------------------- | ---------------- |
| Defect Density        | Defects per unit/size                       | < 2 per 1000 LOC |
| Test Coverage         | % of code covered by tests                  | > 80%            |
| Mean Time to Failure  | Average time before a failure occurs        | > 500 hours      |
| Customer Satisfaction | Post-delivery survey scores                 | > 4.5 / 5.0      |
| On-Time Delivery      | % of deliverables delivered on time         | > 95%            |
| First Pass Yield      | % of items passing quality check first time | > 90%            |

---

## 📊 Plan Quality vs. Manage Quality vs. Control Quality

| Aspect      | Plan Quality            | Manage Quality             | Control Quality           |
| ----------- | ----------------------- | -------------------------- | ------------------------- |
| **When**    | Planning                | Executing                  | M&C                       |
| **What**    | Define standards        | Audit processes            | Inspect deliverables      |
| **Focus**   | "What standards?"       | "Are we following them?"   | "Does it meet standards?" |
| **Analogy** | Write the recipe        | Check the kitchen is clean | Taste the food            |
| **Output**  | Quality Management Plan | Quality reports            | Verified deliverables     |
| **Tools**   | COQ, benchmarking, DOE  | Quality audits, PDCA       | 7 QC tools, inspection    |

---

## ❓ Interactive Questions

### Question 1: Prevention vs. Inspection

**Which is better: Preventing defects or catching them through inspection?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Prevention is ALWAYS better than inspection!**

- Prevention costs less in the long run
- Finding a bug in development costs 10× less than finding it in production
- PMI strongly favors prevention over inspection
- "Quality is planned in, not inspected in"

</details>

### Question 2: Cost of Quality

**Your team discovers a bug after the product has shipped to customers. Is this Cost of Conformance or Non-Conformance?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Cost of Non-Conformance — specifically External Failure Cost.**

The product has already reached the customer, so costs include:

- Customer support calls
- Patches/fixes
- Potential warranty claims
- Reputation damage

This is the MOST EXPENSIVE type of quality cost. This is why prevention is so important!

</details>

### Question 3: Precision vs. Accuracy

**A machine produces bolts. The required diameter is 10mm. The machine consistently produces bolts at 10.5mm with very little variation. Is this machine precise, accurate, or both?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Precise but NOT accurate.**

- **Precise** ✅ — The bolts are consistently 10.5mm (low variation between measurements)
- **Not accurate** ❌ — The bolts are 0.5mm off from the 10mm target

The machine needs **calibration** to shift the center point to 10mm. Once calibrated, it would be both precise AND accurate.

</details>

### Question 4: Control Limits vs. Specification Limits

**A control chart shows all points within the control limits, but 30% of the products fail customer specifications. Is the process in control?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Yes, the process IS in control — but it is NOT capable!**

- In control = no special cause variation (stable process)
- Not capable = process output doesn't meet customer specs
- Solution: The process itself needs to be improved (reduced variation or shifted mean), not just monitored

This is a classic exam trap — "in control" and "meeting specifications" are two DIFFERENT things!

</details>

---

## ✍️ Exercise: Apply the Fishbone Diagram

**Your software project has a problem: "Users report frequent crashes." Create a fishbone diagram identifying possible causes in each category.**

<details>
<summary>👉 Click to see a sample answer</summary>

```
People              Process              Technology
• Inexperienced    • No code review     • Outdated servers
  developers       • Rushed testing     • Memory limits
• Insufficient     • Skipped QA steps   • Incompatible
  training         • No performance       browser versions
                     testing
        ╲              │              ╱
         ╲─────────────┼─────────────╱
           ────────────┼────────────  ──▶ FREQUENT CRASHES
         ╱─────────────┼─────────────╲
        ╱              │              ╲
Environment         Materials         Methods
• High server      • Third-party     • No error handling
  load               library bugs    • Poor architecture
• Network issues   • Corrupted data  • No caching
• Peak hours       • Large file      • Monolithic design
                     uploads
```

</details>

---

## ⚠️ Common Mistakes & Exam Traps

```
┌──────────────────────────────────────────────────────────────┐
│              QUALITY MANAGEMENT EXAM TRAPS                    │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ❌ TRAP: Confusing Manage Quality with Control Quality      │
│  ✅ FIX:  Manage = audit PROCESSES; Control = inspect        │
│           DELIVERABLES                                       │
│                                                              │
│  ❌ TRAP: Thinking precision = accuracy                      │
│  ✅ FIX:  Precision = repeatable; Accuracy = correct         │
│                                                              │
│  ❌ TRAP: Confusing control limits with specification limits │
│  ✅ FIX:  Control = from process; Specification = from       │
│           customer requirements                              │
│                                                              │
│  ❌ TRAP: Thinking "gold plating" is good quality           │
│  ✅ FIX:  Gold plating = adding unrequested extras = BAD!   │
│           PMI says: Deliver ONLY what was requested          │
│                                                              │
│  ❌ TRAP: Choosing inspection over prevention                │
│  ✅ FIX:  PMI ALWAYS prefers prevention over inspection      │
│                                                              │
│  ❌ TRAP: "More quality = always better"                     │
│  ✅ FIX:  There's an optimal cost of quality — over-quality  │
│           wastes resources (diminishing returns)             │
│                                                              │
│  ❌ TRAP: Rule of 7 means 7 points outside control limits   │
│  ✅ FIX:  Rule of 7 = 7 points on ONE SIDE of the mean      │
│           (still within limits, but shows a trend)          │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 🧠 Memory Techniques & Mnemonics

### The 7 Quality Tools — "**C**lever **P**eople **C**reate **F**ine **H**igh-quality **S**catter **C**harts"

1. **C**ause-and-Effect (Fishbone/Ishikawa)
2. **P**areto Chart
3. **C**ontrol Chart
4. **F**lowchart
5. **H**istogram
6. **S**catter Diagram
7. **C**heck Sheet

### Cost of Quality — "**P**revention **A**ppraisal **I**nternal **E**xternal" = **PAIE** ("Pay")

- You **PAY** for quality either way — better to pay for conformance!

### DMAIC — "**D**umb **M**istakes **A**re **I**ndeed **C**ostly"

- **D**efine → **M**easure → **A**nalyze → **I**mprove → **C**ontrol

### Quality Processes — "**P**lan **M**anage **C**ontrol" (like PMC = Project Management Certified)

---

## 🏛️ PMI-isms for Quality

These are the **PMI-preferred perspectives** — know these for the exam:

```
┌──────────────────────────────────────────────────────────────┐
│  1. Prevention over inspection — ALWAYS                      │
│  2. Quality is planned in, not inspected in                  │
│  3. Gold plating is NEVER acceptable                         │
│  4. The PM is responsible for quality of the project         │
│  5. Management is responsible for providing resources for    │
│     quality (training, tools, budget)                        │
│  6. Quality means meeting requirements, NOT perfection       │
│  7. Customer satisfaction = meeting requirements + fitness   │
│     for use                                                  │
│  8. Continuous improvement benefits ALL projects             │
│  9. Marginal analysis: Optimal quality = revenue from       │
│     improvement equals cost of achieving it                  │
│ 10. The cost of PREVENTING mistakes is always less than      │
│     the cost of CORRECTING them                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 📝 Lesson Summary

```
┌──────────────────────────────────────────────────────────────┐
│                    MODULE 10 SUMMARY                          │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ✅ Quality = Meeting requirements (not just "being good")   │
│  ✅ Prevention > Inspection (ALWAYS cheaper)                 │
│  ✅ Precision ≠ Accuracy (repeatable ≠ correct)             │
│  ✅ Cost of Quality = Conformance + Non-Conformance          │
│  ✅ 7 Quality Tools: Fishbone, Pareto, Control Chart,        │
│     Flowchart, Histogram, Scatter, Check Sheet               │
│  ✅ Control limits (process) ≠ Specification limits (customer)│
│  ✅ DOE = statistical method to find optimal combinations    │
│  ✅ Six Sigma = 3.4 defects per million; DMAIC process       │
│  ✅ PDCA = Plan-Do-Check-Act (continuous improvement)        │
│  ✅ Quality audits examine processes, not deliverables       │
│  ✅ Plan (standards) → Manage (audit) → Control (inspect)    │
│  ✅ Low quality = always bad; Low grade = sometimes OK       │
│  ✅ Rule of 7: 7+ points on one side of mean = investigate   │
│  ✅ Gold plating = NEVER acceptable (PMI-ism)                │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

**[⬅️ Previous: Module 09 — Cost Management](Module-09-Cost-Management.md)** | **[➡️ Next: Module 11 — Resource Management](Module-11-Resource-Management.md)**

---

_📘 Stage 2: Intermediate Level | Module 10 of 25 | PMP Learning Program_
