const fs = require("fs");
console.log("W10-SCHED-MARKER repo=" + process.env.GITHUB_REPOSITORY + " event=" + process.env.GITHUB_EVENT_NAME + " workflow=" + process.env.GITHUB_WORKFLOW + " sha=" + process.env.GITHUB_SHA);
console.log("W10-SCHED-MARKER time=" + new Date().toISOString());
process.exit(0);
