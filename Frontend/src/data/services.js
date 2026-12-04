/**
 * Service content is kept separate from presentation so the services overview
 * can be fed by Decap CMS without rewriting the UI.
 *
 * `icon` values are lucide icon names resolved by the services overview.
 */
export const services = [
  {
    slug: "flow-management-system",
    category: "Operations & Support",
    order: "01",
    title: "Flow Management System (FMS)",
    shortTitle: "Flow Management System",
    icon: "Workflow",
    image: "/services/06-flow-management-system.webp",
    imageAlt:
      "Workflow dashboard showing tasks moving through approval stages",
    summary:
      "Connect people, approvals, and day-to-day work in one visual flow so every request moves forward without manual follow-ups.",
    tagline: "Make every process visible, accountable, and faster.",
    metaTitle: "Flow Management System (FMS) for Visible, Faster Workflows",
    metaDescription:
      "Map approvals, tasks, SLAs and handoffs into one visible workflow. AI Knots IT builds Flow Management Systems with dashboards, integrations and audit trails.",
    intro: [
      "Operational delays rarely come from people working too slowly. They come from handoffs that live in email, spreadsheets, and chat threads, where nobody can see the whole picture. A request is sent, then waits, and the waiting is invisible until someone complains.",
      "Our Flow Management System replaces that guesswork with a single place to raise, route, approve, and track work. We start by sitting with the people who do the process, documenting the stages, roles, exceptions, and the points where work currently stalls. The system is then configured to match how your business actually operates — your approval limits, your deadlines, your escalation rules — rather than a generic template of what a process should look like.",
      "Day to day, that means a team member can submit a request and follow its progress without chasing anyone, while a manager can open a dashboard and see exactly what is waiting, where it is waiting, and how long it has been there. Because routing, reminders, and record-keeping happen inside the flow, the process stops depending on memory and goodwill.",
    ],
    features: [
      {
        icon: "Workflow",
        title: "Visual workflow builder",
        description:
          "Model multi-step processes as stages with owners, entry conditions, and branching rules. Adjusting a route or adding an approver is configuration work, not a redevelopment project.",
      },
      {
        icon: "GitBranch",
        title: "Approvals and escalation",
        description:
          "Requests reach the right approver based on amount, department, or risk, and escalate automatically when a deadline approaches so nothing waits quietly on one desk.",
      },
      {
        icon: "ListTodo",
        title: "Task ownership and SLAs",
        description:
          "Every item carries an owner, a due date, and a visible status. Teams see their own queue, and managers see what is overdue before it becomes a complaint.",
      },
      {
        icon: "ChartLine",
        title: "Real-time dashboards",
        description:
          "Cycle time, pending approvals, bottlenecks, and workload per team in one view that updates as work moves, instead of a spreadsheet someone rebuilds every week.",
      },
      {
        icon: "Plug",
        title: "Integrations",
        description:
          "Connect email, CRM, ERP, and document storage through APIs and webhooks so information is captured once and carried through the rest of the flow automatically.",
      },
      {
        icon: "History",
        title: "Audit trail",
        description:
          "Each change records who made it, when, and any note attached — the evidence you need for internal reviews, compliance checks, and the occasional dispute.",
      },
    ],
    outcomes: [
      "Requests reach the right approver without manual chasing.",
      "Managers can see where work is waiting, and why.",
      "Process steps can be adjusted without rebuilding the system.",
      "Every decision leaves a record that can be reviewed later.",
    ],
    problems: [
      "Approvals travel through email and chat, so the current status lives in someone's inbox.",
      "Work waits on a single person with no automatic reminder and no backup approver.",
      "Managers learn about a delay only after the deadline has already been missed.",
      "The same customer or employee details are retyped into two or three systems.",
      "Service-level targets are tracked by hand, which is why escalations always arrive late.",
    ],
    benefits: [
      {
        icon: "Timer",
        title: "Shorter cycle times",
        description:
          "Automatic routing and reminders remove the idle time that sits between one completed step and the next, so requests move while attention is elsewhere.",
      },
      {
        icon: "UserCheck",
        title: "Clear accountability",
        description:
          "Each request has an owner, a deadline, and a full history. The question \"who has it now?\" is answered by the system instead of a meeting.",
      },
      {
        icon: "ListChecks",
        title: "Fewer manual errors",
        description:
          "Validation rules and standardised forms stop incomplete submissions and duplicate entries at the point of capture, long before they cause rework.",
      },
      {
        icon: "Eye",
        title: "Visibility for leadership",
        description:
          "Throughput, delays, and workload distribution are visible on a dashboard, without anyone preparing a manual status report to find out.",
      },
    ],
    useCases: [
      {
        icon: "Users",
        title: "Employee onboarding and HR requests",
        description:
          "Accounts, equipment, policy sign-offs, and transfers routed through predefined stages with a named owner at each step, so nothing is forgotten in a busy week.",
      },
      {
        icon: "ShoppingCart",
        title: "Procurement and purchase approvals",
        description:
          "Requests captured with amount and category, approved at the right level, and handed to purchasing with the context already attached.",
      },
      {
        icon: "Ticket",
        title: "Service requests and internal tickets",
        description:
          "Facilities, IT, and administrative requests raised in one place and tracked from open to resolved, with ownership visible to everyone involved.",
      },
      {
        icon: "FileCheck",
        title: "Compliance reviews and audits",
        description:
          "Periodic reviews and document approvals follow a fixed sequence, with timestamps and evidence collected as the flow runs rather than reconstructed afterwards.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Map the current flow",
        description:
          "We work with the people who perform the process, documenting stages, roles, exceptions, and the exact points where work stalls today.",
      },
      {
        number: "02",
        title: "Configure the rules",
        description:
          "Approvals, conditions, deadlines, and escalation paths are translated into a working flow, then reviewed with you before anyone relies on it.",
      },
      {
        number: "03",
        title: "Integrate the systems",
        description:
          "Email, CRM, ERP, and storage are connected so data moves between steps without retyping, and the flow becomes the coordination layer above them.",
      },
      {
        number: "04",
        title: "Pilot and train",
        description:
          "A small group runs the flow on real requests while we fix rough edges, then the wider team is trained in short, role-specific sessions.",
      },
      {
        number: "05",
        title: "Measure and optimize",
        description:
          "Once live, we review cycle times and bottlenecks with you and adjust the flow as the business changes, rather than treating launch as the finish line.",
      },
    ],
    faqs: [
      {
        q: "How long does it take to get a flow running?",
        a: "It depends on the number of integrations and exception rules involved. We usually start with one well-defined flow, get it working end to end, and expand from there — so you are not waiting for a company-wide rollout before the first process improves.",
      },
      {
        q: "Do we need developers to change a process?",
        a: "Most day-to-day changes — adding an approver, adjusting a threshold, editing a notification — are configuration. Structural changes to how data moves may need development work, and we tell you which is which before you ask.",
      },
      {
        q: "Can FMS work alongside our existing ERP or CRM?",
        a: "Yes. Flows are designed to read from and write to the systems you already run, through APIs and webhooks, so the FMS coordinates work instead of forcing you to replace everything underneath it.",
      },
      {
        q: "How is access handled for sensitive requests?",
        a: "Access is role-based, and sensitive steps can be restricted to specific people. The audit trail records every action, which keeps confidential requests visible only to those who need to see them.",
      },
    ],
    ctaTitle: "Show us where work gets stuck.",
    ctaDescription:
      "Bring one process that currently runs on email and spreadsheets. We will map it with you and show what a flow-based version would look like.",
  },
  {
    slug: "custom-software-development",
    category: "Development",
    order: "02",
    title: "Custom Software Development",
    shortTitle: "Custom Software Development",
    icon: "Code2",
    image: "/services/01-custom-software-development.webp",
    imageAlt:
      "Developer designing a custom software architecture on a laptop",
    summary:
      "Purpose-built web, mobile, and internal products that fit the way your business works instead of forcing your team into a generic tool.",
    tagline: "Software shaped around your business, not the other way around.",
    metaTitle: "Custom Software Development for Business-Specific Products",
    metaDescription:
      "AI Knots IT designs and builds custom web, mobile and internal software: discovery-led architecture, integrations, security, testing and full handover.",
    intro: [
      "Off-the-shelf software is efficient right up until your process no longer fits the template. Teams start building workarounds — a spreadsheet here, a manual export there — and the tool that was supposed to save time quietly becomes the reason work takes longer.",
      "Custom software removes that compromise. You keep the workflow that gives you an advantage, drop the steps that exist only to satisfy the product, and connect the systems that currently exchange data through people. We design and build products around how your business actually runs, starting with users, workflows, and constraints before any technology is chosen.",
      "The delivery is deliberately transparent: architecture decisions written down with their trade-offs, short increments you can review, tests and deployment built in rather than bolted on, and documentation that lets your own team maintain the result. You end up owning the product, the data, and the roadmap — not renting them.",
    ],
    features: [
      {
        icon: "Blocks",
        title: "Discovery-led architecture",
        description:
          "Users, workflows, data model, and constraints are agreed before a stack is chosen. Every significant decision is recorded with its trade-offs, so the reasoning survives longer than the people who made it.",
      },
      {
        icon: "Code2",
        title: "Web, mobile, and API development",
        description:
          "Responsive frontends, mobile experiences, and backend services built as one coherent product, with APIs documented as they are created instead of reconstructed later.",
      },
      {
        icon: "Plug",
        title: "Integrations and data flow",
        description:
          "Payment providers, CRMs, ERPs, maps, and internal databases connected properly — validated, logged, and designed to behave sensibly when a third party is unavailable.",
      },
      {
        icon: "Expand",
        title: "Scalable design",
        description:
          "Data structures and service boundaries chosen so the product can absorb more users, locations, and features without a structural rewrite eighteen months in.",
      },
      {
        icon: "ShieldCheck",
        title: "Security and code quality",
        description:
          "Role-based access, input validation, secrets kept out of the repository, and peer review on every change — habits applied consistently rather than promised in a slide.",
      },
      {
        icon: "BookOpen",
        title: "Documentation and handover",
        description:
          "Architecture notes, runbooks, and a codebase your team can read. If our involvement ends, your people are not left reverse-engineering someone else's decisions.",
      },
    ],
    outcomes: [
      "Software that follows your process instead of forcing workarounds.",
      "A documented codebase your own team can maintain.",
      "New features added without untangling old ones.",
      "Clear ownership of the product, the data, and the priorities.",
    ],
    problems: [
      "The team has adapted its workflow around whatever the off-the-shelf tool happens to allow.",
      "Critical numbers still move between systems by hand — usually late, occasionally wrong.",
      "Two departments keep separate spreadsheets because nothing connects them.",
      "The current platform slows down exactly when business picks up.",
      "Every change request goes through a vendor queue and returns with a large invoice.",
    ],
    benefits: [
      {
        icon: "Puzzle",
        title: "A precise fit",
        description:
          "The product mirrors how your team actually works, so training takes less effort and the shadow spreadsheets people invented to cope simply disappear.",
      },
      {
        icon: "TrendingUp",
        title: "Room to scale",
        description:
          "A clean architecture absorbs growth — more users, more integrations, more product lines — without forcing a rebuild of what already works.",
      },
      {
        icon: "Wallet",
        title: "Lower long-term cost",
        description:
          "Removing manual steps and overlapping licences often funds the build over time, and routine changes no longer depend on a vendor's queue or rate card.",
      },
      {
        icon: "KeyRound",
        title: "Ownership and control",
        description:
          "You hold the source code, the data, and the priorities. Roadmap decisions stay inside your business, on your timetable.",
      },
    ],
    useCases: [
      {
        icon: "AppWindow",
        title: "Customer portal",
        description:
          "Give customers a branded place to place orders, check status, and submit requests — connected to the same systems your staff already use, so nothing is entered twice.",
      },
      {
        icon: "SlidersHorizontal",
        title: "Internal operations tool",
        description:
          "Replace the spreadsheet that quietly runs a department — scheduling, inventory, field assignments — with something built around your rules and your vocabulary.",
      },
      {
        icon: "RefreshCw",
        title: "Legacy system replacement",
        description:
          "Move off aging software in stages: the new system is built alongside the old one, data is migrated in controlled slices, and nothing is retired on a cliff-edge weekend.",
      },
      {
        icon: "Rocket",
        title: "New product or first release",
        description:
          "Turn an idea into a working release that real users can operate, with a foundation that can survive early feedback instead of being rewritten after the first month.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Discover",
        description:
          "We clarify the problem, the people using it, what success looks like, and the constraints the solution has to design around.",
      },
      {
        number: "02",
        title: "Design",
        description:
          "Experience flows, data model, and architecture are agreed before code, so the expensive decisions are made while they are still cheap to change.",
      },
      {
        number: "03",
        title: "Build",
        description:
          "Work ships in short increments you can review. The product stays visible, and priorities can still be redirected while there is time to act on them.",
      },
      {
        number: "04",
        title: "Test and launch",
        description:
          "Automated checks, user acceptance testing, and a staged release with a rollback path, so going live is a controlled step rather than a leap.",
      },
      {
        number: "05",
        title: "Support and evolve",
        description:
          "After launch we monitor, fix, and plan the next stage with you, so the product keeps pace with the business instead of freezing at version one.",
      },
    ],
    faqs: [
      {
        q: "Do we own the code?",
        a: "Yes. Source code, documentation, and infrastructure access are handed over as part of delivery, and the agreement states that plainly before work begins rather than at the end.",
      },
      {
        q: "How do you choose the technology?",
        a: "Based on the problem, your team's skills, and what will be easiest to maintain in three years — not on whatever is newest. We explain the trade-offs in plain language and record the decision.",
      },
      {
        q: "Can you work alongside our own developers?",
        a: "Often that produces the best result. We can lead the architecture and build, or take a defined module beside your team, with review practices that keep the codebase consistent across both sides.",
      },
      {
        q: "What happens after launch?",
        a: "You can keep us on for support and improvements, or take over with the runbooks and documentation we provide. Either way, the handover is planned from the first increment rather than scrambled at the end.",
      },
    ],
    ctaTitle: "Build the product your process actually needs.",
    ctaDescription:
      "Describe the workflow or product you have in mind. We will suggest a sensible first release and the shortest path to something your team can use.",
  },
  {
    slug: "testing-qa",
    category: "Development",
    order: "03",
    title: "Testing & QA",
    shortTitle: "Testing & QA",
    icon: "ShieldCheck",
    image: "/services/07-testing-qa.webp",
    imageAlt:
      "Quality engineer reviewing automated test results on screen",
    summary:
      "A practical quality programme that finds problems before your customers do, with the right mix of manual testing and automation.",
    tagline: "Release with evidence, not optimism.",
    metaTitle: "Software Testing & QA Services for Confident Releases",
    metaDescription:
      "Build a risk-based QA programme with AI Knots IT: test strategy, manual and exploratory testing, automation, performance checks, CI gates and clear defect reports.",
    intro: [
      "Quality is not a checkpoint at the end of a sprint. It is a set of habits that run through design, development, and release — and most teams already have the habits; what they lack is a way to see whether those habits are working.",
      "Our approach starts with risk. What would break the customer experience, what blocks revenue, and what changes so often that it will regress without protection? Answering those questions first means coverage is concentrated where failure costs the most, instead of being spread evenly across everything equally.",
      "From there we build a test approach that gives fast feedback and a clear release recommendation: the right mix of manual exploration and stable automation, environments that resemble production, and reports that a product manager can read as easily as an engineer.",
    ],
    features: [
      {
        icon: "ClipboardCheck",
        title: "Test strategy and planning",
        description:
          "Agreement on what must be covered, at what depth, and on which cadence — based on risk and change frequency rather than an ambition to test everything the same way.",
      },
      {
        icon: "MousePointerClick",
        title: "Manual and exploratory testing",
        description:
          "Testers work through real user journeys and deliberately probe edge cases, odd sequences, and interruptions that scripted suites never think to try.",
      },
      {
        icon: "TestTube",
        title: "Test automation",
        description:
          "Stable UI and API suites protecting the paths that matter most, written to be maintained as the product changes rather than abandoned a month after they are created.",
      },
      {
        icon: "Gauge",
        title: "Performance and API checks",
        description:
          "Response times, behaviour under load, and integration contracts are measured in advance, so the limits are discovered in a report rather than from your users.",
      },
      {
        icon: "ShieldCheck",
        title: "CI/CD quality gates",
        description:
          "Tests run automatically on every change, so a merge that breaks something is caught while the context — and the willingness to fix it — is still fresh.",
      },
      {
        icon: "Bug",
        title: "Clear defect reporting",
        description:
          "Every issue arrives with steps to reproduce, environment details, impact, and priority: enough for a developer to start fixing without a follow-up conversation.",
      },
    ],
    outcomes: [
      "A release decision supported by concrete, repeatable test results.",
      "Regression coverage protecting the journeys customers depend on.",
      "Defects reported clearly enough to fix on the first attempt.",
      "Quality status visible to the whole team, not only to testers.",
    ],
    problems: [
      "Each release feels like a gamble because nobody can say with confidence what is covered.",
      "Bugs from last month's sprint quietly return in this month's build.",
      "Testing is squeezed into the final days, when a fix costs the most to make.",
      "An automation suite exists, but it is flaky, so people have stopped trusting it.",
      "Developers, testers, and product owners each hold a different picture of release readiness.",
    ],
    benefits: [
      {
        icon: "Rocket",
        title: "Confident releases",
        description:
          "An agreed quality gate turns \"it looked fine on my machine\" into a documented recommendation before anything reaches production.",
      },
      {
        icon: "Zap",
        title: "Faster feedback",
        description:
          "Issues surface in the same sprint they were created, while the context around them and the code that caused them are still fresh.",
      },
      {
        icon: "LifeBuoy",
        title: "Lower production risk",
        description:
          "The critical journeys — login, checkout, core workflows — stay protected by regression coverage that runs on every release candidate.",
      },
      {
        icon: "Users",
        title: "Shared quality ownership",
        description:
          "Clear reports and common standards give developers and testers one agreed definition of what ready means, ending the debate at release time.",
      },
    ],
    useCases: [
      {
        icon: "Repeat",
        title: "Pre-release regression cycles",
        description:
          "A fixed suite runs before every release candidate, catching the breakages that rushed manual checks tend to miss under time pressure.",
      },
      {
        icon: "FlaskConical",
        title: "New feature validation",
        description:
          "Fresh functionality is explored from the user's perspective — happy paths, boundary conditions, and the interactions nobody wrote down in the specification.",
      },
      {
        icon: "Link2",
        title: "API and integration contracts",
        description:
          "Internal and third-party APIs verified for response shape, error handling, and version changes before those changes reach production.",
      },
      {
        icon: "Activity",
        title: "Performance checks before peak traffic",
        description:
          "Load and response behaviour measured ahead of seasonal peaks or major campaigns, so surprises arrive in a report instead of from customers.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Assess",
        description:
          "We review the product, its release rhythm, existing coverage, and the areas where a failure would hurt the most.",
      },
      {
        number: "02",
        title: "Plan",
        description:
          "Risks, test types, environments, and success criteria are agreed in writing, so scope does not quietly drift during the engagement.",
      },
      {
        number: "03",
        title: "Execute",
        description:
          "Manual, exploratory, and automated checks run against real journeys in environments that resemble the one your customers use.",
      },
      {
        number: "04",
        title: "Report",
        description:
          "You receive prioritised findings, reproduction steps, supporting logs, and a plain-language statement of what is safe to release.",
      },
      {
        number: "05",
        title: "Retest and improve",
        description:
          "Fixes are verified, suites are updated, and each cycle leaves a stronger safety net than the one before it.",
      },
    ],
    faqs: [
      {
        q: "How much of the testing should be automated?",
        a: "Only what earns its keep. Stable, high-value journeys are automated; exploratory and interface-heavy areas are usually better tested by people. We set that split deliberately and revisit it as the product changes.",
      },
      {
        q: "Can you test systems you did not build?",
        a: "Yes. We work from documentation, direct exploration, and API inspection. Where behaviour turns out to be undocumented, discovering and recording it becomes part of the engagement.",
      },
      {
        q: "Where does testing happen — our environments or yours?",
        a: "Wherever the product can be run safely. We prefer an environment close to production for final checks, and we agree early which environments, data, and access we will need.",
      },
      {
        q: "What do we receive at the end of a cycle?",
        a: "A prioritised defect list with reproduction steps, a coverage summary, results from any automation runs, and a clear statement of what is and is not ready to ship.",
      },
    ],
    ctaTitle: "Know what is safe to release.",
    ctaDescription:
      "Tell us what you are shipping and where quality currently feels uncertain. We will propose a focused test plan for your next cycle.",
  },
  {
    slug: "l2-product-support",
    category: "Operations & Support",
    order: "04",
    title: "L2 & Product Support",
    shortTitle: "L2 & Product Support",
    icon: "Headphones",
    image: "/services/08-l2-product-support.webp",
    imageAlt:
      "Support engineer investigating a product issue across monitoring screens",
    summary:
      "A dependable second-line support team that resolves product issues, protects SLAs, and feeds recurring problems back into the roadmap.",
    tagline: "Support that resolves the issue and improves the product.",
    metaTitle: "L2 & Product Support Services for Stable Customer Operations",
    metaDescription:
      "Second-line product support from AI Knots IT: triage and investigation, SLA management, incident coordination, knowledge base and a product feedback loop.",
    intro: [
      "First-line support handles volume. Second-line support handles the complexity underneath it: reproducing edge cases, investigating integrations, coordinating with engineering, and keeping a customer informed while all of that is happening.",
      "We provide that layer without adding headcount chaos. Our team works inside your tools and against your SLAs, learns the product deeply enough to explain an issue rather than merely log one, and documents every resolution so the same problem is solved once instead of forever.",
      "The point is not only to close tickets. It is to reduce the number of tickets that need opening: recurring issues are grouped by their root cause and handed back to your product team, so support data becomes input for fixes instead of a monthly list of complaints.",
    ],
    features: [
      {
        icon: "Wrench",
        title: "L2 triage and investigation",
        description:
          "Issues are reproduced, logs and steps examined, and the likely cause narrowed down before anything reaches your engineers, so escalation starts with evidence.",
      },
      {
        icon: "Timer",
        title: "SLA and escalation management",
        description:
          "Priorities, response targets, and escalation paths are defined up front, with someone accountable for the next update at every stage of a live issue.",
      },
      {
        icon: "BookOpen",
        title: "Knowledge base",
        description:
          "Resolutions are written down as they are found, so the second time a problem appears it takes minutes instead of an afternoon of reinvestigation.",
      },
      {
        icon: "LifeBuoy",
        title: "Incident coordination",
        description:
          "When several customers or systems are affected, one documented response coordinates engineering, support, and customer communication instead of three parallel guesses.",
      },
      {
        icon: "Headset",
        title: "Customer communication",
        description:
          "Updates that say what is known, what is being done, and when the next update comes — the difference between a waiting customer and a patient one.",
      },
      {
        icon: "RefreshCw",
        title: "Product feedback loop",
        description:
          "Recurring tickets are grouped by root cause and shared with your product team, so the same problem gets fixed rather than re-answered every month.",
      },
    ],
    outcomes: [
      "Complex tickets stop bouncing between support and engineering.",
      "SLA risk becomes visible before the customer notices it.",
      "New team members ramp up from documentation, not one colleague's memory.",
      "Recurring issues become product fixes instead of monthly workarounds.",
    ],
    problems: [
      "Difficult tickets sit between support and engineering, each assuming the other owns them.",
      "An SLA breach is discovered only when the customer escalates.",
      "The fix for a recurring issue lives in one experienced person's head.",
      "The same ticket type returns every month because the product itself never changed.",
      "Customers receive different answers depending on who picks up the conversation.",
    ],
    benefits: [
      {
        icon: "CalendarCheck",
        title: "Predictable response",
        description:
          "Defined priorities and update targets make support performance something you can plan around and report on, rather than apologise for afterwards.",
      },
      {
        icon: "Smile",
        title: "Happier customers",
        description:
          "Factual updates and faster resolution reduce the frustration that turns into churn, escalations, and public complaints about silence.",
      },
      {
        icon: "Bug",
        title: "More engineering focus",
        description:
          "Your product team receives reproduced, prioritised defects with context — not raw ticket dumps that someone has to translate before work can start.",
      },
      {
        icon: "TrendingUp",
        title: "Continuous improvement",
        description:
          "Each month of support data points at the fixes, documentation, and training that will reduce the following month's volume.",
      },
    ],
    useCases: [
      {
        icon: "Monitor",
        title: "SaaS and subscription products",
        description:
          "Post-launch issues across browsers, accounts, and integrations handled to an agreed SLA, while your engineers stay focused on the roadmap.",
      },
      {
        icon: "Plug",
        title: "Integrations and API issues",
        description:
          "Failures that span two systems — sync errors, authentication problems, unexpected responses — investigated across both sides rather than bounced between vendors.",
      },
      {
        icon: "Inbox",
        title: "Shared inbox and multi-channel support",
        description:
          "Email, chat, and in-app requests handled from one queue with consistent answers, visible ownership, and no conversation restarted from scratch.",
      },
      {
        icon: "GraduationCap",
        title: "Onboarding and customer education",
        description:
          "Questions about setup and everyday usage answered with clear guidance, so early confusion is resolved before it hardens into an escalation.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Onboard",
        description:
          "We learn the product, its common failure modes, your customers, tools, and escalation paths, then build our own runbooks from that knowledge.",
      },
      {
        number: "02",
        title: "Triage",
        description:
          "Every incoming issue is classified, reproduced, and prioritised against the agreed SLA, with ownership assigned from the first response.",
      },
      {
        number: "03",
        title: "Resolve",
        description:
          "What support can own — configuration, data corrections, known workarounds — is resolved and documented so the answer is reusable.",
      },
      {
        number: "04",
        title: "Escalate",
        description:
          "Genuine defects reach your engineers with logs, reproduction steps, and a clear statement of customer impact, so triage does not restart at their desk.",
      },
      {
        number: "05",
        title: "Improve",
        description:
          "Trends are reviewed with you, the knowledge base is updated, and product fixes are recommended wherever they will remove volume permanently.",
      },
    ],
    faqs: [
      {
        q: "Do you work inside our existing tools?",
        a: "That is the intention. We use your ticketing system, chat channels, and documentation, so customers see one continuous conversation and nothing important lives only on our side.",
      },
      {
        q: "How are response times agreed?",
        a: "Together, based on issue priority. We define what counts as critical, high, and normal; what the response and update targets are for each; and how escalation works when a target is at risk.",
      },
      {
        q: "What do you need from our engineers?",
        a: "A clear escalation route, access to logs or a staging environment where relevant, and a short regular review. In return, they receive issues that are already reproduced and prioritised.",
      },
      {
        q: "Can support start at the same time as a product launch?",
        a: "Yes, and it works well as part of launch planning: runbooks, known issues, and communication templates are agreed before the first customer arrives rather than after the first complaint.",
      },
    ],
    ctaTitle: "Put a second line between your customers and your backlog.",
    ctaDescription:
      "Share your ticket volume, priorities, and current escalation path. We will outline a support model that fits how your team already works.",
  },
  {
    slug: "digital-marketing-seo",
    category: "Digital Marketing",
    order: "05",
    title: "Digital Marketing & SEO",
    shortTitle: "Digital Marketing & SEO",
    icon: "TrendingUp",
    image: "/services/04-digital-marketing.webp",
    imageAlt:
      "Marketing analytics dashboard showing search and campaign performance",
    summary:
      "Search, content, and performance campaigns built around qualified traffic and measurable pipeline rather than vanity metrics.",
    tagline: "Turn visibility into qualified demand.",
    metaTitle: "Digital Marketing & SEO Services for Qualified Demand",
    metaDescription:
      "Technical SEO, content strategy, paid campaigns and analytics from AI Knots IT, built so search visibility turns into measurable enquiries rather than vanity metrics.",
    intro: [
      "Digital marketing works when SEO, content, and paid media reinforce each other instead of running as separate experiments. That starts with the customer journey: the questions a buyer genuinely asks, the moments that influence a decision, and the pages that deserve to answer them.",
      "We build a channel plan around those moments and put measurement in place from the beginning. You will know which pages, keywords, and campaigns produce enquiries, what each one costs, and where the next hour of effort should go — because reporting that only counts sessions cannot tell you any of that.",
      "Order matters as much as activity. Foundations come first: a site search engines can read, tracking that is trustworthy, and offers worth clicking. Content and campaigns are far more effective once those are in place, so we sequence the work rather than launching everything at once and hoping something sticks.",
    ],
    features: [
      {
        icon: "Search",
        title: "Technical SEO",
        description:
          "Crawlability, site structure, indexation, schema, and Core Web Vitals addressed first — rankings have to be built on a site search engines can actually read.",
      },
      {
        icon: "FileText",
        title: "Content strategy",
        description:
          "Topic clusters and briefs mapped to real search intent at each stage of the journey, so articles support one another instead of competing for the same phrase.",
      },
      {
        icon: "Megaphone",
        title: "Performance campaigns",
        description:
          "Google and Meta campaigns with defined audiences, offers, and budgets, tested in controlled increments rather than set once and left running on faith.",
      },
      {
        icon: "Target",
        title: "Conversion optimisation",
        description:
          "Landing pages, forms, and calls to action shaped so the traffic you have earned actually turns into enquiries instead of bouncing politely.",
      },
      {
        icon: "ChartNoAxesCombined",
        title: "Analytics and attribution",
        description:
          "Clean tracking and dashboards that connect page and campaign activity to leads and cost per acquisition, not just sessions and impressions.",
      },
      {
        icon: "Star",
        title: "Local and brand visibility",
        description:
          "Consistent listings, reviews, and brand presence so customers searching your name — or your category in your area — find you properly presented.",
      },
    ],
    outcomes: [
      "Search traffic judged by the enquiries it produces, not by sessions.",
      "A content plan covering the questions buyers ask before they contact you.",
      "Paid spend with a visible cost per lead and a clear next test.",
      "Reporting that a non-marketer can read in five minutes.",
    ],
    problems: [
      "The website attracts visitors, but very few of them ever become enquiries.",
      "SEO work happens in bursts, and nobody can say which pages actually contribute.",
      "Campaign budget is spent every month with no agreed cost per lead to judge it against.",
      "Articles are published without a topic plan, internal links, or a reason to exist.",
      "Reports are full of impressions and clicks but silent about pipeline.",
    ],
    benefits: [
      {
        icon: "Filter",
        title: "Better-qualified traffic",
        description:
          "Effort goes toward the searches and audiences with real buying intent, instead of broad reach that flatters a dashboard and changes nothing downstream.",
      },
      {
        icon: "Calculator",
        title: "Measurable ROI",
        description:
          "Each channel is tracked against enquiries and cost per lead, so budget decisions become discussions with numbers rather than opinions with history.",
      },
      {
        icon: "TrendingUp",
        title: "Compounding visibility",
        description:
          "Technical fixes and useful content keep returning value long after the month they were published, which is why organic work rewards consistency.",
      },
      {
        icon: "Award",
        title: "A stronger brand",
        description:
          "Consistent messaging and a professional presence across search and social build recognition before the first conversation ever takes place.",
      },
    ],
    useCases: [
      {
        icon: "Briefcase",
        title: "B2B lead generation",
        description:
          "Long-consideration purchases supported by comparison content, solution pages, and follow-up paths that keep sales conversations warm between visits.",
      },
      {
        icon: "Store",
        title: "E-commerce growth",
        description:
          "Product and category visibility, feed quality, and campaign structure working together around margin — not traffic volume for its own sake.",
      },
      {
        icon: "MapPinned",
        title: "Local search presence",
        description:
          "Location-based businesses found for the services they offer in the areas they serve, with listings, categories, and reviews kept accurate and consistent.",
      },
      {
        icon: "Rocket",
        title: "New website or migration",
        description:
          "A relaunch or migration handled with redirects, structure, and measurement in place before traffic arrives, so hard-won visibility is not lost on day one.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Audit",
        description:
          "We review current search visibility, site health, content, tracking, and live campaigns to see what is working and what is quietly leaking.",
      },
      {
        number: "02",
        title: "Strategy",
        description:
          "Audiences, keywords, offers, channels, and measurement are prioritised into a sequence — a plan with an order, not a wish list.",
      },
      {
        number: "03",
        title: "Execute",
        description:
          "Technical fixes, content, landing pages, and campaign creative are shipped in planned batches, each with a reason it exists.",
      },
      {
        number: "04",
        title: "Measure",
        description:
          "Rankings, traffic quality, enquiries, and cost per acquisition are tracked against the targets we agreed, using tracking you can verify yourself.",
      },
      {
        number: "05",
        title: "Optimise",
        description:
          "What converts earns more investment; what does not gets changed or stopped. The plan is revised on evidence, updated each cycle.",
      },
    ],
    faqs: [
      {
        q: "How long before SEO results appear?",
        a: "Technical improvements can show up quickly, while content and authority take longer — typically several months of consistent work. We set expectations by activity type and report leading indicators such as indexation, rankings, and qualified sessions while enquiries mature.",
      },
      {
        q: "Do you guarantee first-page rankings?",
        a: "No credible provider can. Results depend on competition, algorithm changes, and your own site. What we commit to is a transparent method, agreed priorities, and reporting you can verify against your own analytics.",
      },
      {
        q: "Do we need paid advertising as well as SEO?",
        a: "They answer different timing: paid captures demand now, SEO builds it over time. Whether both make sense depends on your market, margins, and how quickly you need results — and we will say plainly if one is the better first investment.",
      },
      {
        q: "What does reporting look like?",
        a: "A regular report tied to business outcomes: qualified traffic, enquiries, cost per lead, and what we are changing next. Sessions and rankings appear as supporting evidence, never as the headline.",
      },
    ],
    ctaTitle: "Build a marketing engine that reports on results.",
    ctaDescription:
      "Tell us your growth target and the channels you run today, and we will identify the highest-impact next steps in a sensible order.",
  },
  {
    slug: "ai-automation-solutions",
    category: "Development",
    order: "06",
    title: "AI & Automation Solutions",
    shortTitle: "AI & Automation",
    icon: "Sparkles",
    image: "/services/09-ai-automation-solutions.webp",
    imageAlt:
      "Automation workflow connecting business systems with an AI assistant",
    summary:
      "Practical AI assistants and automations that remove repetitive work, speed up decisions, and keep a human in control where it matters.",
    tagline: "Apply AI where it creates measurable operational value.",
    metaTitle: "AI & Automation Solutions for Practical Operational Gains",
    metaDescription:
      "Find and build practical AI use cases with AI Knots IT: assistants, retrieval-based answers, workflow automation, human review steps and ongoing evaluation.",
    intro: [
      "AI is most useful when it is attached to a real workflow rather than demonstrated in isolation. The value comes from the repetitive, structure-heavy steps that consume hours every week — classification, extraction, routing, drafting — where a machine can do the heavy lifting and a person can still make the final call.",
      "We start by finding those steps honestly. Some are excellent candidates for automation; others look promising in a slide deck but carry too much ambiguity or too little volume to be worth the effort, and we will say so. For the candidates that survive that filter, the work ranges from document and email processing to retrieval-based assistants that answer from your own knowledge base.",
      "Every build includes guardrails: defined sources, access control, review steps where the stakes justify them, and evaluation after launch. The goal is a system your team can operate confidently, with humans in control where judgement matters and automation handling the volume where it does not.",
    ],
    features: [
      {
        icon: "FileSearch",
        title: "Process discovery",
        description:
          "We examine where time actually goes — task volume, structure, error cost — and identify the candidates worth automating, along with the ones that are not.",
      },
      {
        icon: "Bot",
        title: "AI assistants",
        description:
          "Task-focused assistants for support, sales, operations, and internal knowledge, scoped to a specific job rather than handed the whole company as a prompt.",
      },
      {
        icon: "Database",
        title: "Retrieval-augmented answers",
        description:
          "Responses grounded in your own documents, policies, and product content, with sources visible so an answer can be checked rather than merely trusted.",
      },
      {
        icon: "Workflow",
        title: "Workflow automation",
        description:
          "Triggers, approvals, and system hand-offs connected so routine work completes itself, and only genuine exceptions are routed to a person.",
      },
      {
        icon: "UserCheck",
        title: "Human-in-the-loop controls",
        description:
          "Review steps, confidence thresholds, and escalation rules on sensitive work, so speed never arrives at the expense of control.",
      },
      {
        icon: "ChartNoAxesCombined",
        title: "Monitoring and evaluation",
        description:
          "Accuracy, usage, cost, and failure cases tracked after launch, because a system that drifts should be noticed by a dashboard, not by a customer.",
      },
    ],
    outcomes: [
      "Routine volume handled without adding headcount.",
      "Answers drawn from approved sources instead of guesswork.",
      "Automation that survives staff turnover because it is documented.",
      "A clear view of what each automation saves and where it fails.",
    ],
    problems: [
      "Hours disappear each week into copying data between systems and reformatting documents.",
      "Questions pile up because the answers are spread across files only two people know.",
      "Customers wait because replies depend on who is available and how busy the day is.",
      "Promising AI pilots stall — no owner, no guardrails, no path to production.",
      "Automation exists as one-off scripts that break quietly and nobody wants to touch.",
    ],
    benefits: [
      {
        icon: "Users",
        title: "More capacity",
        description:
          "Routine volume is absorbed by the automation, so your team's time goes to the exceptions and the decisions that genuinely need judgement.",
      },
      {
        icon: "Zap",
        title: "Faster responses",
        description:
          "Assistants and triggered workflows cut the wait for routine answers — during demand peaks and outside office hours alike.",
      },
      {
        icon: "ShieldCheck",
        title: "Consistent quality",
        description:
          "Approved sources, defined steps, and review checkpoints reduce the variation between one response and the next, whoever happens to be asking.",
      },
      {
        icon: "Eye",
        title: "Operational insight",
        description:
          "Usage and evaluation data show which automations earn their place in the workflow and which need rework before they scale.",
      },
    ],
    useCases: [
      {
        icon: "BookOpenText",
        title: "Internal knowledge assistant",
        description:
          "Employees ask policy, process, and product questions in plain language and receive answers cited from your own documentation, with a link back to the source.",
      },
      {
        icon: "Mail",
        title: "Document and email processing",
        description:
          "Invoices, forms, and routine messages classified, extracted, and routed into the right system — with a person checking the exceptions rather than every item.",
      },
      {
        icon: "Split",
        title: "Ticket triage and routing",
        description:
          "Incoming requests classified by type and urgency, then directed to the right queue before an agent opens them, so the first reply starts closer to the answer.",
      },
      {
        icon: "Table2",
        title: "Data entry between systems",
        description:
          "Fields carried from one tool to another automatically, validated on the way, with a clear log when something does not match what was expected.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Identify",
        description:
          "We map candidate tasks with their volume, risk, and the value of the time they consume, then agree together which one is worth starting with.",
      },
      {
        number: "02",
        title: "Prototype",
        description:
          "A narrow, testable workflow built on real examples, with success criteria defined before the first demo so the result can be judged honestly.",
      },
      {
        number: "03",
        title: "Integrate",
        description:
          "The assistant or automation is wired into the systems your team already uses, so it lives inside the work rather than beside it in another tab.",
      },
      {
        number: "04",
        title: "Govern",
        description:
          "Access control, review steps, logging, and evaluation are added before wider use: guardrails first, scale second.",
      },
      {
        number: "05",
        title: "Scale",
        description:
          "New tasks are added only after accuracy and adoption are proven on the first one, so growth is earned rather than assumed.",
      },
    ],
    faqs: [
      {
        q: "Where should we start?",
        a: "With one repetitive, well-scoped task that happens often enough to measure. Small and specific beats ambitious and vague: a single workflow that works teaches you more about AI in your business than a company-wide plan on paper.",
      },
      {
        q: "Does our data have to leave our systems?",
        a: "That depends on the architecture, and we agree it explicitly before building. Options include running within your own cloud environment, restricting which sources the system may use, and limiting access by role.",
      },
      {
        q: "Will this replace our staff?",
        a: "The goal is to remove routine handling, not people. Teams keep the exceptions, the relationships, and the judgement; the automation takes the repetition. We scope work around capacity rather than headcount reduction, and say so in the proposal.",
      },
      {
        q: "How do we know whether it is working?",
        a: "Success criteria are agreed up front — time saved, accuracy against a test set, response time, or volume handled — and tracked after launch. If accuracy slips, the monitoring should tell us before your customers notice.",
      },
    ],
    ctaTitle: "Start with one workflow, prove the value, then scale.",
    ctaDescription:
      "Tell us which repetitive process costs your team the most time, and we will assess honestly whether AI is the right fit for it.",
  },
];

export const serviceCategories = [
  ...new Set(services.map((service) => service.category)),
].map((category) => ({
    name: category,
    services: services.filter((service) => service.category === category),
  }));

export default services;
