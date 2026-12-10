/* ==========================================================================
   GUIDE — DMAIC field guide, Green Belt scope (Modules #2–#15).
   One record per stage. Tools carry: when (one line), answers, data (Y/X),
   read (how to read the result), examples, watch.
   Every number in an example is computed from its formula — none invented.
   All text written fresh; course material used as a coverage checklist only.
   ========================================================================== */

window.FT_GUIDE = {

stages: [

/* ============================== DEFINE ============================== */
{
  id: "define", letter: "D", name: "Define",
  q: "What exactly is wrong?",
  modules: "MOD-02 – MOD-04",
  purpose: "Agree on one measurable problem, its boundaries, and what it costs, before anyone proposes a fix.",
  gate: "A signed charter: measurable problem, bounded scope, a target with a guardrail, a sponsor.",
  concepts: [
    { t: "Y = f(x)", d: "The outcome (Y) is driven by a few inputs (x's). You never push on Y directly; you find and control the x's." },
    { t: "VOC → CTQ", d: "Turn what the customer says (“faster decisions”) into a measurable requirement (“screening done within 5 business days”)." },
    { t: "COPQ", d: "What poor quality costs. Failures the customer feels (lost renewals) cost far more than failures you catch yourself (rework)." },
    { t: "Defect vs defective", d: "A defect is one error. A defective is a unit with at least one error. One application can carry three defects but is one defective." }
  ],
  tools: [
    { id: "selection", name: "Project selection", when: "Choosing which problem deserves a project.",
      answers: "Is this worth a project, and can we actually move it?",
      read: "Keep a candidate only if it has a number that says how bad it is, history to baseline from, inputs you can change, and someone who will fund the fix.",
      examples: [
        { title: "Keep", body: "“Application-to-intake takes too long.” Measurable in days, timestamps exist in Salesforce, the steps are yours to change. A project." },
        { title: "Drop", body: "“Fewer organizations are applying.” The drivers sit in the market, outside any process you control. Useful as the business case for a process project, not as the project itself." }
      ],
      watch: "Demand outcomes (volume, revenue) make weak Y's. Pick the process metric underneath them." },
    { id: "charter", name: "Project charter", when: "Locking in the problem before any analysis.",
      answers: "What are we fixing, how will we know, and what's off limits?",
      read: "Business case (the cost), problem statement (what, where, when, how much, never why), goal (target plus guardrail), scope (first and last step, in and out), team, timeline.",
      examples: [
        { title: "Problem statement", body: "“From Apr to Oct 2025, application-to-intake averaged 45 days against a 30-day target.” It states the gap with no cause attached." },
        { title: "COPQ in the business case", body: "76 applications needed rework, at 6 staff hours each, at $55 an hour: 76 × 6 × $55 = $25,080 a year." }
      ],
      watch: "Writing “because staff are undertrained” into the problem statement. That's a cause, and causes belong in Analyze." },
    { id: "sipoc", name: "SIPOC(R)", when: "Agreeing on the process boundaries on one page.",
      answers: "Where does the process start and stop, and who touches it?",
      read: "Build in this order: Process (5–10 steps), Outputs (nouns), Requirements (each with a number), Inputs (nouns), then Suppliers and Customers.",
      examples: [
        { title: "Requirement", body: "Output “Signed agreement” → requirement “returned within 7 business days of sending.” “Timely” would fail; it has no number." }
      ],
      watch: "The first and last process steps must match the charter's scope word for word." }
  ]
},

/* ============================== MEASURE ============================== */
{
  id: "measure", letter: "M", name: "Measure",
  q: "How bad is it, really?",
  modules: "MOD-05 – MOD-12",
  purpose: "Map the process as it actually runs and put a trustworthy number on the baseline.",
  gate: "A baseline for Y, from a measurement system you have checked.",
  concepts: [
    { t: "Continuous vs attribute data", d: "Continuous is measured on a scale (days, hours). Attribute is counted or sorted (complete yes/no, portal vs email). This one choice decides every tool you can use later." },
    { t: "Centre and spread", d: "Mean or median for the centre; standard deviation for the spread. For skewed data like turnaround, the median is the honest centre." },
    { t: "Stable vs capable", d: "Stable means predictable over time. Capable means it meets the requirement. A process can be one without the other." },
    { t: "Value-added time", d: "Work the customer would pay for, that changes the product, done right the first time. Waiting, checking and rework don't qualify." }
  ],
  tools: [
    { id: "maps", name: "Process map & swim lane", when: "Seeing the steps and every handoff.",
      answers: "Who does what, and where does work cross between people?",
      read: "One lane per role. Every arrow that crosses a lane is a handoff, and handoffs are where queues hide. Count them.",
      examples: [
        { title: "Handoffs", body: "Screening (Network Engagement) → fee determination (Finance) → agreement (Network Engagement). Two lane crossings, two queues to measure." }
      ],
      watch: "Mapping how the process should run instead of how it does. Walk it." },
    { id: "vsm", name: "Value stream map", when: "Showing where the time goes, end to end.",
      answers: "How much of the lead time is actual work?",
      read: "Process cycle efficiency = value-added time ÷ total lead time. Under 5% is normal for an unimproved office process.",
      examples: [
        { title: "Efficiency", body: "4.5 hours of real work inside a 30-working-day lead time (240 hours): 4.5 ÷ 240 = 1.9% value-added." },
        { title: "TAKT", body: "160 working days and 400 applications a year: TAKT = 160 ÷ 400 = 0.4 days, one application every 3.2 working hours." }
      ],
      watch: "Steps that are each fast can still miss TAKT if work waits in batches between them." },
    { id: "cematrix", name: "Input map & C&E matrix", when: "Narrowing 20–40 suspected inputs to a shortlist.",
      answers: "Which inputs does the team believe matter most?",
      read: "Weight each output 1–10 by customer importance. Score each input 0, 1, 3 or 9 against each output. Sum of score × weight ranks the inputs.",
      examples: [
        { title: "Scoring", body: "An input scores 9 against an output weighted 10 and 3 against one weighted 6: 9×10 + 3×6 = 108." }
      ],
      watch: "The ranking is team opinion, not evidence. It decides what to measure, not what's true." },
    { id: "fmea", name: "FMEA", when: "Ranking how each input could fail.",
      answers: "Which failure risks deserve attention first?",
      read: "Severity × Occurrence × Detection, each 1–10, gives the RPN. Fixing a cause lowers Occurrence; adding a check lowers Detection.",
      examples: [
        { title: "RPN", body: "Wrong contact record: Severity 8, Occurrence 5, Detection 6 → RPN = 8 × 5 × 6 = 240." }
      ],
      watch: "A Severity 9 or 10 deserves attention whatever its RPN." },
    { id: "graphs", name: "Pareto, histogram, box plot, time series", stat: true, when: "Looking at the data before testing anything.",
      answers: "Where's the problem concentrated, what shape is the data, and is it changing over time?",
      data: { y: "Any", x: "—" },
      read: "Pareto: the few causes behind most defects. Histogram: shape and double peaks. Box plot: groups side by side. Time series: trends and shifts.",
      examples: [
        { title: "Pareto", body: "Sort incomplete applications by missing item. If two items account for most of them, that's where to aim." },
        { title: "Double peak", body: "A histogram of screening times with two humps usually means two processes mixed together, like portal vs email. Split the data before testing anything." }
      ],
      watch: "Skipping the picture and going straight to a p-value." },
    { id: "normality", name: "Normality test", stat: true, when: "Before any test that assumes a bell curve.",
      answers: "Can I use a t-test or ANOVA on this data?",
      data: { y: "Continuous", x: "—" },
      read: "The null hypothesis is that the data IS normal. p above 0.05: treat it as normal. p below 0.05: it isn't. Look for mixed processes first, then use the non-normal test.",
      examples: [
        { title: "Reading it", body: "p above 0.05 for both channels means a t-test is allowed. It does not mean the channels are the same." }
      ],
      watch: "Normality is a permission check, never a finding." },
    { id: "msa", name: "MSA / Gage R&R", stat: true, when: "Before trusting the baseline numbers.",
      answers: "Is the variation in the process, or in how we measure it?",
      data: { y: "Continuous or attribute", x: "Appraisers" },
      read: "Measurement variation under 10% of the total: good. 10–30%: usable with caution. Over 30%: fix the measuring first. Repeatability is the method; reproducibility is the people.",
      examples: [
        { title: "Attribute agreement", body: "Two screeners judge the same 20 applications complete or incomplete. They match the standard on 17: 17 ÷ 20 = 85% agreement." },
        { title: "Data audit", body: "Salesforce dates are your measurement system. Check a sample of records against the emails to see if the dates are right." }
      ],
      watch: "Skipping this means you may spend the project chasing variation that's only in the data entry." },
    { id: "capability", name: "Capability (Cp, Cpk, DPMO)", stat: true, when: "Asking whether a stable process meets the requirement.",
      answers: "How often will we miss the spec?",
      data: { y: "Continuous (or defect counts for DPMO)", x: "—" },
      read: "Cpk = distance from the mean to the nearest spec limit ÷ (3 × SD). 1.33 is the usual minimum. A high Cp with a low Cpk means the process is off-centre.",
      examples: [
        { title: "Not capable", body: "Limit: screening within 10 days. Mean 6, SD 1.2 → Cpk = (10 − 6) ÷ (3 × 1.2) = 1.11. Below 1.33." },
        { title: "Capable", body: "Same limit, mean 6, SD 0.8 → Cpk = 4 ÷ 2.4 = 1.67. Cutting variation fixed it, not shifting the average." },
        { title: "DPMO", body: "200 applications, 12 checks each, 66 errors: 66 ÷ 2,400 × 1,000,000 = 27,500 defects per million opportunities." }
      ],
      watch: "Only calculate capability on a stable process." }
  ]
},

/* ============================== ANALYZE ============================== */
{
  id: "analyze", letter: "A", name: "Analyze",
  q: "Why does it happen?",
  modules: "MOD-09, MOD-13 – MOD-14",
  purpose: "Prove which inputs actually drive Y. Suspicion becomes evidence.",
  gate: "At least one input significant at p < 0.05, and inputs explaining R² ≥ 50% of Y's variation.",
  picker: "test",
  concepts: [
    { t: "H0 and Ha", d: "H0: no difference, no effect. Ha: there is one. You either reject H0 or fail to reject it; you never prove it." },
    { t: "p-value", d: "How surprising the data would be if H0 were true. Below 0.05: the effect is real, not chance. It says nothing about how big or how strong the effect is." },
    { t: "R²", d: "The share of the variation in Y the inputs explain. This, not the p-value, measures strength." },
    { t: "Alpha, beta, power", d: "Alpha: false alarm risk (5%). Beta: risk of missing a real effect. Power = 1 − beta. More data buys more power." }
  ],
  tools: [
    { id: "t1", name: "1-sample t-test", stat: true, when: "One group's average against a target.",
      answers: "Is our average different from the standard?",
      data: { y: "Continuous", x: "One group vs a target" },
      read: "p below 0.05: the average differs from the target. Read the confidence interval for how much.",
      examples: [
        { title: "Screening target", body: "12 recent screenings: mean 6.1 days, SD 1.4. Target 5. t = 1.1 ÷ (1.4 ÷ √12) = 2.72, p = 0.020. Screening is slower than target." }
      ],
      watch: "Not normal? Use the 1-sample Wilcoxon or sign test (Black Belt, MOD-23)." },
    { id: "t2", name: "2-sample t-test", stat: true, when: "Two separate groups' averages.",
      answers: "Do these two groups differ on average?",
      data: { y: "Continuous", x: "2 separate groups" },
      read: "p below 0.05: the group averages differ. The groups must be different cases; if the same cases appear in both, use the paired test.",
      examples: [
        { title: "Webinar", body: "Non-attendees (45): mean 9.6 days, SD 2.8. Attendees (40): mean 8.2, SD 2.5. t = 2.44, p = 0.017. Attendees get through screening faster." }
      ],
      watch: "Not normal? Mann-Whitney (MOD-23)." },
    { id: "paired", name: "Paired t-test", stat: true, when: "The same cases, measured before and after.",
      answers: "Did the change shift each case?",
      data: { y: "Continuous", x: "Same cases, twice" },
      read: "It tests whether the average before-minus-after difference is zero. Pairing removes case-to-case noise, so it detects smaller changes.",
      examples: [
        { title: "New checklist", body: "15 reviewers timed before and after a checklist. Mean change −1.3 days, SD of changes 1.8. t = −2.80, p = 0.014. The checklist helped." }
      ],
      watch: "Running a 2-sample test on paired data throws away that power." },
    { id: "anova", name: "One-way ANOVA", stat: true, when: "Three or more groups' averages.",
      answers: "Does at least one group differ?",
      data: { y: "Continuous", x: "3+ groups" },
      read: "p below 0.05: at least one group differs. A follow-up comparison (Tukey) tells you which.",
      examples: [
        { title: "Four coordinators", body: "6 reviews each; means 12.5, 13.2, 16.5 and 13.0 days. F = 18.4, p < 0.001. Tukey: coordinator C differs from all three; the others don't differ from each other." }
      ],
      watch: "Six separate t-tests instead would push the false-alarm risk well past 5%. Not normal? Kruskal-Wallis (MOD-23)." },
    { id: "chi", name: "Chi-squared & 2-proportion", stat: true, when: "Y is yes/no or a category.",
      answers: "Does the rate differ between groups?",
      data: { y: "Attribute (yes/no, category)", x: "Groups" },
      read: "Data goes in as counts in a table. p below 0.05: the rate depends on the group. For 2 groups and a yes/no outcome, a 2-proportion test answers the same question.",
      examples: [
        { title: "Portal vs email", body: "Incomplete: portal 18 of 120 (15%), email 27 of 80 (33.8%). χ² = 9.68, p = 0.002. Email submissions come in incomplete more often." }
      ],
      watch: "If the outcome is yes/no, no t-test or regression applies, however natural the question sounds." },
    { id: "corr", name: "Correlation & simple regression", stat: true, when: "Both X and Y are measured numbers.",
      answers: "Does Y move with X, how strongly, and by how much?",
      data: { y: "Continuous", x: "Continuous" },
      read: "p: is the relationship real? R²: how much of Y it explains. Slope: how much Y changes per unit of X. Check that the residuals look random.",
      examples: [
        { title: "Passes the gate", body: "Standards in scope 20, 30, 40, 50, 60 → review days 14, 18, 17, 24, 27. Slope 0.32 days per standard, p = 0.014. Guessing every review at the average misses by 114 (squared); the line misses by 11.6. R² = (114 − 11.6) ÷ 114 = 90%." },
        { title: "Real but weak", body: "Misses of 184 vs 126.4 give R² = 57.6 ÷ 184 = 31%. The relationship can be real (low p) and still fail the 50% gate." }
      ],
      watch: "Correlation isn't cause. And r = 0.56 sounds strong, but it's only R² = 31%." },
    { id: "multi", name: "Multiple regression", stat: true, when: "One input isn't enough to explain Y.",
      answers: "Which combination of inputs explains Y?",
      data: { y: "Continuous", x: "Several inputs" },
      read: "Use R² adjusted. Drop non-significant inputs one at a time, largest p first. That's usually the path from a 31% model to the 50% gate.",
      examples: [
        { title: "Adding inputs", body: "Standards alone explain 31%. Add site-visit rescheduling and reviewer workload, then keep only the inputs that stay significant." }
      ],
      watch: "Plain R² rises with every input you add, useful or not." },
    { id: "power", name: "Power & sample size", stat: true, when: "Before collecting data: how much do you need?",
      answers: "How many cases do I need to see the effect I care about?",
      data: { y: "Any", x: "Any" },
      read: "Small effect against big noise means many cases. Set alpha (0.05), power (usually 0.8–0.9), and the smallest difference that matters.",
      examples: [
        { title: "Detecting 1 day", body: "SD 3 days, detect a 1-day shift, alpha 0.05, power 0.90: ((1.96 + 1.28) × 3 ÷ 1)² ≈ 95 cases (normal approximation; software gives slightly more)." }
      ],
      watch: "Not significant with too few cases doesn't mean no effect; you may just have missed it." }
  ]
},

/* ============================== IMPROVE ============================== */
{
  id: "improve", letter: "I", name: "Improve",
  q: "What fixes it?",
  modules: "MOD-14 → project",
  purpose: "Change the inputs Analyze proved, and prove the change worked.",
  gate: "A statistically significant shift in Y (p < 0.05), from solutions built on the Analyze results.",
  concepts: [
    { t: "Solutions trace to evidence", d: "Every change must act on an input the statistics proved. Ideas from brainstorming or the FMEA alone don't count." },
    { t: "Statistical vs practical", d: "A huge sample makes tiny changes significant. Ask whether the size of the change is worth the cost too." },
    { t: "Pilot first", d: "Try the change on a slice (one team, one month) with the success test decided upfront." }
  ],
  tools: [
    { id: "select", name: "Impact vs effort", when: "More fixes than you can do.",
      answers: "Which solutions go first?",
      read: "High impact, low effort first. High/high: schedule it. Low impact, high effort: drop it.",
      examples: [
        { title: "Quick win", body: "Required-field checks on the portal form: cheap, and it acts directly on the incomplete rate Analyze flagged." }
      ],
      watch: "Picking the fun fix over the one the data points to." },
    { id: "pilot", name: "Pilot + before/after test", stat: true, when: "Proving the change worked.",
      answers: "Is the improvement real?",
      data: { y: "Same as the baseline Y", x: "Before vs after" },
      read: "Same cases measured twice: paired t-test. Different cases before and after: 2-sample t-test. Yes/no outcome: chi-squared. You need p < 0.05.",
      examples: [
        { title: "Checklist pilot", body: "Same 15 reviewers before and after: paired t, p = 0.014. That clears the gate." }
      ],
      watch: "“It looks better” isn't proof. Then update the FMEA to show the lower risk." },
    { id: "doe", name: "Design of experiments", when: "Coming in Black Belt (MOD-18 – MOD-22).",
      answers: "Which settings of several inputs, together, give the best Y?",
      read: "Added after you've covered it.",
      examples: [],
      watch: "Certification requires showing DOE competency somewhere in the project." }
  ]
},

/* ============================== CONTROL ============================== */
{
  id: "control", letter: "C", name: "Control",
  q: "Will it stay fixed?",
  modules: "MOD-15",
  purpose: "Hand the improved process to its owner, with the means to notice and react when it drifts.",
  gate: "A control plan the process owner signs, with a chart and a reaction plan for every critical input.",
  picker: "chart",
  concepts: [
    { t: "Common vs special cause", d: "Common cause: the everyday noise in every point, which only a process change reduces. Special cause: a specific event, worth investigating on its own." },
    { t: "Control limits vs spec limits", d: "Control limits come from the process data (±3 SD). Spec limits come from the customer. Never mix them on one chart." },
    { t: "Stable ≠ capable", d: "A chart can be in control and still miss spec 8% of the time. It's predictable, and predictably not good enough." },
    { t: "Tampering", d: "Adjusting the process after every normal fluctuation. It adds variation." }
  ],
  tools: [
    { id: "charts", name: "Control charts", stat: true, when: "Watching the improved Y and its key inputs over time.",
      answers: "Has something changed?",
      data: { y: "Continuous or attribute", x: "Time" },
      read: "A point outside the limits, or a run or trend, signals a special cause: investigate. Points inside, scattered randomly: leave the process alone.",
      examples: [
        { title: "I-MR", body: "One review time per day. Mean 14 days, average moving range 2.5 → limits 14 ± 2.66 × 2.5 = 7.35 to 20.65 days." },
        { title: "X-bar & R", body: "5 reviews sampled weekly. Grand mean 14, average range 4 → X-bar limits 14 ± 0.577 × 4 = 11.69 to 16.31; range chart upper limit 2.114 × 4 = 8.46." },
        { title: "p chart", body: "15% incomplete on average, 120 applications a week → limits 0.15 ± 3√(0.15 × 0.85 ÷ 120) = 5.2% to 24.8%." }
      ],
      watch: "Recalculating the limits every time a point lands outside them." },
    { id: "plan", name: "Control plan & reaction plan", when: "Handing over at project close.",
      answers: "Who watches what, and what happens when it drifts?",
      read: "One row per critical input and the Y: what's measured, how, how often, the limits, who owns it, and which reaction plan kicks in. The reaction plan gives steps in order, an owner, a deadline, and resources approved upfront.",
      examples: [
        { title: "One row", body: "Incomplete rate: p chart, weekly, limits 5.2–24.8%, owner the intake lead. Above the limit: pull that week's incomplete applications within 2 days and check which required field failed." }
      ],
      watch: "A row with no owner won't get done. Six months later the metric is back to baseline." }
  ]
}

],

/* ---------------- pickers ---------------- */
testPicker: {
  y: [
    { id: "cont", label: "Continuous", hint: "days, hours, $" },
    { id: "attr", label: "Attribute", hint: "yes/no, category, count" }
  ],
  xGroups: [
    { id: "goal", label: "No X",      hint: "Y against a goal" },
    { id: "attr", label: "Attribute", hint: "X is a category" },
    { id: "cont", label: "Continuous", hint: "X is a number" },
    { id: "many", label: "Several Xs", hint: "any mix" }
  ],
  x: [
    { id: "target", g: "goal", label: "One group vs a target" },
    { id: "two",    g: "attr", label: "Two separate groups" },
    { id: "pair",   g: "attr", label: "Same cases, before & after" },
    { id: "three",  g: "attr", label: "Three or more groups" },
    { id: "num",    g: "cont", label: "A measured number", hint: "staff, hours, $" },
    { id: "many",   g: "many", label: "Several inputs" }
  ],
  result: {
    "cont|target": { tool: "t1",     alt: "1-sample Wilcoxon / sign" },
    "cont|two":    { tool: "t2",     alt: "Mann-Whitney" },
    "cont|pair":   { tool: "paired", alt: "Wilcoxon signed-rank" },
    "cont|three":  { tool: "anova",  alt: "Kruskal-Wallis" },
    "cont|num":    { tool: "corr" },
    "cont|many":   { tool: "multi" },
    "attr|target": { tool: "chi",    note: "1-proportion test against the target rate." },
    "attr|two":    { tool: "chi",    note: "2-proportion test or chi-squared." },
    "attr|pair":   { tool: "chi",    note: "Same cases twice with yes/no is a special case (McNemar test). Not in the Green Belt course." },
    "attr|three":  { tool: "chi" },
    "attr|num":    { tool: null,     note: "Binary logistic regression. Black Belt, MOD-24." },
    "attr|many":   { tool: null,     note: "Binary logistic regression. Black Belt, MOD-24." }
  }
},

chartPicker: {
  data: [
    { id: "cont", label: "Continuous" },
    { id: "defective", label: "Defective units", hint: "pass / fail per case" },
    { id: "defects", label: "Defect counts", hint: "errors per case" }
  ],
  size: {
    cont: [ { id: "1", label: "1 reading per period", chart: "I-MR" },
            { id: "2-9", label: "Subgroup of 2–9", chart: "X-bar & R" },
            { id: "10", label: "Subgroup of 10+", chart: "X-bar & S" } ],
    defective: [ { id: "vary", label: "Sample size varies", chart: "p chart" },
                 { id: "fixed", label: "Sample size fixed", chart: "np chart" } ],
    defects: [ { id: "vary", label: "Amount inspected varies", chart: "u chart" },
               { id: "fixed", label: "Amount inspected fixed", chart: "c chart" } ]
  }
}

};
