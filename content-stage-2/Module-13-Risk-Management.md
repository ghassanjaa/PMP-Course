# Module 13: Risk Management

## 📘 Stage 2: Intermediate Level — Planning and Managing Projects

---

```
📍 You are here: Module 13 of 25
⬅️ Previous: Module 12 - Communications Management
➡️ Next: Module 14 - Procurement Management
```

---

## 🎯 Learning Objectives

After completing this lesson, you will be able to:

- Define risk and distinguish threats from opportunities
- Identify risks using multiple techniques
- Perform qualitative and quantitative risk analysis
- Plan risk responses for threats and opportunities
- Monitor risks throughout the project
- Use the Probability-Impact Matrix

---

## 💡 What Is Risk Management?

> **A risk is an uncertain event or condition that, if it occurs, has a positive or negative effect on one or more project objectives.**

```
⚡ KEY INSIGHT: Risks can be NEGATIVE (threats) or POSITIVE (opportunities)!
```

```
┌──────────────────────────────────────────────────────────────┐
│              RISK MANAGEMENT PROCESSES                        │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  1. Plan Risk Management        (How we'll handle risks)    │
│  2. Identify Risks              (Find all possible risks)   │
│  3. Perform Qualitative Analysis(Prioritize risks)          │
│  4. Perform Quantitative Analysis(Numerical analysis)       │
│  5. Plan Risk Responses         (What to do about them)     │
│  6. Implement Risk Responses    (Execute the plan)          │
│  7. Monitor Risks               (Track throughout project)  │
│                                                              │
│  Total: 7 processes (tied with Integration for the most!)   │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔍 Risk Identification Techniques

```
┌──────────────────────────────────────────────────────────┐
│  TECHNIQUES:                                              │
│  🧠 Brainstorming — Team generates a big list of risks   │
│  📊 SWOT Analysis — Strengths, Weaknesses, Opportunities,│
│                     Threats                               │
│  📋 Checklists — Use lists from previous projects        │
│  🔍 Root Cause Analysis — Find underlying risk causes    │
│  💡 Expert Judgment — Ask experienced people             │
│  📈 Assumptions Analysis — Challenge assumptions         │
│  📄 Document Review — Review plans, contracts, etc.      │
│                                                          │
│  OUTPUT: RISK REGISTER                                   │
│  (The central document listing ALL identified risks)     │
└──────────────────────────────────────────────────────────┘
```

### Risk Register Entry Example

| Field                 | Example                                              |
| --------------------- | ---------------------------------------------------- |
| **Risk ID**           | R-007                                                |
| **Description**       | Key developer may leave during critical phase        |
| **Category**          | Resource                                             |
| **Probability**       | Medium (40%)                                         |
| **Impact**            | High (3-week delay, $50K extra cost)                 |
| **Risk Score**        | 0.4 × 0.8 = 0.32 (High)                              |
| **Response Strategy** | Mitigate — Cross-train backup developer now          |
| **Risk Owner**        | Technical Lead                                       |
| **Trigger**           | Developer mentions job interviews or dissatisfaction |
| **Status**            | Active                                               |

---

## 📊 Qualitative Risk Analysis: Probability-Impact Matrix

```
              IMPACT
         Low    Med    High
       ┌──────┬──────┬──────┐
  High │ MED  │ HIGH │V.HIGH│
       │ 0.21 │ 0.42 │ 0.72 │
Prob.  ├──────┼──────┼──────┤
  Med  │ LOW  │ MED  │ HIGH │
       │ 0.12 │ 0.24 │ 0.36 │
       ├──────┼──────┼──────┤
  Low  │V.LOW │ LOW  │ MED  │
       │ 0.03 │ 0.06 │ 0.18 │
       └──────┴──────┴──────┘

Risk Score = Probability × Impact
🔴 High/V.High = Needs immediate response plan
🟡 Medium = Monitor and plan as needed
🟢 Low/V.Low = Accept and monitor
```

---

## 📊 Quantitative Risk Analysis

Uses numerical methods for more precise analysis:

### Expected Monetary Value (EMV)

**EMV = Probability × Impact ($)**

```
Example Decision Tree:

Should we invest in Feature A or Feature B?

Feature A:
├── 60% chance of $100K profit → EMV = 0.6 × $100K = +$60K
└── 40% chance of $20K loss   → EMV = 0.4 × (-$20K) = -$8K
Total EMV for A = $60K - $8K = +$52K ✅

Feature B:
├── 30% chance of $200K profit → EMV = 0.3 × $200K = +$60K
└── 70% chance of $50K loss   → EMV = 0.7 × (-$50K) = -$35K
Total EMV for B = $60K - $35K = +$25K

DECISION: Choose Feature A (higher EMV of +$52K)
```

---

## 🛡️ Risk Response Strategies

### For THREATS (Negative Risks)

| Strategy     | Description                                | Example                                | Memory Tip               |
| ------------ | ------------------------------------------ | -------------------------------------- | ------------------------ |
| **Avoid**    | Eliminate the threat entirely              | Change scope to remove risky component | "Don't go there"         |
| **Mitigate** | Reduce probability or impact               | Add testing to catch bugs early        | "Reduce the damage"      |
| **Transfer** | Shift impact to a third party              | Buy insurance, outsource               | "Someone else's problem" |
| **Accept**   | Acknowledge and deal with it if it happens | Set aside contingency reserve          | "Live with it"           |
| **Escalate** | Push to higher authority                   | Risk is beyond PM's control            | "Above my pay grade"     |

### For OPPORTUNITIES (Positive Risks)

| Strategy     | Description                       | Example                                      |
| ------------ | --------------------------------- | -------------------------------------------- |
| **Exploit**  | Make sure it happens              | Assign best resources to capture opportunity |
| **Enhance**  | Increase probability or impact    | Invest more to maximize benefit              |
| **Share**    | Partner with others to capitalize | Joint venture to share benefit               |
| **Accept**   | Welcome it if it happens          | No special action                            |
| **Escalate** | Push to higher authority          | Opportunity beyond PM scope                  |

### 🧠 Memory Technique

```
THREATS:  "AMTAE"  → A Monkey Took All Eggs
           Avoid, Mitigate, Transfer, Accept, Escalate

OPPORTUNITIES: "EESAE" → Every Expert Shares And Escalates
               Exploit, Enhance, Share, Accept, Escalate
```

---

## 📊 Risk Breakdown Structure (RBS)

```
                Project Risks
           ┌──────────┼──────────┐
           │          │          │
      Technical   External    Organizational
      ├── Requirements  ├── Market    ├── Resources
      ├── Technology    ├── Regulatory├── Funding
      ├── Complexity    ├── Supplier  ├── Dependencies
      └── Performance   ├── Weather   └── Prioritization
                        └── Economic
```

---

## ❓ Interactive Questions

### Question 1: EMV Calculation

**A risk has a 25% probability of occurring and would cost $80,000 if it does. What is the EMV? How much contingency should be set aside for this ONE risk?**

<details>
<summary>👉 Click to reveal the answer</summary>

EMV = 0.25 × $80,000 = **$20,000**

You should set aside $20,000 in contingency reserve for this risk. (The total contingency reserve would be the sum of all risks' EMVs.)

</details>

### Question 2: Choose the Right Response

**Your outdoor construction project faces a 60% chance of heavy rain during Week 3, which would delay work by 5 days. What response strategy would you recommend?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Mitigate** — Reduce the impact by:

- Scheduling indoor work for Week 3
- Having weather-resistant covers for equipment
- Building schedule buffer around Week 3
- Pre-ordering materials that are weather-sensitive

You can't AVOID rain (can't change the weather), and TRANSFER doesn't make sense here. ACCEPT is too passive for a 60% probability risk. Mitigation is the best approach.

</details>

### Question 3: Threat vs. Opportunity

**During your software project, you discover that a competitor's product just failed in the market. This could accelerate demand for YOUR product. Is this a threat or opportunity? What response strategy?**

<details>
<summary>👉 Click to reveal the answer</summary>

**This is an OPPORTUNITY (positive risk)!**

Strategy: **Exploit** or **Enhance**

- **Exploit:** Accelerate your project timeline to capture the market quickly
- **Enhance:** Increase marketing budget to maximize the opportunity
- Assign additional resources to speed up delivery

</details>

---

## ✍️ Exercise: Build a Risk Register

**Scenario: You're managing a project to launch a new restaurant.**

Identify 5 risks and complete the register:

| Risk ID | Description | Type (T/O) | Prob | Impact | Score | Response |
| ------- | ----------- | ---------- | ---- | ------ | ----- | -------- |
| R-001   |             |            |      |        |       |          |
| R-002   |             |            |      |        |       |          |
| R-003   |             |            |      |        |       |          |
| R-004   |             |            |      |        |       |          |
| R-005   |             |            |      |        |       |          |

<details>
<summary>👉 Click to see a sample answer</summary>

| Risk ID | Description                            | T/O | Prob | Impact | Score | Response                                        |
| ------- | -------------------------------------- | --- | ---- | ------ | ----- | ----------------------------------------------- |
| R-001   | Construction permits delayed           | T   | High | High   | 0.64  | Mitigate: Apply early, hire permit expeditor    |
| R-002   | Food supply chain disruption           | T   | Med  | High   | 0.36  | Transfer: Multiple suppliers, backup agreements |
| R-003   | Celebrity chef available for opening   | O   | Low  | High   | 0.18  | Enhance: Reach out proactively                  |
| R-004   | Fire code violations during inspection | T   | Med  | High   | 0.36  | Avoid: Hire fire safety consultant upfront      |
| R-005   | Nearby competitor closes down          | O   | Low  | Med    | 0.06  | Accept: Welcome if it happens                   |

</details>

---

## ⚠️ Common Mistakes

### Mistake 1: "Risks are always bad"

Wrong! Risks can be positive (opportunities). Always look for BOTH.

### Mistake 2: "Identify risks once and you're done"

Wrong! Risk identification is CONTINUOUS throughout the project.

### Mistake 3: Confusing issues with risks

- **Risk** = Uncertain future event (may or may not happen)
- **Issue** = Already happened, needs immediate action

---

## 🧠 Memory Techniques & Mnemonics

### Negative Risk Responses — "MEAT" (Mitigate, Escalate, Avoid, Transfer)

- **M**itigate = Reduce probability or impact
- **E**scalate = Push to someone with more authority
- **A**void = Eliminate the threat entirely
- **T**ransfer = Shift impact to a third party (insurance, contract)

### Positive Risk Responses — "SEER" (Share, Escalate, Exploit, Enhance)

- **S**hare = Partner with someone to capture opportunity
- **E**scalate = Push it up for management to handle
- **E**xploit = Make the opportunity DEFINITELY happen
- **R** (Enhance) = Increase probability or impact

### Both Threats & Opportunities — "ACCEPT"

Accept = Do nothing proactively. Works for both positive and negative risks when the cost of response exceeds the risk itself.

### Risk Formulas — "P × I = EMV"

- **P**robability × **I**mpact = **EMV** (Expected Monetary Value)
- Decision trees use EMV to compare options

### Risk Register — "The Risk Bible"

Contains: all identified risks, owners, responses, triggers, categories, and status. THE most important risk document.

---

## 🏛️ PMI-isms for Risk Management

```
┌──────────────────────────────────────────────────────────────┐
│  1. Risks can be POSITIVE (opportunities) or negative       │
│  2. Risk identification is CONTINUOUS, not one-time         │
│  3. Risk AVOIDANCE ≠ ignoring the risk                       │
│  4. Highest risk at project START (most unknowns)           │
│  5. Transfer doesn't ELIMINATE risk — it shifts the impact  │
│  6. Contingency reserves → KNOWN risks (in cost baseline)   │
│  7. Management reserves → UNKNOWN risks (above baseline)    │
│  8. Risk OWNER is responsible for watching and responding   │
│  9. Qualitative = prioritize; Quantitative = numerical      │
│ 10. The risk register is a LIVING document                   │
│ 11. Escalate when risk is OUTSIDE the PM's authority        │
│ 12. Residual risk = what's LEFT after a response is applied │
│ 13. Secondary risk = NEW risk CAUSED by a response          │
└──────────────────────────────────────────────────────────────┘
```

---

## 📝 Lesson Summary

```
┌──────────────────────────────────────────────────────────────┐
│                    MODULE 13 SUMMARY                          │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ✅ Risk = uncertain future event (positive or negative)     │
│  ✅ Risk Register = central document for all risks           │
│  ✅ Qualitative = Probability × Impact matrix (prioritize)   │
│  ✅ Quantitative = EMV, decision trees (numerical)           │
│  ✅ Threats: Avoid, Mitigate, Transfer, Accept, Escalate     │
│  ✅ Opportunities: Exploit, Enhance, Share, Accept, Escalate │
│  ✅ Risk identification is CONTINUOUS                        │
│  ✅ Contingency reserve = sum of risk EMVs (known risks)     │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

**[⬅️ Previous: Module 12 — Communications Management](Module-12-Communications-Management.md)** | **[➡️ Next: Module 14 — Procurement Management](Module-14-Procurement-Management.md)**

---

_📘 Stage 2: Intermediate Level | Module 13 of 25 | PMP Learning Program_
