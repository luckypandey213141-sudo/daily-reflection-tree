# Tree Diagram — Daily Reflection Tree

Visual branching structure of all 42 nodes across three axes.

```mermaid
flowchart TD
    START([◈ START\nWelcome]) --> A1_OPEN

    subgraph AXIS1 ["⬡ AXIS 1 — LOCUS: Victim vs Victor"]
        A1_OPEN[/A1_OPEN\nHow did today feel?\nProductive · Tough · Mixed · Draining/]
        A1_OPEN --> A1_ROUTE_OPEN{Decision}
        A1_ROUTE_OPEN -->|"Productive / Mixed"| A1_Q_AGENCY_HIGH
        A1_ROUTE_OPEN -->|"Tough / Draining"| A1_Q_AGENCY_LOW

        A1_Q_AGENCY_HIGH[/A1_Q_AGENCY_HIGH\nWhen things went well, why?/]
        A1_Q_AGENCY_LOW[/A1_Q_AGENCY_LOW\nWhen things got hard, first instinct?/]

        A1_Q_AGENCY_HIGH --> A1_ROUTE_HIGH{Decision}
        A1_ROUTE_HIGH -->|"Prepared / Adapted"| A1_Q_CHOICE_INT
        A1_ROUTE_HIGH -->|"Team / Lucky"| A1_Q_CHOICE_EXT

        A1_Q_AGENCY_LOW --> A1_ROUTE_LOW{Decision}
        A1_ROUTE_LOW -->|"Found control"| A1_Q_CHOICE_INT
        A1_ROUTE_LOW -->|"Waited / Stuck"| A1_Q_CHOICE_EXT

        A1_Q_CHOICE_INT[/A1_Q_CHOICE_INT\nHow did you make that key decision?\nSignal: axis1:internal/]
        A1_Q_CHOICE_EXT[/A1_Q_CHOICE_EXT\nWas there any choice available?\nSignal: axis1:external/]

        A1_Q_CHOICE_INT --> A1_ROUTE_FINAL{Decision: dominant signal}
        A1_Q_CHOICE_EXT --> A1_ROUTE_FINAL
        A1_ROUTE_FINAL -->|"internal dominant"| A1_R_INTERNAL
        A1_ROUTE_FINAL -->|"external dominant"| A1_R_EXTERNAL

        A1_R_INTERNAL(["◉ A1_R_INTERNAL\nYou see your hand in how today went…"])
        A1_R_EXTERNAL(["◉ A1_R_EXTERNAL\nTough days pull attention outward…"])
    end

    A1_R_INTERNAL --> BRIDGE_1_2_A[BRIDGE 1→2\nHandled → What you gave]
    A1_R_EXTERNAL --> BRIDGE_1_2_B[BRIDGE 1→2\nFoundation → What sat on top]
    BRIDGE_1_2_A --> A2_OPEN
    BRIDGE_1_2_B --> A2_OPEN

    subgraph AXIS2 ["⬡ AXIS 2 — ORIENTATION: Contribution vs Entitlement"]
        A2_OPEN[/A2_OPEN\nThink of one interaction today./]
        A2_OPEN --> A2_ROUTE_OPEN{Decision}
        A2_ROUTE_OPEN -->|"Helped / Taught"| A2_Q_GIVE_HIGH
        A2_ROUTE_OPEN -->|"Unrecognized / Frustration"| A2_Q_GIVE_LOW

        A2_Q_GIVE_HIGH[/A2_Q_GIVE_HIGH\nWhy did you give that help?\nSignal: axis2:contribution_candidate/]
        A2_Q_GIVE_LOW[/A2_Q_GIVE_LOW\nWhat were you focused on?\nSignal: axis2:entitlement_candidate/]

        A2_Q_GIVE_HIGH --> A2_ROUTE_DEPTH{Decision: dominant signal}
        A2_Q_GIVE_LOW --> A2_ROUTE_DEPTH
        A2_ROUTE_DEPTH -->|"contribution_candidate"| A2_Q_EFFORT
        A2_ROUTE_DEPTH -->|"entitlement_candidate"| A2_Q_EXPECTATIONS

        A2_Q_EFFORT[/A2_Q_EFFORT\nDid you go beyond requirements?\nSignal: axis2:contribution/]
        A2_Q_EXPECTATIONS[/A2_Q_EXPECTATIONS\nWhat were you expecting from others?\nSignal: axis2:entitlement/]

        A2_Q_EFFORT --> A2_ROUTE_FINAL{Decision: dominant signal}
        A2_Q_EXPECTATIONS --> A2_ROUTE_FINAL
        A2_ROUTE_FINAL -->|"contribution"| A2_R_CONTRIBUTION
        A2_ROUTE_FINAL -->|"entitlement"| A2_R_ENTITLEMENT

        A2_R_CONTRIBUTION(["◉ A2_R_CONTRIBUTION\nToday you were thinking about what you gave…"])
        A2_R_ENTITLEMENT(["◉ A2_R_ENTITLEMENT\nYou were tracking what you deserved…"])
    end

    A2_R_CONTRIBUTION --> BRIDGE_2_3_A[BRIDGE 2→3\nHandled + Gave → Whose world?]
    A2_R_ENTITLEMENT --> BRIDGE_2_3_B[BRIDGE 2→3\nExpectations → Who else?]
    BRIDGE_2_3_A --> A3_OPEN
    BRIDGE_2_3_B --> A3_OPEN

    subgraph AXIS3 ["⬡ AXIS 3 — RADIUS: Self-Centrism vs Altrocentrism"]
        A3_OPEN[/A3_OPEN\nWhose experience comes to mind first?/]
        A3_OPEN --> A3_ROUTE_OPEN{Decision}
        A3_ROUTE_OPEN -->|"Self only"| A3_Q_NARROW
        A3_ROUTE_OPEN -->|"Team / Colleague"| A3_Q_MID
        A3_ROUTE_OPEN -->|"End user / Mission"| A3_Q_WIDE

        A3_Q_NARROW[/A3_Q_NARROW\nDid anyone else cross your mind?\nSignal: axis3:self_centric/]
        A3_Q_MID[/A3_Q_MID\nDid you act on your awareness?\nSignal: axis3:other_aware/]
        A3_Q_WIDE[/A3_Q_WIDE\nHow often does mission shape choices?\nSignal: axis3:altrocentric/]

        A3_Q_NARROW --> A3_ROUTE_DEPTH{Decision: last signal}
        A3_Q_MID --> A3_ROUTE_DEPTH
        A3_Q_WIDE --> A3_ROUTE_DEPTH
        A3_ROUTE_DEPTH -->|"self_centric"| A3_Q_EXPAND
        A3_ROUTE_DEPTH -->|"other_aware"| A3_Q_DEEPEN
        A3_ROUTE_DEPTH -->|"altrocentric"| A3_Q_ANCHOR

        A3_Q_EXPAND[/A3_Q_EXPAND\nCould you have affected someone?\nSignal: axis3:self_centric/]
        A3_Q_DEEPEN[/A3_Q_DEEPEN\nWhat made you act or not act?\nSignal: axis3:other_aware/]
        A3_Q_ANCHOR[/A3_Q_ANCHOR\nWhat keeps you connected to mission?\nSignal: axis3:altrocentric/]

        A3_Q_EXPAND --> A3_ROUTE_FINAL{Decision: dominant signal}
        A3_Q_DEEPEN --> A3_ROUTE_FINAL
        A3_Q_ANCHOR --> A3_ROUTE_FINAL
        A3_ROUTE_FINAL -->|"self_centric"| A3_R_NARROW
        A3_ROUTE_FINAL -->|"other_aware"| A3_R_MID
        A3_ROUTE_FINAL -->|"altrocentric"| A3_R_WIDE

        A3_R_NARROW(["◉ A3_R_NARROW\nToday your frame was mostly personal…"])
        A3_R_MID(["◉ A3_R_MID\nYou were genuinely aware of people…"])
        A3_R_WIDE(["◉ A3_R_WIDE\nYou're orienting toward something beyond yourself…"])
    end

    A3_R_NARROW --> SUMMARY
    A3_R_MID --> SUMMARY
    A3_R_WIDE --> SUMMARY

    SUMMARY["★ SUMMARY\nAxis-interpolated reflection\n+ personalized closing nudge\n(12 possible nudges)"]
    SUMMARY --> END([◈ END\nSee you tomorrow.])
```

---

## Node Count Summary

| Type       | Count |
|------------|-------|
| start      | 1     |
| question   | 12    |
| decision   | 8     |
| reflection | 6     |
| bridge     | 4     |
| summary    | 1     |
| end        | 1     |
| **Total**  | **33**|

> Decision nodes are invisible to the employee — they auto-route based on accumulated signals or the most recent answer.

## Signal Flow

```
Axis 1 signals: axis1:internal_candidate, axis1:internal, axis1:external_candidate, axis1:external
Axis 2 signals: axis2:contribution_candidate, axis2:contribution, axis2:entitlement_candidate, axis2:entitlement
Axis 3 signals: axis3:self_centric, axis3:other_aware, axis3:altrocentric
```

Final reflection = dominant signal per axis → 3 axis summaries + 1 of 12 personalized nudges.
