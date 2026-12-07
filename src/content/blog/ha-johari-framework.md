---
title: "The HA-Johari Matrix: A First-Principles Mental Model for Human–AI Collaboration"
description: "Why most people get stuck at 2x speedups or drown in AI slop—and a four-quadrant framework for turning LLMs from generic assistants into genuine discovery partners."
pubDate: 2026-12-07
tags: ["AI Engineering", "Human-AI Collaboration", "Mental Models", "Context Engineering", "LLMs"]
draft: false
heroImage: "/images/ha-johari/image-en.jpeg"
---

![The HA-Johari Matrix: A First-Principles Mental Model for Human–AI Collaboration](/images/ha-johari/image-en.jpeg)

As intelligence becomes something you can rent by the kilowatt-hour, a strange divide has opened up across engineering and product teams.

Two people can use the exact same frontier model on the exact same day. One uses it to crack a months-old architectural bottleneck; the other closes the tab convinced the model only produces polished, unusable slop.

We usually blame this gap on "prompt engineering." That misses the point. Prompts are syntax. What actually separates 2x incremental speedups from 10x breakthroughs is the **epistemic mental model** you bring to the conversation—specifically, how you estimate what *you* know, what *the model* knows, and what *neither of you* knows yet.

Even now, with AI coding assistants and agents embedded in daily workflows, most practitioners quietly fall into one of two failure modes. Neither is exclusive to a particular role or seniority level—the same person can fall into the first trap in their core domain and the second outside it; both are failures of calibration:

1. **Underestimating AI's Cross-Domain Leverage (The Insular Expert)**
   This isn't the caricature of a veteran refusing to touch AI. Most senior engineers already use LLMs for boilerplate and debugging. As Addy Osmani recently pointed out in *Your Ambition is Your Agent's Bottleneck*, the real trap is subtler: you hand the model small, safe, tightly scoped chores—and six months later conclude that "AI is only good for small tasks." On the genuinely hard research or architecture problems, domain experts still harbor a quiet assumption: *the model can't possibly match my ten years of scar tissue here.*
   That assumption misses where AI's true leverage lives. A frontier model doesn't need to be deeper than you in your narrow niche to make you dramatically better—its unfair advantage is **cross-domain synthesis**. Once you bring your hardest problems to the table instead of only safe chores, it can draw on battle-tested mechanisms from adjacent fields and translate them directly into your problem space—breaking your local optimum and compounding your own thinking.

2. **Underestimating Human Agency (The Hands-Off Delegator)**
   The opposite failure mode is equally common: dazzled by how effortlessly models generate code, specs, and decks, people assume complex work no longer requires deep human involvement. Hand over a one-line wish, wait for the magic.
   What this overlooks is that every real-world project is governed by **tacit constraints** that exist nowhere in a model's training data—budget ceilings, political history, failed past experiments, unspoken customer sensitivities. When you leave those constraints out, you don't get autonomy; you force the model to guess in the dark, producing fluent, structurally sound deliverables that fail on contact with reality.

> Underestimating AI locks cross-disciplinary insight outside the door. Underestimating yourself locks the model inside a dark room—leaving it no choice but to hallucinate.

Both failure modes make the same underlying mistake: treating human–AI collaboration as a static zero-sum trade-off rather than a dynamic system for resolving information asymmetry.

To break out of both traps, we need a shared coordinate system. I call it the **HA-Johari Matrix** (Human–AI Task Cognition Matrix).

## 1. The HA-Johari Matrix

In 1955, psychologists Joseph Luft and Harrington Ingham introduced the **Johari Window** to map what is known and unknown in human relationships. If we port that lens from interpersonal psychology to **human–AI collaboration on a concrete project**, we get a remarkably sharp 2×2 coordinate system:

* **X-Axis**: How well the **human** understands the specific task or project (*Unknown → Known*).
* **Y-Axis**: How well the **AI** understands the specific task or project (*Unknown → Known*).

Those two axes partition every piece of information in a collaboration into four distinct zones:

![Fig. 1: The HA-Johari Matrix — Base Architecture](/images/ha-johari/ha-johari-fig1-en.svg)

1. **Quadrant I (Top-Right: Human Knows + AI Knows) — The Alignment Zone**
   The execution sweet spot. Goals, constraints, trade-offs, and success criteria are explicitly shared. Here, model output is sharpest, hallucinations drop dramatically, and results ship with minimal rework.
2. **Quadrant II (Top-Left: Human Doesn't Know + AI Knows) — The Cross-Domain Mine**
   Vast interdisciplinary theory, algorithms, reference architectures, and battle-tested patterns from neighboring industries. This knowledge already exists inside the model, but sits outside your immediate awareness or recall.
3. **Quadrant IV (Bottom-Right: Human Knows + AI Doesn't Know) — Tacit Context**
   Your exclusive home turf: production scar tissue, org-level incentives, legacy tech debt, hard budget lines, and customer quirks. No general-purpose model can infer this from thin air.
4. **Quadrant III (Bottom-Left: Human Doesn't Know + AI Doesn't Know) — The Discovery Frontier**
   Hidden variables, unexposed failure modes, and genuinely novel solutions that neither you nor the model have formulated yet.

Map our two failure modes onto this grid and the pathology becomes obvious:

![Fig. 2: Diagnosing the Two Failure Modes on the HA-Johari Grid](/images/ha-johari/ha-johari-fig2-en.svg)

* **The Insular Expert** camps inside **Quadrant IV** and erects a wall between IV and II—neither syncing private context nor drawing on cross-domain insight. Quadrant I barely grows.
* **The Hands-Off Delegator** leaves **Quadrant IV** completely empty and expects **Quadrant II** alone to deliver. That pushes the model straight into **Quadrant III**, where probabilistic guessing masquerades as competence.

> **The First Principle of Human–AI Collaboration**: Continuously move your tacit context (Q4) and the model's cross-domain knowledge (Q2) into the Alignment Zone (Q1), while systematically compressing the Discovery Frontier (Q3).

## 2. Stock Alignment: Two Engines for Expanding Quadrant I

Before you can co-create anything genuinely new, you have to move existing knowledge into shared space. Getting this foundation right alone yields a solid **2x–3x speedup**. It requires running two engines in parallel.

### Engine 1: Externalize Tacit Context (Q4 → Q1)

Getting real leverage from an LLM starts with translating the unwritten rules in your head into explicit, machine-readable context. Before kicking off any non-trivial task, pack four elements into your opening context:

* **Context**: Why does this matter now, and what upstream/downstream systems does it touch?
* **Goal & Definition of Done**: Who is the deliverable for, and what objective criteria define success?
* **Hard Guardrails (vs. Legacy Inertia)**: What constraints are non-negotiable (budget, security, latency SLAs, compliance)? Crucially, separate *real guardrails* from *legacy process habits* inherited from an era when prototyping was slow. Give the model clear goals, guardrails, and verification criteria—don't micromanage every step.
* **Anti-Patterns**: What have you already tried that failed, and why?

Two practical boundaries matter in real enterprise settings:
* **Privacy & Sanitization Boundary**: Syncing Q4 never means pasting raw trade secrets, customer PII, or proprietary code into public endpoints. Share *abstracted structures, sanitized parameters, and constraint logic* with public models—and keep confidential payloads strictly inside private deployments or local models.
* **Human Bias in Q4**: Your tacit context isn't infallible; it can carry stale assumptions or misattributed causes. Invite the model to challenge questionable premises in Q4 with Q2 counterfactuals so you don't end up reinforcing your own blind spots.

**The practical shortcut: Reverse Interviewing.**
Most people omit critical context not out of laziness, but because of the curse of knowledge—you don't always know *what you know* that matters to the model. Flip the direction of inquiry at the start of a session, and ask for default assumptions so replying takes seconds:

```text
I need to solve [Task X]. Before proposing any solution, ask me the 3 highest-leverage clarifying questions about constraints, existing assets, and acceptance criteria—and include your default assumption for each so I can quickly confirm or correct.
```

This uses the model's Quadrant II breadth to pull Quadrant IV out of your head with minimal friction.

### Engine 2: Cross-Domain Structural Analogy (Q2 → Q1)

For experienced practitioners, the highest-ROI move isn't asking an LLM to write routine code—it's using its breadth to break your own local optimum.

Instead of asking *"How do I solve this problem?"*, abstract the problem's structure and ask for a **cross-domain translation**:

* *"If we treat our B2B customer churn alert system like an emergency room triage protocol or aviation fault isolation, how would you redesign our priority tiers?"*
* *"How do game economy designers prevent late-stage reward decay? Translate the core mechanism into a practical retention loop for our enterprise SaaS product."*

Once you hand over sanitized Quadrant IV constraints, the model stops acting like a search engine and starts acting like an interdisciplinary translator—feeding new mental models back into your own expertise.

## 3. Emergent Discovery: Crossing the Threshold in Quadrant III

If collaboration stops at *"I give you context, you give me reference knowledge,"* you are only moving existing inventory. The real 10x leap happens in **Quadrant III (Unknown / Unknown)**.

The crucial realization is that **the X and Y axes are not static**. As a multi-turn conversation progresses and context density builds, your own framing sharpens while the model's in-context reasoning deepens. Both boundaries expand outward together.

When high-density real-world constraints collide with cross-domain abstractions over multiple turns, the session crosses a **cognitive phase transition**: you stop retrieving known answers and start generating **net-new insights** that neither party held at turn one.

![Fig. 3: Dynamic Expansion and Three Pathways Out of Quadrant III](/images/ha-johari/ha-johari-fig3-en.svg)

In practice, moving from mutual unknown (Q3) to shared breakthrough (Q1) follows three distinct pathways:

1. **Path A (Q3 → Q4 → Q1) — The Spotlight (Human Breakthrough First)**
   A sharp question or cross-domain analogy from the AI illuminates a blind spot, triggering your own intuition or prompting a quick real-world check. *You* discover the new fact first (expanding Q4), then feed it back to align the model (entering Q1).
2. **Path B (Q3 → Q2 → Q1) — The Crucible (AI Synthesis First)**
   After absorbing your constraints, the model performs multi-hop reasoning across domains and synthesizes a novel structure you hadn't considered (expanding Q2). It then unpacks the mechanics so you can internalize and validate it (entering Q1).
3. **Path C (Q3 → Q1 Direct) — The Collider (Simultaneous Co-Creation)**
   Through rapid cycles of hypothesis, pushback, and refinement, context concentration crosses the threshold and a new framework crystallizes live in the thread—verified and adopted by both sides at once.

### A 4-Step Playbook for Working in Quadrant III

When you're staring at a problem where neither you nor the model has a clean answer upfront:

1. **Separate Facts from Assumptions**: Explicitly list what is verified versus what is merely assumed, exposing the real Q3 territory.
2. **Run Counterfactual Red-Teaming**: Ask the model to act as a skeptical post-mortem reviewer—*"If this ships and fails catastrophically in 90 days, which unstated assumption most likely killed it?"*
3. **Generate Hypotheses + Run Cheap Probes**: Have the model propose 2–3 falsifiable cross-domain hypotheses, then test them cheaply against reality (a sandbox benchmark, a small user cohort, a quick prototype).
4. **Lock In Gains**: Periodically distill validated insights into a crisp checkpoint summary so the cognitive boundary never regresses.

## 4. Two Illustrative Walkthroughs

To make the matrix concrete, the two composite scenarios below are distilled from recurring engineering and product bottlenecks, illustrating how applying HA-Johari step by step changes the trajectory of a session.

### Case 1: The Staff Architect Breaking a Local Optimum (Paths B, A & C in Action)

**Setup**: A staff backend architect is fighting intermittent database connection-pool meltdowns during peak promotional bursts (~80k QPS). He already uses AI daily for coding, yet subconsciously assumed this deep production bottleneck was beyond what an LLM could help with—caching, hot-key sharding, and DB partitioning were already maxed out, and infrastructure budget for the year was frozen.

Instead of staying boxed into familiar distributed-systems patterns, he ran a four-turn HA-Johari loop using sanitized production constraints:

#### Turn 1 — Inject Q4 (Hard Guardrails, Not Implementation Steps)

<div class="not-prose my-4 rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/60 dark:bg-sky-950/25 p-4 sm:p-5 text-sm leading-relaxed text-slate-800 dark:text-slate-200 space-y-3">
  <div class="inline-flex items-center gap-1.5 rounded-md bg-sky-100 dark:bg-sky-900/60 px-2 py-0.5 text-xs font-semibold text-sky-800 dark:text-sky-200">Prompt · Architect</div>
  <p>I'm trying to eliminate intermittent DB connection-pool exhaustion during 80k QPS traffic spikes. Before proposing solutions, lock in these constraints:</p>
  <ol class="list-decimal pl-5 space-y-1.5">
    <li><strong>Current state:</strong> Multi-tier caching and DB sharding are already maxed out. Core order deductions and non-core marketing/points ledger writes contend for the same DB pool and downstream RPC threads.</li>
    <li><strong>Budget guardrail:</strong> Zero budget for new hardware.</li>
    <li><strong>Business guardrail:</strong> Core order deductions must be strongly consistent with zero dropped orders; however, points/raffle ledger writes can tolerate up to 3 seconds of eventual consistency.</li>
    <li><strong>Failed attempt:</strong> Gateway-level 503 rate limiting rejected high-value paying orders and triggered business escalations.</li>
  </ol>
  <p>Confirm you've internalized these constraints. Do not suggest standard caching or hard rate-limiting.</p>
</div>

#### Turn 2 — Trigger Q2 (Cross-Domain Structural Analogy)

<div class="not-prose my-4 rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/60 dark:bg-sky-950/25 p-4 sm:p-5 text-sm leading-relaxed text-slate-800 dark:text-slate-200 space-y-2.5">
  <div class="inline-flex items-center gap-1.5 rounded-md bg-sky-100 dark:bg-sky-900/60 px-2 py-0.5 text-xs font-semibold text-sky-800 dark:text-sky-200">Prompt · Architect</div>
  <p>We've exhausted the standard web-scale playbook. Step outside software engineering—how do <strong>electrical grids (peak shaving)</strong> or <strong>large parcel-sortation hubs during holiday surges</strong> degrade gracefully under a fixed capacity ceiling with a strict "zero lost packages" rule? Translate the underlying mechanism into our architecture.</p>
</div>

#### Turn 3 — Path B Emergence (Q3 → Q2 → Q1: The Crucible)

<div class="not-prose my-4 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/25 p-4 sm:p-5 text-sm leading-relaxed text-slate-800 dark:text-slate-200 space-y-3">
  <div class="inline-flex items-center gap-1.5 rounded-md bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 text-xs font-semibold text-emerald-800 dark:text-emerald-200">AI · Synthesis</div>
  <p>Parcel hubs don't throw excess packages into the street (your failed 503s). They combine <strong>SLA-tiered lane separation</strong> with <strong>dynamic buffer backpressure</strong>. Given your <em>3-second delay tolerance + zero-drop</em> rule, build a <strong>value-tiered dynamic token reservoir</strong>:</p>
  <ul class="list-disc pl-5 space-y-1.5">
    <li>Split ingress into a <em>priority express lane</em> (core orders) and a <em>deferrable freight lane</em> (marketing ledgers).</li>
    <li>Monitor DB pool saturation continuously. Above 70%, never drop freight requests—instead, dynamically throttle their release tokens and divert overflow into an in-memory reservoir that drains smoothly across a 3-second window.</li>
    <li>Core orders see zero jitter while the 80k QPS spike is flattened within existing hardware limits.</li>
  </ul>
</div>

#### Turn 4 — Path A + Path C (The Spotlight + Live Co-Creation)

<div class="not-prose my-4 rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/60 dark:bg-sky-950/25 p-4 sm:p-5 text-sm leading-relaxed text-slate-800 dark:text-slate-200 space-y-2.5">
  <div class="inline-flex items-center gap-1.5 rounded-md bg-sky-100 dark:bg-sky-900/60 px-2 py-0.5 text-xs font-semibold text-sky-800 dark:text-sky-200">Prompt · Architect</div>
  <p>Wait—that "dynamic reservoir" just clicked. We already have an underutilized Kafka edge cluster sitting idle during daytime peaks, plus 40% spare RAM on app nodes for a lightweight local RingBuffer micro-batcher. We don't even need new middleware.</p>
  <p>Before we commit, run an <strong>epistemic boundary check</strong>: list what is solid in this design, what still rests on unverified assumptions (e.g., data loss on sudden node crash before flush), and let's design the fallback together.</p>
</div>

*(Here, the architect's sudden recall of idle infrastructure is **Path A**; the ensuing back-and-forth on crash-recovery—co-deriving a local RingBuffer paired with a lightweight WAL spillover into the idle Kafka cluster—crystallizes live as a **Path C** breakthrough.)*

**Outcome**: Four turns later, a lightweight *tiered backpressure + idle-queue reuse* architecture—one neither party held at Turn 1—crystallizes cleanly in Quadrant I, preserving core order consistency without new hardware while turning idle infrastructure into a buffered fallback path.

### Case 2: The Growth PM Reversing Generic AI Slop (Reclaiming Q4)

**Setup**: A growth PM needs an anniversary re-engagement campaign for lapsed customers.

#### The Hands-Off Opening (Leaving Q4 Empty)

<div class="not-prose my-4 space-y-3">
  <div class="rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/60 dark:bg-sky-950/25 p-4 sm:p-5 text-sm leading-relaxed text-slate-800 dark:text-slate-200 space-y-2.5">
    <div class="inline-flex items-center gap-1.5 rounded-md bg-sky-100 dark:bg-sky-900/60 px-2 py-0.5 text-xs font-semibold text-sky-800 dark:text-sky-200">Prompt · PM</div>
    <p>Write a creative anniversary re-engagement campaign for lapsed users to boost retention.</p>
  </div>
  <div class="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 p-4 sm:p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 space-y-2.5">
    <div class="inline-flex items-center gap-1.5 rounded-md bg-rose-100 dark:bg-rose-900/60 px-2 py-0.5 text-xs font-semibold text-rose-800 dark:text-rose-200">AI · Predictable Slop</div>
    <p><em>Theme: "Celebrate With Us!"</em></p>
    <ol class="list-decimal pl-5 space-y-1">
      <li>Send a $30-off coupon.</li>
      <li>Launch a "refer 3 friends for cash" poster.</li>
      <li>Run a 7-day community check-in prize pool.</li>
      <li>Blast promotional SMS 3 days prior.</li>
    </ol>
  </div>
</div>

Polished, fluent, and completely unshippable: the team has zero subsidy budget, high-LTV users ignore discount coupons, and bulk SMS open rates are dead.

#### Turn 1 — Pull Q4 Out via Reverse Interview

<div class="not-prose my-4 rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/60 dark:bg-sky-950/25 p-4 sm:p-5 text-sm leading-relaxed text-slate-800 dark:text-slate-200 space-y-2.5">
  <div class="inline-flex items-center gap-1.5 rounded-md bg-sky-100 dark:bg-sky-900/60 px-2 py-0.5 text-xs font-semibold text-sky-800 dark:text-sky-200">Prompt · PM</div>
  <p>I'm designing an anniversary re-engagement campaign for lapsed users. Before drafting anything, act as a skeptical VP of Growth and ask me the 3 sharpest questions about our audience, budget guardrails, proprietary assets, and past channel failures—with your default assumption for each so I can quickly correct you.</p>
</div>

*(The model immediately probes dormancy length, LTV tier, incentive budget ceiling, owned data/perks, and historical channel performance.)*

#### Turn 2 — Populate Q4

<div class="not-prose my-4 rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/60 dark:bg-sky-950/25 p-4 sm:p-5 text-sm leading-relaxed text-slate-800 dark:text-slate-200 space-y-3">
  <div class="inline-flex items-center gap-1.5 rounded-md bg-sky-100 dark:bg-sky-900/60 px-2 py-0.5 text-xs font-semibold text-sky-800 dark:text-sky-200">Prompt · PM</div>
  <p>Correcting your defaults with our real constraints:</p>
  <ol class="list-decimal pl-5 space-y-1.5">
    <li><strong>Audience:</strong> High-LTV customers dormant for &gt;90 days; price-insensitive and immune to small discounts.</li>
    <li><strong>Hard guardrail:</strong> Zero cash or coupon budget.</li>
    <li><strong>Proprietary assets:</strong> We hold a full year of rich usage telemetry for each customer, plus two zero-marginal-cost perks (early beta access + priority support lane).</li>
    <li><strong>Past failure:</strong> Bulk promotional SMS had a &lt;1.2% open rate and spiked unsubscribes.</li>
  </ol>
  <p>Rebuild the campaign strictly within these constraints and draft the opening touchpoint.</p>
</div>

#### Turn 3 — High-Signal Q1 Delivery

<div class="not-prose my-4 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/25 p-4 sm:p-5 text-sm leading-relaxed text-slate-800 dark:text-slate-200 space-y-3">
  <div class="inline-flex items-center gap-1.5 rounded-md bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 text-xs font-semibold text-emerald-800 dark:text-emerald-200">AI · Grounded Output</div>
  <p>With zero cash budget and rich historical telemetry, drop discounting entirely and pull two psychological levers: <strong>earned legacy (sunk-value recall)</strong> and <strong>status exclusivity</strong>.</p>
  <ol class="list-decimal pl-5 space-y-1.5">
    <li><strong>Hook (No Bulk SMS):</strong> Send an in-app / direct personalized card—no mention of "promotion"—delivering a <em>"Your Year in Review"</em> micro-report (e.g., <em>"You completed 42 deep projects here last year—top 4% of peers"</em>).</li>
    <li><strong>Zero-Cost Reward Loop:</strong> Unlock a <em>"Founding Contributor"</em> badge at the bottom of the report that grants 30 days of priority support + early access to next week's flagship release.</li>
    <li><strong>Opening Copy:</strong> <em>"[Name], your anniversary archive is ready. Your 42 milestones from the past year are still on the board—and we've reserved a Founding Member badge plus early access to next week's release for you. View your profile →"</em></li>
  </ol>
</div>

Same model. Same day. The only variable that changed was refusing to abdicate Quadrant IV.

## 5. Production Guardrails: Making the Model Stick

Turning a mental model into a repeatable engineering habit requires two hard guardrails.

### 1. Defeating "False Quadrant I": Verification-First + Boundary Audits

Human "knowing" is anchored in physical and business reality; LLM "knowing" is probabilistic. As generation cost drops toward zero, **the cost of producing plausible-sounding slop drops at the exact same rate**. The real bottleneck has already shifted from *producing* to *verifying, deciding, and knowing when to stop*.

> The most dangerous failure isn't obvious gibberish—it's when an AI packages a Quadrant III guess in the fluent confidence of Quadrant I.

Defend against False Quadrant I with two habits:
* **Verification-First Alignment**: Before delegating ambitious work, align on the *verification mechanism* inside Quadrant I—unit/property tests, sandbox benchmarks, data checks, or small-cohort probes. Automate mechanical verification so human judgment stays focused on the final verdict and kill-switches.
* **Epistemic Boundary Audits**: Before any high-stakes decision, force the model to tag its own output: *"Explicitly separate which parts of this proposal follow from my stated constraints, which rely on your general assumptions, and which critical premises remain unverified."*

### 2. Compounding Quadrant I: High-Signal Living Context (Avoiding Context Rot)

A great session can expand Quadrant I massively—only for it to reset to zero the moment you open a fresh thread. Conversely, dumping raw, unedited chat transcripts into every new prompt triggers **context rot** and dilutes model attention.

Treat Quadrant I as a concise, versioned asset. At the end of every complex session, compress newly validated decisions, hard guardrails, and anti-patterns into a high-signal `PROJECT_CONTEXT.md` (pruning stale premises as you go). Here is a minimal template you can copy straight into any repo:

```markdown
# Project Context: [Project Name]
- **Goal & Definition of Done**: Who is this for, and what objective criteria define "done"?
- **Current Baseline**: Verified system state and key metrics (sanitized).
- **Hard Guardrails**: Non-negotiable budget, compliance, SLA, and stack constraints.
- **Rejected Approaches**: What we already tried that failed, and why.
- **Verification Method**: Objective checks (tests, sandbox benchmarks, canary metrics).
- **Open Assumptions**: Unverified Q3 premises that still require real-world validation.
```

### 3. Where to Focus by Task Type

Not every task warrants a deep dive into Quadrant III. Allocate your cognitive budget deliberately:

| Task Type | Typical Examples | Primary Pathway | Key Leverage Move |
| :--- | :--- | :--- | :--- |
| **Deterministic Execution** | Boilerplate, refactors, structured summaries | **Q4 → Q1** | Front-load context, guardrails, and clear acceptance criteria |
| **Cross-Domain Synthesis** | Tech discovery, architecture options, strategy | **Q2 → Q1** | Abstract the problem and ask for cross-industry translations |
| **Frontier Exploration** | Novel system design, gnarly outages, 0→1 bets | **Breakthrough Q3 (A/B/C)** | Multi-turn counterfactuals, cheap real-world probes, verification loops |

### 4. The 10-Second Pre-Flight Check

Before hitting Enter on your next five high-stakes prompts, run three quick checks:

1. **Q4 → Q1**: Did I give the model my sanitized guardrails and acceptance criteria—without drowning it in legacy micro-steps? *(If unsure, start with a 3-question reverse interview with default assumptions.)*
2. **Q2 → Q1**: When I'm stuck, am I only handing out small chores, or am I pulling in cross-disciplinary analogies to challenge my framing?
3. **Q3 → Q1**: In genuinely ambiguous territory, am I forcing the model to guess an answer—or using it to surface hidden assumptions and design cheap validation probes?

As generic intelligence becomes as abundant and cheap as electricity, routine execution inside old blueprints will inevitably commoditize. What remains uniquely valuable is your grounding in messy real-world reality (Quadrant IV) and your willingness to ask ambitious questions, verify rigorously, and push into the unknown (Quadrant III).

Look at every AI session through these four windows, and both arrogance and blind delegation dissolve. The model isn't a rival replacing you, nor a black box that thinks for you—it's a mirror and a multiplier. The more honest, grounded reality you bring to it, the further beyond your solo ceiling it can take you.

*Coming next in this series: flipping the lens from users to builders—how to encode the HA-Johari Matrix directly into Agent architectures, pre-flight completeness gates, and verification-first workflows.*

## Copyright & Attribution

* **Original Work**: Copyright © 2026. This article—including the **HA-Johari Matrix** framework, original diagrams, walkthrough transcripts, and templates—is original work by the author. All rights reserved.
* **Citation & Non-Commercial Sharing**: You are welcome to quote or share this piece for non-commercial purposes under **CC BY-NC-ND 4.0**, provided you include clear, prominent attribution to the author, the original title, and a direct link back to the canonical post.
* **No Unauthorized Reposting or Commercial Use**: Reposting in full without prior written permission, stripping attribution/diagrams, paraphrasing the core framework without credit, or using this material in paid courses, newsletters, or commercial publications is strictly prohibited. For licensing or syndication inquiries, please contact the author directly.
