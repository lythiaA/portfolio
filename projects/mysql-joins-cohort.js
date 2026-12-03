// projects/mysql-joins-cohort.js
window.PORTFOLIO_PROJECTS = window.PORTFOLIO_PROJECTS || {};

window.PORTFOLIO_PROJECTS["mysql-joins-cohort"] = {
    id: "mysql-joins-cohort",
    badge: "Custom EdTech Web App • SQL Pedagogy & LXD",
    status: "Live Interactive Lab",
    title: "Understanding & Answering MySQL Joins Questions",
    subtitle: "Understanding & Answering MySQL Joins Questions is an interactive, modular web lab designed to help data management students decode complex SQL Join multiple-choice questions. Rather than testing raw syntax memorization, it trains learners to apply a 3-Step Decision Roadmap through blind retrieval gating, Socratic coaching, and gradual-release scaffolding.",
    roles: ["facilitation", "lxd-data", "solutions", "gamified-learning"],
    metrics: ["6-Stage I Do / We Do / You Do", "Built-In A11y Pane", "Design Rationale Drawer"],
    meta: {
        role: "Instructional Designer, SME & Front-End Developer",
        audience: "Data Management & Introductory SQL Students",
        stack: "HTML5, CSS3, Modular Vanilla JS (GitHub Pages)",
        impact: "3-Step Join Decision Roadmap + Mastery Reporting"
    },
    challenge: "Students in introductory database courses frequently struggle with LEFT, RIGHT, and INNER join syntax questions, especially when table order is flipped between the prompt and the SQL clause. Most learners jump straight to scanning code options instead of reading the business logic, leading to guesswork.",
    persona: "Introductory data management students preparing for SQL assessments who need structured practice decoding join logic rather than memorizing raw syntax. The experience also includes a dedicated Design Rationale Drawer built specifically for portfolio reviewers evaluating the underlying pedagogy.",

    features: [
        {
            title: "Prerequisite & Retrieval Gate",
            desc: "Verifies prior video completion via access codes, then requires blind recall of 8 foundational join definitions (with a 4-miss reset) followed by a visual table fill-in-the-blank capstone."
        },
        {
            title: "Cognitive Load Management",
            desc: "Introduces a 3-Step Join Decision Roadmap first, hides SQL options until learners confirm they read the prompt, grounds relationships with visual mini-tables, and stacks coaching steps vertically so learners can review their full chain of logic."
        },
        {
            title: "Socratic Scaffolding (Practice Phase)",
            desc: "Across 7 practice questions, wrong selections trigger targeted diagnostic questions instead of revealing the answer, and an on-demand hint converts any question into a step-by-step guided dissection."
        },
        {
            title: "Mastery Assessment & Reporting",
            desc: "Concludes with a 10-question randomized Mastery bank (3-miss stop rule) that generates a personalized accuracy report with explanations for missed items, paired with an optional completion survey."
        },
        {
            title: "Built-In Accessibility Pane",
            desc: "Provides live controls for text sizing (Standard, Large, Extra Large), High Contrast Mode, increased reading spacing, and reduced motion so learners can customize their reading environment."
        },
        {
            title: "Design Rationale Drawer",
            desc: "A dedicated slide-over panel for portfolio reviewers that maps the app's mechanics directly to five core principles: Retrieval Practice, Cognitive Load Management, Scaffolding, Socratic Method, and Assessment Design."
        }
    ],

    evaluation: {
        metric1Title: "Blind Retrieval & Foundational Readiness",
        metric1Desc: "The 8-definition blind recall gate (with a 4-miss reset) and visual table capstone verify that learners understand core join relationships before moving into multi-table SQL options.",
        metric2Title: "Mastery Bank & Personalized Accuracy Report",
        metric2Desc: "The 10-question randomized Mastery bank (with a 3-miss stop rule) measures independent application of the 3-Step Decision Roadmap and outputs a personalized accuracy report with explanations for missed items."
    },

    skills: [
        {
            skill: "Socratic Feedback & Scaffolding Design",
            desc: "I architect gradual-release ('I Do / We Do / You Do') learning flows where incorrect selections trigger targeted diagnostic questions and on-demand guided dissections."
        },
        {
            skill: "WCAG / Inclusive & Reviewer-Focused UX",
            desc: "I build live accessibility controls (text sizing, high contrast, reading spacing, reduced motion) alongside a transparent Design Rationale Drawer that documents pedagogical choices."
        },
        {
            skill: "Modular Front-End & SQL Pedagogy",
            desc: "I separate configuration, question banks, and logic engines in vanilla JavaScript for zero-server GitHub Pages deployment while teaching complex SQL join logic."
        }
    ],

    demoTitle: "Test the Live MySQL Joins Web Lab",
    demoIntro: "Review the 6-stage instructional flow below, then test the live interactive application directly in the embedded workspace (or open it full-screen in a new tab). Be sure to open the built-in Accessibility Pane and the Design Rationale Drawer inside the app.",

    renderInteractive: function() {
        return `
        <div class="surface-sandstone rounded p-6 md:p-8">
            <div class="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E5E7EB]">
                <div>
                    <span class="font-mono-tag text-xs px-2.5 py-1 rounded bg-[#0F172A] text-[#FAF8F5] inline-block mb-2">Modular Vanilla JS • 6-Stage Architecture</span>
                    <h3 class="font-display text-xl font-bold text-[#111827]">I Do / We Do / You Do Instructional Flow</h3>
                </div>
                <a href="projects/d426-joins-activity/index.html" target="_blank" rel="noopener" class="btn-primary px-4 py-2 rounded text-xs font-semibold">
                    Open Activity Full-Screen in New Tab ↗
                </a>
            </div>

            <div class="grid md:grid-cols-3 gap-4 text-xs mb-6">
                <div class="p-4 rounded bg-white border border-[#E5E7EB]">
                    <span class="font-mono-tag text-[10px] text-slate-500 block mb-1">Stage 01 / Access & Gate</span>
                    <p class="font-display font-bold text-sm text-[#111827] mb-1.5">Prerequisite & Blind Retrieval</p>
                    <p class="text-[#4B5563] leading-relaxed">Access code verification followed by blind recall of 8 foundational join definitions (4-miss reset) and a visual table capstone.</p>
                </div>
                <div class="p-4 rounded bg-white border border-[#E5E7EB]">
                    <span class="font-mono-tag text-[10px] text-slate-500 block mb-1">Stage 02 / I Do & We Do</span>
                    <p class="font-display font-bold text-sm text-[#111827] mb-1.5">Roadmap & Socratic Practice</p>
                    <p class="text-[#4B5563] leading-relaxed">Teaches the 3-Step Decision Roadmap with hidden SQL options, visual mini-tables, and 7 practice items with diagnostic coaching.</p>
                </div>
                <div class="p-4 rounded bg-white border border-[#E5E7EB]">
                    <span class="font-mono-tag text-[10px] text-slate-500 block mb-1">Stage 03 / You Do & Review</span>
                    <p class="font-display font-bold text-sm text-[#111827] mb-1.5">Mastery Bank & Rationale</p>
                    <p class="text-[#4B5563] leading-relaxed">10-question randomized Mastery assessment (3-miss stop rule), personalized accuracy report, A11y Pane, and Design Rationale Drawer.</p>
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
            application: "A User Education Lead can adapt the blind retrieval gate, hidden-option prompt check, and Socratic hints to teach enterprise teams how to evaluate complex logic or AI outputs."
        },
        {
            role: "Product Certification & Enablement",
            application: "A Certification team can repurpose the randomized Mastery bank, 3-miss stop rule, and personalized accuracy report to validate readiness before high-stakes exams."
        }
    ]
};
// END OF FILE