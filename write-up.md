# Write-Up: Design Rationale for The Daily Reflection Tree

**Candidate:** DT Fellowship Assignment  
**Word count:** ~900

---

## Why These Questions

The hardest constraint in this assignment is the one that makes it most valuable: **no free text**. Every question must offer 3–5 fixed options that genuinely capture the spectrum without telegraphing a "right" answer. That forced discipline is where most of the design time went.

### Axis 1 — Locus (Rotter, 1954 / Dweck, 2006)

The central challenge in designing for locus of control is that **nobody self-identifies as having an external locus**. People with an external locus genuinely believe circumstances dictated events — they're not hiding it. A naive question like "Do you take ownership of your outcomes?" would always produce "Yes." So the questions are designed to surface behavior, not self-assessment.

The opening question ("how did today feel?") is intentionally indirect. "Productive" and "Mixed" correlate with active engagement; "Tough" and "Draining" with passive receipt of events. This is not deterministic — someone can have a tough day with full agency. That's why the routing is a *candidate signal*, not a verdict. The follow-up ("what was your first instinct?") then tests whether the person's response to difficulty was active (find control, adapt) or passive (wait, feel stuck).

The third axis-1 question is the key one: "Was there a moment where you actually did have a choice?" This is taken directly from the core insight in Rotter's original construct — that internal locus isn't about believing you control everything, but about **noticing the choices you do have**. Option B ("I can see it now, but not then") is important: it's the honest middle ground, and it's where growth lives.

### Axis 2 — Orientation (Campbell et al., 2004 / Organ, 1988)

Entitlement is invisible to its owner. If you tell someone "you feel entitled," they'll reject it. The design strategy is to surface orientation through *what they track* rather than *what they feel*. The questions ask about moments — not attitudes. "Which of these describes an interaction?" is less confrontational than "Are you focused on getting or giving?"

The follow-up on the contribution path ("What was the honest reason you gave help?") includes "I thought it would be noticed or remembered" as a legitimate option. This is important for non-moralizing design: it acknowledges that contribution-with-expectation is real and common, without dismissing it as bad. The signal still registers as contribution-candidate, but with a nuance the summary can reference.

The entitlement path question ("What were you expecting from people?") includes "Better decisions from leadership" and "Space to do my work" alongside "acknowledgment for what I did" — because sometimes the expectation is legitimate. The tree is not trying to catch people; it's trying to help them *notice* what they were tracking.

### Axis 3 — Radius (Maslow, 1969 / Batson, 2011)

Maslow's 1969 work on self-transcendence is less cited than his famous hierarchy, but it's arguably his most important insight: the healthiest humans orient toward something beyond their own needs. Batson's distinction between *sympathy* and *perspective-taking* (empathy-as-understanding, not just feeling-for) is directly encoded in the branching here.

The three routes from A3_OPEN (self / team / mission) produce genuinely different follow-up questions. Someone who said "self only" gets asked if anyone even crossed their mind — a gentle prompt to expand the aperture. Someone who said "mission" gets asked *how often that frame actually operates*, because claiming mission-orientation is easy; the deeper question is whether it's a live frame or an aspiration.

---

## How I Designed the Branching

### Two-Stage Signal Accumulation

Each axis uses a two-stage approach: a *candidate signal* from the first question, then a *confirmed signal* from the follow-up. The final decision node uses cumulative tallies, not just the most recent answer. This prevents a single answer from determining the outcome — which would make the tool feel mechanical and gameable.

For example: someone who said "I prepared well" (internal) but then "I was mostly reacting" on the follow-up would produce `axis1:internal_candidate = 1, axis1:internal = 1, axis1:external = 0` — still routing to internal, but the summary text could be calibrated to acknowledge the nuance. (Full nuance-tracking is available via the `state.answers` map.)

### Non-Symmetrical Branching for Axis 3

Axis 1 and 2 are binary (internal/external, contribution/entitlement). Axis 3 is deliberately trinary (self / team+colleague / mission), reflecting Maslow's gradated model of concern. This means Axis 3 has 3 entry points and 3 reflection nodes — producing more differentiated output. Someone who answered "Immediate team" gets a different follow-up than someone who said "Specific colleague," even though they're routed to the same branch.

### The Bridge Nodes

Bridges are not just transitions — they're *reframing prompts*. The bridge from Axis 1 to Axis 2 is different depending on which reflection was shown: "You've looked at how you handled today" (for internal) vs "Agency is the foundation" (for external). This creates continuity across axes — each section feels like it builds on the previous one, not restarts it.

---

## Trade-offs

1. **Depth vs. length.** A richer tree would have 3+ questions per axis and a "revisit" mechanism if the person's answers are inconsistent. I prioritized completeness (all 3 axes, non-trivial branching) over depth, given the 48-hour scope.

2. **Non-binary option design.** Some options deliberately don't map cleanly to a signal (e.g., "I asked someone I trusted" in A1_Q_CHOICE_INT). These are intentionally neutral — they avoid forcing a false choice between internal and external. The tree routes based on cumulative dominant signal, so neutral answers push toward whichever prior tally is higher.

3. **No "wrong answer" feeling.** Every reflection node is written to avoid the word "should" and to use observation rather than instruction. "That's a pattern worth being curious about" rather than "You need to work on this." The tree's job is to hold up a mirror, not hand out a report card.

---

## What I'd Improve with More Time

- **Day-over-day tracking:** Store answers across sessions. Over 30 days, the tree can identify patterns (e.g., "You've been in external-locus mode for 5 straight days — what's happening?"). The data structure is already designed to support this via node IDs and signal tallies.
- **More question diversity:** Currently each axis uses the same question structure. With more time, I'd add situational variation — questions that reference yesterday's reflection, or that branch differently on Mondays vs. Fridays.
- **Richer interpolation:** The summary currently references axis labels. With more time, the summary would directly quote the employee's own answers ("You said you felt 'Draining' — and you also said you 'waited for someone to step in.' There's a pattern there worth naming.").
- **Emotional tone calibration:** Someone who answered "Felt stuck" deserves a warmer reflection than someone who answered "Got lucky." The current system routes on signals; a richer system would weight option severity and adjust the reflection's warmth accordingly.

---

## Sources

- Rotter, J.B. (1966). *Generalized expectancies for internal versus external control of reinforcement.* Psychological Monographs.  
- Dweck, C.S. (2006). *Mindset: The New Psychology of Success.* Random House.  
- Campbell, W.K., Bonacci, A.M., Shelton, J., et al. (2004). Psychological entitlement. *Personality and Social Psychology Bulletin.*  
- Organ, D.W. (1988). *Organizational Citizenship Behavior: The Good Soldier Syndrome.* Lexington Books.  
- Maslow, A.H. (1969). Theory Z. *Journal of Transpersonal Psychology.*  
- Batson, C.D. (2011). *Altruism in Humans.* Oxford University Press.
