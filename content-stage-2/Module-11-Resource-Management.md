# Module 11: Resource Management

## 📘 Stage 2: Intermediate Level — Planning and Managing Projects

---

```
📍 You are here: Module 11 of 25
⬅️ Previous: Module 10 - Quality Management
➡️ Next: Module 12 - Communications Management
```

---

## 🎯 Learning Objectives

After completing this lesson, you will be able to:

- Plan and manage project resources (human and physical)
- Build and develop high-performing teams
- Use the Tuckman team development model
- Create and use a RACI chart with real examples
- Understand motivation theories (Maslow, Herzberg, McGregor, McClelland, Vroom)
- Apply the 5 types of PM power
- Manage virtual teams effectively
- Set up team charters and ground rules
- Resolve resource conflicts using the right technique

---

## 💡 What Is Resource Management?

Resource Management answers: **"WHO does the work, and WHAT do they need?"**

```
┌──────────────────────────────────────────────────────────────┐
│              RESOURCE MANAGEMENT PROCESSES                    │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  1. Plan Resource Management     (How we'll handle resources)│
│  2. Estimate Activity Resources  (What/who do we need?)     │
│  3. Acquire Resources            (Get the people/materials) │
│  4. Develop Team                 (Build skills & cohesion)  │
│  5. Manage Team                  (Lead day-to-day)          │
│  6. Control Resources            (Monitor utilization)      │
│                                                              │
│  Resources = PEOPLE + Physical (equipment, materials, etc.) │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 👥 Tuckman's Team Development Model

Teams go through 5 stages. The PM's role changes at each stage:

```
Performance
    ▲
    │                              ┌────────────┐
    │                         ┌────┤ PERFORMING │
    │                    ┌────┘    └────────────┘
    │               ┌────┘   ┌────────────┐
    │          ┌────┘   ┌────┤  NORMING   │
    │     ┌────┘   ┌────┘    └────────────┘
    │┌────┘   ┌────┘  ┌────────────┐
    ││   ┌────┘  ┌────┤  STORMING  │ ← Most conflict!
    ││───┘  ┌────┘    └────────────┘
    │┌──────┘  ┌────────────┐
    ││    ┌────┤  FORMING   │
    │└────┘    └────────────┘         ┌────────────┐
    │                                 │ ADJOURNING │
    └─────────────────────────────────┴────────────┴──▶ Time
```

| Stage          | What Happens                           | PM Role                                    |
| -------------- | -------------------------------------- | ------------------------------------------ |
| **Forming**    | Team meets, polite, uncertain          | **Directing** — Guide, provide structure   |
| **Storming**   | Conflicts emerge, power struggles      | **Coaching** — Mediate, build trust        |
| **Norming**    | Team finds rhythm, collaboration grows | **Supporting** — Facilitate, delegate      |
| **Performing** | High productivity, self-managing       | **Delegating** — Empower, remove obstacles |
| **Adjourning** | Project ends, team disbands            | **Celebrating** — Recognize, transitions   |

> **Key Exam Point:** Adding a NEW member to a Performing team sends it back to **Forming**! The stages restart.

### 🧠 Memory Technique:

**"Furious Storms Normally Pass Away"**

- **F**orming → **S**torming → **N**orming → **P**erforming → **A**djourning

---

## 📋 RACI Chart — Responsibility Assignment Matrix

The RACI chart maps **WHO** does **WHAT** on each deliverable or activity.

```
R = RESPONSIBLE  — Does the work (can be multiple people)
A = ACCOUNTABLE  — Ultimately answerable (ONLY ONE per task!)
C = CONSULTED    — Provides input (two-way communication)
I = INFORMED     — Kept updated (one-way communication)
```

### RACI Chart Example: Website Redesign Project

| Activity             | PM  | Designer | Developer | Sponsor | QA Lead |
| -------------------- | --- | -------- | --------- | ------- | ------- |
| Create wireframes    | A   | R        | C         | I       | I       |
| Develop frontend     | A   | C        | R         | I       | C       |
| Write test cases     | I   | I        | C         | I       | R/A     |
| Approve go-live      | R   | I        | I         | A       | C       |
| Database migration   | A   | I        | R         | I       | C       |
| User acceptance test | A   | C        | C         | I       | R       |

### RACI Rules (PMP Exam!)

```
┌──────────────────────────────────────────────────────────────┐
│                     RACI RULES                                │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ✅ Every row MUST have exactly ONE "A" (Accountable)        │
│  ✅ Every row MUST have at least one "R" (Responsible)       │
│  ❌ No row should have ZERO assignments                      │
│  ⚠️ Too many R's on one row = unclear ownership             │
│  ⚠️ One person with too many A's = bottleneck               │
│  💡 A and R can be the same person                           │
│                                                              │
│  VARIANTS:                                                   │
│  RASCI = adds S (Support)                                    │
│  RACI-VS = adds V (Verify) and S (Sign-off)                │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 💪 Motivation Theories (PMP Exam Topics)

### Maslow's Hierarchy of Needs

```
        /\
       /  \     5. SELF-ACTUALIZATION
      / 5  \       (Growth, creativity)
     /──────\
    /   4    \  4. ESTEEM
   /──────────\    (Recognition, respect)
  /     3      \ 3. SOCIAL/BELONGING
 /──────────────\   (Teamwork, friendship)
/      2         \2. SAFETY
/──────────────────\  (Job security, salary)
/        1          \1. PHYSIOLOGICAL
/────────────────────\ (Food, shelter, basics)
```

**PM Application:** You can't motivate someone with recognition (Level 4) if they're worried about job security (Level 2).

### Herzberg's Two-Factor Theory

```
┌────────────────────┬────────────────────┐
│  HYGIENE FACTORS   │  MOTIVATING FACTORS│
│  (Prevent unhappy) │  (Create happy)    │
├────────────────────┼────────────────────┤
│ • Salary           │ • Achievement      │
│ • Working conditions│ • Recognition     │
│ • Company policies │ • Meaningful work  │
│ • Job security     │ • Responsibility   │
│ • Supervision      │ • Growth           │
│                    │ • Advancement      │
├────────────────────┼────────────────────┤
│ Having these won't │ These actually     │
│ make people happy, │ MOTIVATE people    │
│ but lacking them   │ to perform better  │
│ makes them UNHAPPY │                    │
└────────────────────┴────────────────────┘
```

### McGregor's Theory X and Theory Y

| Theory X               | Theory Y                  |
| ---------------------- | ------------------------- |
| People are lazy        | People are self-motivated |
| Need to be controlled  | Want responsibility       |
| Avoid work             | Find work fulfilling      |
| Need punishment/reward | Seek growth               |
| **Micromanagement**    | **Empowerment**           |

> **PMP/PMI always favors Theory Y** (trust, empower, develop people)

### McClelland's Theory of Needs (Achievement Motivation)

Three motivating needs drive people differently:

```
┌──────────────────────────────────────────────────────────────┐
│               McCLELLAND'S THREE NEEDS                       │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  🏆 ACHIEVEMENT (nAch)                                       │
│     • Driven by personal accomplishment                      │
│     • Sets challenging but achievable goals                  │
│     • Wants feedback on performance                          │
│     • Best motivated by: challenging assignments             │
│                                                              │
│  🤝 AFFILIATION (nAff)                                       │
│     • Driven by harmonious relationships                     │
│     • Wants to be liked and accepted                         │
│     • Avoids conflict                                        │
│     • Best motivated by: team environment, collaboration     │
│                                                              │
│  👑 POWER (nPow)                                              │
│     • Driven by influence and control                        │
│     • Wants to lead and impact others                        │
│     • Can be personal power or institutional power           │
│     • Best motivated by: leadership roles, influence         │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

> **PMP Tip:** High nAch people make great individual contributors but may struggle as managers (they want to do things themselves rather than delegate).

### Vroom's Expectancy Theory

People are motivated when they believe:

```
MOTIVATION = Expectancy × Instrumentality × Valence

┌─────────────┐     ┌─────────────────┐     ┌──────────────┐
│ EXPECTANCY   │  ×  │ INSTRUMENTALITY │  ×  │   VALENCE    │
│ "Can I do it?"│     │ "Will it lead   │     │ "Do I want   │
│              │     │  to a reward?"  │     │  the reward?" │
└─────────────┘     └─────────────────┘     └──────────────┘

If ANY of the three = 0, motivation = 0!

Example:
• Team member CAN do the task (high expectancy)
• Doing it WILL lead to a bonus (high instrumentality)
• They DON'T want money, they want time off (low valence)
→ Motivation is LOW. Offer what THEY value!
```

---

## 👑 The 5 Types of PM Power

This is a **heavily tested PMP topic**:

```
┌──────────────────────────────────────────────────────────────┐
│               5 TYPES OF PROJECT MANAGER POWER                │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ⭐ EXPERT Power                                             │
│     Based on: Knowledge and skills                           │
│     "I trust their judgment because they know their stuff"  │
│     → PMI's MOST PREFERRED power type                       │
│                                                              │
│  ⭐ REFERENT Power                                            │
│     Based on: Personal charisma and relationships            │
│     "I follow them because I respect and like them"         │
│     → PMI's 2nd most preferred                              │
│                                                              │
│  ⚡ LEGITIMATE (Formal/Positional) Power                     │
│     Based on: Job title / organizational position            │
│     "I follow them because they're the PM"                  │
│     → Least effective but commonly used                     │
│                                                              │
│  💰 REWARD Power                                              │
│     Based on: Ability to give rewards                        │
│     "I do what they say because they can give me a bonus"   │
│     → Only works short-term                                 │
│                                                              │
│  ⚠️ COERCIVE (Punishment) Power                              │
│     Based on: Ability to punish                              │
│     "I do what they say because I fear consequences"        │
│     → PMI's LEAST PREFERRED — creates toxic culture         │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Power Ranking (PMI Preference):

```
BEST  ──→  Expert > Referent > Reward > Legitimate > Coercive  ──→ WORST
```

---

## 🌐 Virtual Teams

Virtual teams are increasingly common and frequently tested:

```
┌──────────────────────────────────────────────────────────────┐
│                VIRTUAL TEAM CHALLENGES                        │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  🕐 Time zone differences (scheduling meetings)             │
│  🌍 Cultural differences (communication styles)             │
│  📡 Technology dependency (tools must work reliably)        │
│  🤝 Trust building (harder without face-to-face)            │
│  📋 Communication overhead (more effort to stay aligned)    │
│  😔 Isolation and disengagement                             │
│                                                              │
│  PM STRATEGIES FOR VIRTUAL TEAMS:                           │
│  ✅ Establish clear ground rules and communication norms    │
│  ✅ Use video calls over audio (builds connection)          │
│  ✅ Document everything (shared wiki, project portal)       │
│  ✅ Rotate meeting times for fairness across time zones     │
│  ✅ Create social bonding opportunities (virtual team events)│
│  ✅ Over-communicate rather than under-communicate          │
│  ✅ Build a team charter collaboratively                    │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 📜 Team Charter & Ground Rules

### Team Charter

A document created BY the team that establishes:

| Element                 | Description                                             |
| ----------------------- | ------------------------------------------------------- |
| **Team Values**         | What behaviors do we commit to?                         |
| **Communication**       | How/when will we communicate?                           |
| **Decision-Making**     | How do we make decisions? (consensus, vote, PM decides) |
| **Conflict Resolution** | How do we handle disagreements?                         |
| **Working Hours**       | Core hours, flexibility, time zones                     |
| **Meeting Norms**       | Agenda required? Start on time? Camera on?              |

### Ground Rules Examples

```
1. Respect all opinions — no personal attacks
2. Come prepared to meetings
3. Raise blockers within 24 hours
4. Keep cameras on during video calls
5. Respond to messages within 4 business hours
6. Decisions require 2/3 team agreement
7. Retrospective feedback stays in the team
```

> **PMP Exam:** Team charter is created during **Develop Team**. Ground rules reduce conflict and set expectations early.

---

## 🏢 Colocation (War Room)

**Colocation** = Placing team members in the same physical location.

```
┌──────────────────────────────────────────────────────────────┐
│  BENEFITS OF COLOCATION:                                     │
│  ✅ Faster communication (just walk over and ask)            │
│  ✅ Better team bonding and trust                            │
│  ✅ Quick problem solving (osmotic communication)            │
│  ✅ Visual management (physical boards, charts)              │
│  ✅ Reduced misunderstandings                                │
│                                                              │
│  "WAR ROOM" = A dedicated project room with:                │
│  • Team seating together                                     │
│  • Whiteboards and project visuals                           │
│  • Burn-down charts and status boards                        │
│  • Open layout for easy collaboration                        │
│                                                              │
│  PMI PREFERENCE: Colocation when possible.                   │
│  Virtual teams when not possible → use technology bridges.  │
└──────────────────────────────────────────────────────────────┘
```

---

## 🧠 Emotional Intelligence (EQ)

A PM's ability to recognize and manage their own emotions AND others' emotions.

```
EQ COMPONENTS (Daniel Goleman):

┌─────────────────────────────────────────────┐
│  SELF                    OTHERS              │
│  ─────                   ──────              │
│  Self-Awareness    →    Social Awareness     │
│  (Know your own         (Empathy, reading    │
│   emotions)              the room)            │
│                                              │
│  Self-Management   →    Relationship Mgmt    │
│  (Control your          (Influence, conflict │
│   impulses)              resolution, teamwork)│
└─────────────────────────────────────────────┘

PM Application:
• Sensing team frustration before it becomes conflict
• Staying calm under pressure in stakeholder meetings
• Motivating team members based on what drives THEM
• Adapting communication style to each person
```

> **PMP Exam:** Emotional Intelligence is considered MORE important than IQ for project managers. PMI heavily emphasizes EQ.

---

## 🔧 Resource Tools

### Resource Histogram

```
Hours
  8 │ ██ ██ ██ ██ ██ ██ ██ ██
  6 │ ██ ██ ██ ██ ██ ██ ██ ████ ← Over-allocated!
  4 │ ████ ██ ██ ████ ██ ██ ██ ██
  2 │ ████████ ████████ ████████
    └───────────────────────────
     W1  W2  W3  W4  W5  W6  W7

Over-allocation: When someone is assigned more work than capacity
Solution: RESOURCE LEVELING or RESOURCE SMOOTHING
```

### Resource Leveling vs. Resource Smoothing

| Technique              | What It Does                            | Impact                      |
| ---------------------- | --------------------------------------- | --------------------------- |
| **Resource Leveling**  | Adjusts schedule to fix over-allocation | May extend project duration |
| **Resource Smoothing** | Adjusts within float only               | Does NOT extend duration    |

### Resource Breakdown Structure (RBS)

```
                    PROJECT RESOURCES
                   /        |         \
               People    Equipment    Materials
              /    \        |        /     \
        Internal  External  Tools   Software  Hardware
         /    \       |
    Dev Team  QA  Contractors
```

---

## 🏢 Conflict Resolution Techniques

| Technique                     | Description                        | When to Use                        | Win/Lose   |
| ----------------------------- | ---------------------------------- | ---------------------------------- | ---------- |
| **Collaborate/Problem Solve** | Find a solution everyone agrees to | Complex issues, need buy-in        | Win-Win ✅ |
| **Compromise/Reconcile**      | Everyone gives up something        | Equal power, need quick resolution | Lose-Lose  |
| **Withdraw/Avoid**            | Walk away from the conflict        | Trivial issue, need cool-down      | Lose-Lose  |
| **Smooth/Accommodate**        | Emphasize agreement areas          | Relationship is more important     | Lose-Win   |
| **Force/Direct**              | Use authority to decide            | Emergency, safety issues           | Win-Lose   |

> **PMP Exam Preference:** **Collaborate/Problem Solve** is ALWAYS the best first approach. Force is the last resort.

### Top Sources of Conflict on Projects (in order):

```
1. SCHEDULES  ← #1 cause of conflict!
2. Project priorities
3. Resources (people and equipment)
4. Technical opinions
5. Administrative procedures
6. Cost
7. Personality
```

> **Exam Tip:** The #1 source of conflict is **schedules**, NOT personality clashes!

---

## ❓ Interactive Questions

### Question 1: Tuckman's Model

**Your new team has been together for 2 weeks. Two senior developers disagree on the technical approach and refuse to compromise. What Tuckman stage is the team in?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Storming** — This is the conflict stage where team members push back on boundaries, challenge authority, and compete for influence. The PM should act as a **coach** — mediating the conflict and helping the team establish norms.

</details>

### Question 2: Motivation

**A team member says, "I like the work, but I'm worried about layoffs." What level of Maslow's hierarchy should you address first?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Level 2: Safety Needs (job security)**

You must address their fear about layoffs BEFORE trying to motivate them with challenging work or recognition. Lower-level needs must be met first.

</details>

### Question 3: Conflict Resolution

**Two team members disagree about the testing approach. The project deadline is 2 days away. What conflict resolution technique do you use?**

<details>
<summary>👉 Click to reveal the answer</summary>

Given the urgent deadline, **Compromise** or even **Force/Direct** may be necessary. While Collaborate is ideal, time pressure sometimes requires a quick decision. The PM should make a decision, explain the reasoning, and commit to revisiting the approach for future phases.

</details>

### Question 4: RACI

**In a RACI chart, a task has two people marked as "A" (Accountable). What's wrong?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Each task must have exactly ONE Accountable person.** Having two "A"s means no one is truly accountable — "when everyone is accountable, no one is accountable." Fix it by deciding which person has final authority for that task.

</details>

### Question 5: PM Power

**A PM says, "Do this because I'm the project manager." What type of power are they using? Is this effective?**

<details>
<summary>👉 Click to reveal the answer</summary>

**Legitimate (Formal/Positional) Power.** This is NOT very effective — it's one of the weaker power types. People comply but aren't motivated. PMI prefers **Expert** and **Referent** power, where people follow because they trust the PM's knowledge or respect them personally.

</details>

---

## ⚠️ Common Mistakes & Exam Traps

```
┌──────────────────────────────────────────────────────────────┐
│              RESOURCE MANAGEMENT EXAM TRAPS                   │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ❌ TRAP: Thinking personality is the #1 source of conflict  │
│  ✅ FIX:  SCHEDULES are the #1 source of conflict!          │
│                                                              │
│  ❌ TRAP: Using Force/Direct as the default approach        │
│  ✅ FIX:  Collaborate/Problem Solve FIRST, always           │
│                                                              │
│  ❌ TRAP: Thinking Forming → Performing is linear/permanent │
│  ✅ FIX:  Adding new members restarts the cycle!            │
│                                                              │
│  ❌ TRAP: Confusing Resource Leveling with Smoothing        │
│  ✅ FIX:  Leveling CAN extend schedule; Smoothing CANNOT   │
│                                                              │
│  ❌ TRAP: Thinking salary increases motivate (Herzberg)     │
│  ✅ FIX:  Salary is a HYGIENE factor — removing             │
│           dissatisfaction ≠ creating motivation              │
│                                                              │
│  ❌ TRAP: Having 2+ Accountable people on a RACI row        │
│  ✅ FIX:  ONLY ONE "A" per task — that's non-negotiable     │
│                                                              │
│  ❌ TRAP: Using Coercive power to get results               │
│  ✅ FIX:  PMI prefers Expert and Referent power             │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 🧠 Memory Techniques & Mnemonics

### Motivation Theories — "**M**y **H**ero **M**r. **M**c**V**room"

- **M**aslow (Hierarchy of Needs)
- **H**erzberg (Two-Factor: Hygiene + Motivators)
- **M**cGregor (Theory X vs Y)
- **Mc**Clelland (Achievement, Affiliation, Power)
- **V**room (Expectancy Theory)

### PM Powers — "**E**very **R**eally **L**azy **R**ascal **C**heats"

- **E**xpert (BEST)
- **R**eferent
- **L**egitimate
- **R**eward
- **C**oercive (WORST)

### Conflict Resolution — "**C**lever **C**ats **W**ill **S**martly **F**ight"

- **C**ollaborate (Win-Win) ← BEST
- **C**ompromise (Lose-Lose)
- **W**ithdraw (Lose-Lose)
- **S**mooth (Lose-Win)
- **F**orce (Win-Lose) ← WORST

---

## 🏛️ PMI-isms for Resource Management

```
┌──────────────────────────────────────────────────────────────┐
│  1. Theory Y over Theory X — ALWAYS trust and empower       │
│  2. Collaborate FIRST in conflicts, Force is LAST resort    │
│  3. Expert & Referent power are BEST                         │
│  4. Addressing root causes > treating symptoms              │
│  5. PM is responsible for developing the team               │
│  6. Colocation is preferred when possible                    │
│  7. Virtual teams need MORE communication, not less          │
│  8. Emotional Intelligence is critical for PMs              │
│  9. Recognition and celebration matter (Adjourning phase)    │
│ 10. Resource over-allocation must be resolved, not ignored   │
└──────────────────────────────────────────────────────────────┘
```

---

## 📝 Lesson Summary

```
┌──────────────────────────────────────────────────────────────┐
│                    MODULE 11 SUMMARY                          │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ✅ Resources = People + Physical (equipment, materials)     │
│  ✅ Tuckman: Forming→Storming→Norming→Performing→Adjourning │
│  ✅ RACI: Responsible, Accountable (only 1!), Consulted,     │
│     Informed                                                 │
│  ✅ Maslow: 5 levels of needs (lower first!)                │
│  ✅ Herzberg: Hygiene (prevent unhappy) + Motivators (happy) │
│  ✅ McGregor: Theory X (control) vs Y (empower) — PMI = Y  │
│  ✅ McClelland: Achievement, Affiliation, Power needs       │
│  ✅ Vroom: Motivation = Expectancy × Instrumentality × Valence│
│  ✅ 5 PM Powers: Expert(best) > Referent > Legitimate >      │
│     Reward > Coercive(worst)                                 │
│  ✅ Conflict: Collaborate FIRST, Force LAST                  │
│  ✅ #1 source of conflict = SCHEDULES (not personality!)    │
│  ✅ Resource Leveling may extend schedule                    │
│  ✅ Resource Smoothing uses float only (no schedule change)  │
│  ✅ Virtual teams need extra communication and trust-building│
│  ✅ EQ is more important than IQ for PMs                    │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

**[⬅️ Previous: Module 10 — Quality Management](Module-10-Quality-Management.md)** | **[➡️ Next: Module 12 — Communications Management](Module-12-Communications-Management.md)**

---

_📘 Stage 2: Intermediate Level | Module 11 of 25 | PMP Learning Program_
