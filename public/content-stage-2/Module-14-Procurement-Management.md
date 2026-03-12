# Module 14: Procurement Management

## 📘 Stage 2: Intermediate Level — Planning and Managing Projects

---

```
📍 You are here: Module 14 of 25
⬅️ Previous: Module 13 - Risk Management
➡️ Next: Module 15 - Stakeholder Management
```

---

## 🎯 Learning Objectives

After completing this lesson, you will be able to:

- Understand the procurement process from planning to closure
- Differentiate between contract types (Fixed Price, T&M, Cost Reimbursable)
- Calculate Point of Total Assumption (PTA) and incentive fees
- Perform Make-or-Buy analysis
- Understand key procurement documents (SOW, RFP, RFQ, RFI)
- Know who bears risk in each contract type
- Manage claims, disputes, and contract closure
- Understand bid conferences, teaming agreements, and NDAs

---

## 💡 What Is Procurement Management?

Procurement Management answers: **"What do we need to BUY from outside, and how do we manage those contracts?"**

```
┌──────────────────────────────────────────────────────────────┐
│              PROCUREMENT MANAGEMENT PROCESSES                 │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  1. Plan Procurement Management  (What to buy, how to buy)  │
│  2. Conduct Procurements         (Select sellers)           │
│  3. Control Procurements         (Manage contracts)         │
│                                                              │
│  Note: "Close Procurements" was removed in PMBOK 6          │
│  → Now part of "Close Project or Phase"                     │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 📊 Contract Types — The Big Three

### The Risk Spectrum

```
RISK TO BUYER ◀─────────────────────────────────▶ RISK TO SELLER

Cost           Time &        Fixed Price
Reimbursable   Materials     (Lump Sum)
   (CR)          (T&M)         (FP)

💰 Buyer pays  💰 Pay by     💰 Set price,
   ALL costs      hour + mat.    seller absorbs
   + fee          until done     overruns

Most risk      Risk is       Most risk
on BUYER       SHARED        on SELLER
```

### Detailed Comparison

| Contract Type                               | Description                         | Risk                   | Best When                   |
| ------------------------------------------- | ----------------------------------- | ---------------------- | --------------------------- |
| **FFP** (Firm Fixed Price)                  | Set price, no changes               | SELLER takes most risk | Scope is well-defined       |
| **FPIF** (Fixed Price Incentive Fee)        | Fixed price + bonus for performance | Shared                 | Want to motivate seller     |
| **FPEPA** (Fixed Price Economic Price Adj.) | Fixed price adjusted for inflation  | Shared                 | Multi-year contracts        |
| **CPFF** (Cost Plus Fixed Fee)              | Actual costs + fixed fee            | BUYER takes most risk  | Scope is unclear            |
| **CPIF** (Cost Plus Incentive Fee)          | Costs + incentive for targets       | Shared                 | Want to motivate efficiency |
| **CPAF** (Cost Plus Award Fee)              | Costs + subjective award fee        | BUYER takes most risk  | Performance-based           |
| **T&M** (Time & Materials)                  | Hourly rate × hours + materials     | Shared                 | Scope undefined, short-term |

### 🧠 Memory Technique: "The Restaurant Analogy"

```
FFP = Prix Fixe Menu  → You know exactly what you'll pay
                         (Restaurant takes the risk if food costs rise)

T&M = Pay by the Dish → You pay for what you order
                         (Risk depends on how much you order)

CPFF = Open Bar Tab   → You pay whatever it costs + tip
                         (You take all the risk of how much they drink!)
```

---

## 📐 Point of Total Assumption (PTA) — Must-Know Formula!

The PTA applies to **FPIF (Fixed Price Incentive Fee)** contracts only. It's the cost point where the **seller assumes ALL additional cost risk**.

### PTA Formula

```
         Ceiling Price − Target Price
PTA = ─────────────────────────────────── + Target Cost
         Buyer's Share Ratio (%)

Where:
• Ceiling Price  = Maximum the buyer will EVER pay
• Target Price   = Target Cost + Target Fee
• Target Cost    = Estimated cost to do the work
• Target Fee     = Seller's expected profit
• Share Ratio    = How overruns are split (e.g., 80/20 buyer/seller)
```

### Worked Example — PTA Calculation

```
┌──────────────────────────────────────────────────────────────┐
│  CONTRACT TERMS:                                              │
│  • Target Cost:    $100,000                                  │
│  • Target Fee:      $10,000                                  │
│  • Target Price:   $110,000 (cost + fee)                     │
│  • Ceiling Price:  $130,000                                  │
│  • Share Ratio:     80/20 (buyer 80%, seller 20%)            │
│                                                              │
│  PTA = ($130,000 − $110,000) / 0.80 + $100,000              │
│  PTA = $20,000 / 0.80 + $100,000                            │
│  PTA = $25,000 + $100,000                                    │
│  PTA = $125,000                                              │
│                                                              │
│  MEANING: If actual costs reach $125,000 or more,           │
│  the seller pays ALL additional overruns.                     │
│  The buyer never pays more than the ceiling ($130,000).      │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### PTA Visual

```
Cost:    $100K         $125K        $130K+
         Target        PTA          Ceiling
           │             │             │
           ▼             ▼             ▼
    ├──────┼─────────────┼─────────────┼──────
    │ Under│   Shared    │  Seller     │
    │Target│   80/20     │  pays ALL   │ Buyer
    │      │             │  overruns   │ NEVER
    │Seller│  Buyer 80%  │             │ pays
    │keeps │  Seller 20% │             │ more than
    │savings│            │             │ ceiling
    └──────┴─────────────┴─────────────┘
```

---

## 💰 Incentive Fee Calculations

### FPIF Example — What Does the Seller Actually Get?

```
CONTRACT: Target Cost=$200K, Target Fee=$30K, Ceiling=$260K
Share Ratio: 70/30 (buyer/seller)

SCENARIO 1: Actual Cost = $180K (Under budget! 🎉)
  Savings = $200K - $180K = $20K
  Seller bonus = $20K × 30% = $6K
  Final Fee = $30K + $6K = $36K
  Final Price = $180K + $36K = $216K ✅

SCENARIO 2: Actual Cost = $220K (Over budget 😬)
  Overrun = $220K - $200K = $20K
  Seller penalty = $20K × 30% = $6K
  Final Fee = $30K - $6K = $24K
  Final Price = $220K + $24K = $244K

SCENARIO 3: Actual Cost = $250K (Way over! 😱)
  Calculated Price = $250K + ($30K - $50K×30%) = $250K + $15K = $265K
  BUT ceiling is $260K!
  Final Price = $260K (capped at ceiling)
  Seller effectively gets only $10K fee ($260K - $250K)
```

### CPIF Example

```
CONTRACT: Target Cost=$100K, Target Fee=$10K
Share Ratio: 80/20, Min Fee=$5K, Max Fee=$15K

Actual Cost = $90K (Under budget!)
  Savings = $100K - $90K = $10K
  Seller bonus = $10K × 20% = $2K
  Total Fee = $10K + $2K = $12K ✅ (within $5K-$15K range)
  Total Price = $90K + $12K = $102K

Actual Cost = $120K (Over budget)
  Overrun = $120K - $100K = $20K
  Seller penalty = $20K × 20% = $4K
  Calculated Fee = $10K - $4K = $6K ✅ (above min $5K)
  Total Price = $120K + $6K = $126K
```

---

## 🔄 Make-or-Buy Decision

```
SHOULD WE:

┌──────────────────┐    OR    ┌──────────────────┐
│     MAKE IT      │          │     BUY IT       │
│   (Do it         │          │   (Hire an       │
│    in-house)     │          │    outside firm)  │
├──────────────────┤          ├──────────────────┤
│ ✅ More control  │          │ ✅ Faster        │
│ ✅ Build expertise│          │ ✅ Expert quality│
│ ✅ Protect IP    │          │ ✅ Less staff    │
│ ❌ Need resources│          │ ❌ Less control  │
│ ❌ May be slower │          │ ❌ Dependency    │
│ ❌ Higher fixed  │          │ ❌ IP exposure   │
│    costs         │          │ ❌ Contract mgmt │
└──────────────────┘          └──────────────────┘
```

---

## 📋 Key Procurement Documents

```
Buyer Sends:                    Seller Responds:
─────────────                   ────────────────
SOW (Statement of Work)    →    Understands the work
RFI (Request for Info)     →    Provides info about capabilities
RFQ (Request for Quotation)→    Provides a PRICE quote
RFP (Request for Proposal) →    Provides a detailed PROPOSAL
IFB (Invitation for Bid)  →    Submits a competitive BID
```

| Document | Purpose                                     | What Sellers Provide       |
| -------- | ------------------------------------------- | -------------------------- |
| **SOW**  | Describes the work to be done               | N/A (buyer document)       |
| **RFI**  | "Can you do this? Tell us about yourselves" | Company info, capabilities |
| **RFQ**  | "How much will this cost?"                  | Price/quote only           |
| **RFP**  | "Show us your approach AND price"           | Detailed proposal + price  |
| **IFB**  | "Give us your best price" (fixed scope)     | Sealed bid                 |

### Other Important Documents

```
┌──────────────────────────────────────────────────────────────┐
│  NDA (Non-Disclosure Agreement)                              │
│  → Protects confidential information shared during bidding   │
│  → Signed BEFORE sharing detailed project info               │
│                                                              │
│  LOI (Letter of Intent)                                       │
│  → Indicates buyer's INTENT to contract (not binding)        │
│  → Allows seller to begin preliminary work                   │
│                                                              │
│  Teaming Agreement                                            │
│  → Agreement between sellers to bid TOGETHER as a team       │
│  → Common in large government contracts                      │
│  → Defines each party's roles before the bid                 │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 🏛️ Bid Conference (Bidder Conference)

A meeting where the buyer answers potential sellers' questions about the procurement:

```
┌──────────────────────────────────────────────────────────────┐
│                     BID CONFERENCE                            │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  PURPOSE:                                                    │
│  • Ensure all sellers have EQUAL understanding of the work  │
│  • Answer questions about the SOW, requirements, terms      │
│  • Provide a level playing field                             │
│                                                              │
│  RULES:                                                      │
│  ✅ All bidders attend the SAME conference                   │
│  ✅ Questions and answers shared with ALL bidders            │
│  ✅ No private side-conversations with individual sellers    │
│  ✅ All clarifications documented in addenda                 │
│  ❌ No favoritism or sharing one bidder's ideas with others │
│                                                              │
│  ALSO CALLED: Contractor conference, vendor conference,      │
│  pre-bid conference                                          │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 📊 Source Selection Methods

| Method                  | Description                                |
| ----------------------- | ------------------------------------------ |
| **Least Cost**          | Lowest price wins (for commodity items)    |
| **Qualifications Only** | Best qualified, price discussed later      |
| **Quality/Cost-Based**  | Weighted scoring (quality 70%, cost 30%)   |
| **Sole Source**         | Only one seller can do it (no competition) |
| **Fixed Budget**        | Scope adjusted to fit budget               |

### Weighted Scoring Example

| Criteria           | Weight | Seller A Score | Seller A Weighted | Seller B Score | Seller B Weighted |
| ------------------ | ------ | -------------- | ----------------- | -------------- | ----------------- |
| Technical Approach | 40%    | 8              | 3.2               | 9              | 3.6               |
| Experience         | 30%    | 9              | 2.7               | 7              | 2.1               |
| Price              | 20%    | 7              | 1.4               | 8              | 1.6               |
| References         | 10%    | 8              | 0.8               | 9              | 0.9               |
| **TOTAL**          | 100%   |                | **8.1**           |                | **8.2** ✅        |

**Winner: Seller B** (highest weighted score)

---

## ⚖️ Claims Administration

Claims (also called disputes or appeals) arise when buyer and seller disagree:

```
┌──────────────────────────────────────────────────────────────┐
│                CLAIMS RESOLUTION PATH                         │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  STEP 1: NEGOTIATION (preferred — cheapest & fastest)       │
│     └── Buyer and seller try to resolve directly            │
│                                                              │
│  STEP 2: MEDIATION (if negotiation fails)                   │
│     └── Neutral third party FACILITATES agreement            │
│     └── Non-binding — mediator cannot force a decision      │
│                                                              │
│  STEP 3: ARBITRATION (if mediation fails)                   │
│     └── Neutral third party DECIDES the outcome             │
│     └── Usually binding — both parties must accept           │
│                                                              │
│  STEP 4: LITIGATION (last resort! ⚠️)                       │
│     └── Go to court — most expensive and time-consuming     │
│     └── Damages relationships permanently                    │
│                                                              │
│  PMI PREFERENCE: Negotiate first! Litigation = last resort  │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔒 Contract Closure

All contracts must be **formally closed**, even if terminated early:

```
CONTRACT CLOSURE CHECKLIST:

✅ Verify all work is COMPLETE and ACCEPTED
✅ Ensure all PAYMENTS are made
✅ Settle any open CLAIMS or disputes
✅ Update RECORDS (lessons learned, contract files)
✅ Formal SIGN-OFF from both parties
✅ Return or dispose of MATERIALS/EQUIPMENT
✅ Release RESOURCES
✅ Archive all contract DOCUMENTATION

⚠️ IMPORTANT:
• Contracts can be terminated for CONVENIENCE (buyer's right)
  or for DEFAULT (seller failed to perform)
• Even terminated contracts must be formally closed
• Lessons learned are captured for future procurements
```

---

## 🔍 Procurement Audits

A structured review of the procurement process:

```
PURPOSE OF A PROCUREMENT AUDIT:
• Identify successes and failures in procurement
• Document lessons learned for future projects
• Review contract administration effectiveness
• Assess if processes were followed correctly

TIMING: During Control Procurements and/or during closure
OUTPUT: Procurement audit report (feeds into Lessons Learned)
```

---

## ❓ Interactive Questions

### Question 1: Contract Selection

**You're hiring a company to build a custom warehouse. You have detailed blueprints and exact specifications. Which contract type is best?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Firm Fixed Price (FFP)** — Because:

- Scope is well-defined (detailed blueprints)
- Specifications are clear
- Seller can accurately price the work
- Buyer gets cost certainty

</details>

### Question 2: Risk Allocation

**Under a Cost Plus Fixed Fee (CPFF) contract, the project costs $120K more than estimated. Who pays?**

<details>
<summary>👉 Click to reveal the answer</summary>

**The BUYER pays.** Under Cost Reimbursable contracts, the buyer pays ALL actual costs. The seller gets reimbursed for their costs PLUS their fixed fee, regardless of cost overruns. This is why CR contracts put MOST risk on the buyer.

</details>

### Question 3: PTA Calculation

**Contract terms: Target Cost=$500K, Target Fee=$50K, Ceiling=$650K, Share Ratio=80/20 (buyer/seller). What is the PTA?**

<details>
<summary>👉 Click to reveal the answer</summary>

```
Target Price = $500K + $50K = $550K

PTA = (Ceiling - Target Price) / Buyer's Share + Target Cost
PTA = ($650K - $550K) / 0.80 + $500K
PTA = $100K / 0.80 + $500K
PTA = $125K + $500K
PTA = $625,000
```

**If actual costs reach $625K, the seller absorbs ALL additional costs.** The buyer never pays more than the $650K ceiling.

</details>

### Question 4: Claims Resolution

**A seller claims they are owed additional money because the buyer changed the requirements mid-project. The buyer disagrees. What should happen first?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Negotiation first!** The buyer and seller should try to resolve the claim through direct discussion. Review the contract terms, change orders, and documentation. If they can't agree, escalate to mediation, then arbitration, and only as a last resort, litigation.

</details>

### Question 5: Make or Buy

**Your team has never built a mobile payment system, but it's critical to your project. A specialized firm can deliver it in 3 months. Your team estimates 8 months. What do you recommend?**

<details>
<summary>👉 Click to reveal the answer</summary>

**BUY (outsource)** — Because:

- Your team lacks expertise (quality risk if built in-house)
- Specialized firm is 5 months faster (schedule advantage)
- Critical component deserves expert execution
- Your team can focus on what they're good at

</details>

---

## ⚠️ Common Mistakes & Exam Traps

```
┌──────────────────────────────────────────────────────────────┐
│              PROCUREMENT MANAGEMENT EXAM TRAPS                │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ❌ TRAP: Thinking FFP = no risk for buyer                   │
│  ✅ FIX:  FFP still has risk — seller may cut corners,      │
│           deliver low quality, or go bankrupt                │
│                                                              │
│  ❌ TRAP: Confusing PTA with ceiling price                   │
│  ✅ FIX:  PTA = cost where seller absorbs ALL overruns      │
│           Ceiling = maximum the buyer EVER pays              │
│                                                              │
│  ❌ TRAP: Going to litigation as first step for a claim     │
│  ✅ FIX:  PMI order: Negotiate → Mediate → Arbitrate →      │
│           Litigate (always negotiate FIRST)                  │
│                                                              │
│  ❌ TRAP: Thinking T&M is always bad                         │
│  ✅ FIX:  T&M is appropriate when scope is undefined and    │
│           duration is short. Add a "not-to-exceed" clause!  │
│                                                              │
│  ❌ TRAP: Not closing contracts that were terminated        │
│  ✅ FIX:  ALL contracts must be formally closed, even if    │
│           terminated for convenience or default              │
│                                                              │
│  ❌ TRAP: Sharing one bidder's questions privately          │
│  ✅ FIX:  ALL questions and answers must be shared with     │
│           ALL bidders equally (bid conference rule)          │
│                                                              │
│  ❌ TRAP: Thinking the PM manages the legal contract alone  │
│  ✅ FIX:  The PM manages the RELATIONSHIP and deliverables. │
│           Legal/contracts should handle legal terms.         │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 🧠 Memory Techniques & Mnemonics

### Contract Risk — "**F**ixed is **F**or the **S**eller's risk"

- **F**ixed Price = Seller has MOST risk (they eat overruns)
- **C**ost Reimbursable = Buyer has MOST risk (they pay ALL costs)
- **T**&M = risk is **T**ied between both (shared)

### Procurement Documents — "**S**illy **I**nterns **Q**uestion **P**rofessors' **B**ids"

- **S**OW (defines work)
- **I**FB (invitation — sealed bid)
- **R**F**Q** (how much?)
- **R**F**P** (show your plan + price)
- **R**FI (tell us about yourself)

### Claims Resolution — "**N**ever **M**ake **A**ngry **L**awyers rich"

- **N**egotiate → **M**ediate → **A**rbitrate → **L**itigate

### PTA Formula — "**C**eiling minus **T**arget **P**rice, **D**ivided by **B**uyer's share, **P**lus **T**arget **C**ost"

- CTP / B + TC = PTA

---

## 🏛️ PMI-isms for Procurement

```
┌──────────────────────────────────────────────────────────────┐
│  1. Negotiate FIRST in all disputes — litigation is LAST    │
│  2. All contracts MUST be formally closed                    │
│  3. The PM manages the WORK, not the legal terms            │
│  4. Bid conferences must treat ALL sellers equally           │
│  5. Source selection should be objective (weighted criteria) │
│  6. FFP for well-defined scope; CR for undefined scope      │
│  7. Always use a NOT-TO-EXCEED clause on T&M contracts      │
│  8. The buyer can terminate for CONVENIENCE (it's their     │
│     right under the contract)                                │
│  9. Procurement audits improve future procurement processes │
│ 10. Changes to contracts go through formal change control    │
└──────────────────────────────────────────────────────────────┘
```

---

## 📝 Lesson Summary

```
┌──────────────────────────────────────────────────────────────┐
│                    MODULE 14 SUMMARY                          │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ✅ Contract Types: Fixed Price, T&M, Cost Reimbursable      │
│  ✅ Risk: FP = seller risk, CR = buyer risk, T&M = shared    │
│  ✅ PTA = (Ceiling-Target Price)/Buyer% + Target Cost        │
│  ✅ Incentive fees: shared savings/overruns per ratio        │
│  ✅ Make-or-Buy: Cost, time, expertise, control analysis     │
│  ✅ Documents: SOW, RFI, RFQ, RFP, IFB, NDA, LOI           │
│  ✅ Bid conference: ALL bidders treated equally              │
│  ✅ Claims: Negotiate → Mediate → Arbitrate → Litigate      │
│  ✅ ALL contracts must be formally closed                    │
│  ✅ Source Selection: Weighted scoring is most objective      │
│  ✅ FFP for clear scope; CPFF for unclear scope              │
│  ✅ Procurement audits = lessons learned for future          │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

**[⬅️ Previous: Module 13 — Risk Management](Module-13-Risk-Management.md)** | **[➡️ Next: Module 15 — Stakeholder Management](Module-15-Stakeholder-Management.md)**

---

_📘 Stage 2: Intermediate Level | Module 14 of 25 | PMP Learning Program_
