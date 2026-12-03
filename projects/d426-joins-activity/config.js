// config.js
// Central configuration for D426 Joins Walkthrough

const APP_CONFIG = {
  courseCode: "D426",
  cohortTitle: "Understanding & Answering Joins Questions",

  // Demo Mode Indicator (Set to false when deploying live to WGU students)
  isDemoVersion: true,
  demoBadgeText: "Portfolio Demo",

  // Prerequisite Panopto Mini-Cohort
  panoptoUrl: "https://wgu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=2462ca23-7d1a-40e5-818a-b386014ea956",
  videoCode: "ALIASES",

  // 10 Rotating Course Instructor Access Codes (case-insensitive)
  instructorCodes: [
    "JOINPRO1",
    "JOINCLUE2",
    "SQLPATH3",
    "TABLEKEY4",
    "SYNTAX5",
    "LOGIC6",
    "D426JOIN7",
    "MASTER8",
    "QUERY9",
    "VENN10"
  ],

  // Gate & Mastery Rules
  definitionPassTarget: 8,   // Must answer 8 definition questions correctly
  definitionMaxStrikes: 4,   // Resets on 4th miss
  capstonePenaltyCount: 2,   // Extra definition questions served if Visual Capstone is missed
  masteryPassTarget: 3,      // Must score at least 3/5 on final Mastery phase

  // Completion Survey / MS Form Settings
  msFormUrl: "",             // Paste your live MS Form URL here later; if blank, uses the built-in portfolio survey
  builtInSurveyMode: true    // Displays interactive built-in recap & feedback survey on completion
};