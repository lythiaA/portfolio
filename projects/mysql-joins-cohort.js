// projects/mysql-joins-cohort.js
window.PORTFOLIO_PROJECTS = window.PORTFOLIO_PROJECTS || {};

window.PORTFOLIO_PROJECTS["mysql-joins-cohort"] = {
    id: "mysql-joins-cohort",
    badge: "Custom EdTech Web App • SQL Pedagogy & LXD",
    status: "Live Interactive Lab",
    title: "Understanding & Answering MySQL Joins Questions",
    subtitle: "An interactive, modular web lab designed to help data management students decode complex SQL Join multiple-choice questions. Rather than testing raw syntax memorization, it trains learners to apply a 3-Step Decision Roadmap through active recall, Socratic coaching, and gradual-release scaffolding.",
    roles: ["facilitation", "lxd-data", "solutions", "gamified-learning"],
    metrics: ["5 Pedagogical Pillars", "I Do / We Do / You Do", "Built-In A11y & Rationale"],
    meta: {
        role: "Instructional Designer, SME & Front-End Developer",
        audience: "Adult Technical Learners (Live Cohorts & Self-Paced)",
        stack: "HTML5, CSS3, Modular Vanilla JS (GitHub Pages)",
        impact: "3-Step Join Decision Roadmap + Solo Mastery"
    },
    challenge: "Students in introductory database courses frequently struggle with LEFT, RIGHT, and INNER join syntax questions, especially when table order is flipped between the prompt and the SQL clause. Most learners jump straight to scanning code options instead of reading the business logic, leading to guesswork.",
    persona: "Adult technical learners joining either a live facilitator-led workshop or a self-paced cohort replay who need structured practice decoding SQL join logic rather than memorizing raw syntax. Includes a dedicated Design Rationale Drawer for hiring managers and reviewers.",

    features: [
        {
            title: "Retrieval Practice",
            desc: "Stage 01 requires learners to recall 8 foundational join definitions without showing answers, paired with a 2-question refresher loop if the Visual Table Capstone is missed."
        },
        {
            title: "Cognitive Load Management",
            desc: "Hides SQL options until the learner confirms they read the question stem, visually crosses out eliminated choices, and stacks completed steps vertically so learners never have to hold earlier logic in working memory."
        },
        {
            title: "Scaffolding (I Do / We Do / You Do)",
            desc: "Gradually fades support across stages: Stage 02 provides full guided steps and visual tables, Stage 03 offers an optional Roadmap and on-demand guided hint, and Stage 04 removes the hint button for solo mastery."
        },
        {
            title: "Socratic Approach",
            desc: "Instead of simply revealing the right choice, wrong answers trigger targeted diagnostic questions (such as testing the definition of RIGHT JOIN or asking what INNER JOIN excludes) so learners arrive at the correction themselves."
        },
        {
            title: "Assessment Design",
            desc: "Combines prerequisite video gating, mastery-based strikeout rules (8 correct before 4 misses), table-order distractor traps (LEFT vs. RIGHT), and a 3/5 solo mastery threshold."
        },
        {
            title: "Inclusive & Reviewer-Focused UX",
            desc: "Includes a built-in Accessibility Pane (text sizing, high contrast, reading spacing, reduced motion) and a slide-over Design Rationale Drawer mapping app mechanics directly to these five learning principles."
        }
    ],

    evaluation: {
        metric1Title: "Foundational Readiness & Refresher Loop",
        metric1Desc: "Evaluated in Stage 01 through prerequisite gating, an 8-correct-before-4-misses definition check, and a Visual Table Capstone that triggers a 2-question refresher loop when missed.",
        metric2Title: "Independent Mastery Under Distractor Traps",
        metric2Desc: "Measured in Stage 04 through a 3/5 solo mastery threshold with no hint button, testing whether learners can handle flipped table-order traps (LEFT vs. RIGHT) and generating a personalized accuracy report."
    },

    skills: [
        {
            skill: "Evidence-Based Learning Architecture",
            desc: "I translate learning science (Retrieval Practice, Cognitive Load Management, Scaffolding, and Socratic coaching) into concrete UI mechanics rather than passive slides."
        },
        {
            skill: "Assessment & Distractor Design",
            desc: "I design mastery gates, strikeout rules, and realistic table-order distractor traps that expose common SQL misconceptions and guide learners to self-correct."
        },
        {
            skill: "Modular Front-End & Inclusive UX",
            desc: "I separate configuration, question banks, and logic engines in vanilla JavaScript for zero-server deployment, complete with live accessibility controls and a reviewer Design Rationale Drawer."
        }
    ],

    demoTitle: "Test the Live MySQL Joins Web Lab",
    demoIntro: "Review the 4-stage progression below, then test the live interactive application directly in the embedded workspace (or open it full-screen in a new tab). Open the Design Rationale Drawer inside the app to see each principle mapped in real time.",

    renderInteractive: function() {
        return `
        <div class="surface-sandstone rounded p-6 md:p-8">
            <div class="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E5E7EB]">
                <div>
                    <span class="font-mono-tag text-xs px-2.5 py-1 rounded bg-[#0F172A] text-[#FAF8F5] inline-block mb-2">Modular Vanilla JS • 4-Stage Gradual Release</span>
                    <h3 class="font-display text-xl font-bold text-[#111827]">I Do / We Do / You Do Instructional Flow</h3>
                </div>
                <a href="projects/d426-joins-activity/index.html" target="_blank" rel="noopener" class="btn-primary px-4 py-2 rounded text-xs font-semibold">
                    Open Activity Full-Screen in New Tab ↗
                </a>
            </div>

            <div class="grid md:grid-cols-4 gap-4 text-xs mb-6">
                <div class="p-4 rounded bg-white border border-[#E5E7EB]">
                    <span class="font-mono-tag text-[10px] text-slate-500 block mb-1">Stage 01 / Retrieval</span>
                    <p class="font-display font-bold text-sm text-[#111827] mb-1.5">Recall & Table Capstone</p>
                    <p class="text-[#4B5563] leading-relaxed">Recalls 8 foundational definitions without answers (8 correct before 4 misses), plus a 2-question refresher loop if the Visual Table Capstone is missed.</p>
                </div>
                <div class="p-4 rounded bg-white border border-[#E5E7EB]">
                    <span class="font-mono-tag text-[10px] text-slate-500 block mb-1">Stage 02 / I Do</span>
                    <p class="font-display font-bold text-sm text-[#111827] mb-1.5">Guided Walkthroughs</p>
                    <p class="text-[#4B5563] leading-relaxed">Full guided steps with visual mini-tables, hidden SQL options until the stem is read, and vertical stacking to protect working memory.</p>
                </div>
                <div class="p-4 rounded bg-white border border-[#E5E7EB]">
                    <span class="font-mono-tag text-[10px] text-slate-500 block mb-1">Stage 03 / We Do</span>
                    <p class="font-display font-bold text-sm text-[#111827] mb-1.5">Socratic Practice</p>
                    <p class="text-[#4B5563] leading-relaxed">Optional 3-Step Roadmap and on-demand guided hint, where wrong choices trigger diagnostic questions so learners self-correct.</p>
                </div>
                <div class="p-4 rounded bg-white border border-[#E5E7EB]">
                    <span class="font-mono-tag text-[10px] text-slate-500 block mb-1">Stage 04 / You Do</span>
                    <p class="font-display font-bold text-sm text-[#111827] mb-1.5">Solo Mastery Check</p>
                    <p class="text-[#4B5563] leading-relaxed">Unassisted mastery check (3/5 threshold, no hint button) featuring LEFT vs. RIGHT table-order traps and a personalized accuracy report.</p>
                </div>
            </div>

            <div class="w-full h-[720px] rounded overflow-hidden border border-[#E5E7EB] bg-white shadow-sm">
                <iframe src="projects/d426-joins-activity/index.html" title="Understanding & Answering MySQL Joins Questions" class="w-full h-full border-0"></iframe>
            </div>
        </div>`;
    },

    initInteractive: function() {},

    transferability: [
        {
            role: "Live Technical Facilitation & Customer Training",
            application: "A Customer Education or Training team can use this 'I Do / We Do / You Do' lab structure to run live technical workshops while giving async learners the exact same diagnostic coaching."
        },
        {
            role: "User Education & Enterprise AI Enablement",
            application: "A User Education Lead can adapt the stem-first hidden options, vertical step stacking, and Socratic hints to teach enterprise teams how to evaluate complex logic or AI outputs."
        },
        {
            role: "Product Certification & Enablement",
            application: "A Certification team can repurpose the prerequisite gate, strikeout rules, and solo mastery threshold to validate readiness before high-stakes exams."
        }
    ]
};
// END OF FILE