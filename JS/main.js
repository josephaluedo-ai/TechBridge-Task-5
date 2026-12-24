 // 1. VARIABLES
let currentTrack = "";
// 2. ARRAYS AND 3. OBJECTS
const tracks = {
    data: {
        title: "Official Data Analytics Track",
        description: "TechBridge runs a 30-day internship program consisting of 8 practical tasks.",

        tasks: [
            {
                title: "Task 1 — Data Cleaning Basics",
                description: "Day 1 - Clean a messy dataset using Google Sheets or Excel. Identify and fix duplicate rows, blank cells, inconsistent formatting, and incorrect data types.",
                difficulty: "Difficulty - Beginner",
            },
            {
                title: "Task 2 — Formulas & Pivot Tables",
                description: "Day: 4 - Use spreadsheet formulas and Pivot Tables to answer questions and extract useful insights from a dataset.",
                difficulty: "Difficulty - Beginner",
            },
            {
                title: "Task 3 — Data Visualization",
                description: "Day: 8 - Create charts and a simple dashboard that communicate useful insights from a dataset.",
                difficulty: "Difficulty: Beginner → Intermediate",
            },
            {
                title: "Task 4 — Introduction to SQL",
                description: "Day: 11 - Practice basic SQL queries and use them to answer real-world questions about data.",
                difficulty: "Difficulty: Beginner → Intermediate",
            },
            {
                title: "Task 5 — SQL Joins & Aggregations",
                description: "Day: 15 - Use JOIN, GROUP BY and aggregate functions such as COUNT, SUM and AVG to analyze information across multiple tables.",
                difficulty: "Difficulty: Intermediate",
            },
            {
                title: "Task 6 — Lookup Functions & Data Wrangling",
                description: "Day: 19 - Use VLOOKUP or XLOOKUP to combine related datasets and handle data mismatches.",
                difficulty: "Difficulty: Intermediate",
            },
            {
                title: "Task 7 — Mini Analysis Project",
                description: "Day: 22 - Complete a small end-to-end analysis involving data cleaning, formulas, Pivot Tables, charts and recommendations.",
                difficulty: "Difficulty: Intermediate",
            },
            {
                title: "Task 8 — Capstone Project",
                description: "Day: 26 - Complete a larger project combining spreadsheet analysis and SQL using at least two related tables.",
                difficulty: "Difficulty: Intermediate",
            },
        ]
    },
    web: {
        title: "Official Web Development Track",
        description: "TechBridge runs a 30-day internship program consisting of 8 practical tasks.",
        tasks: [
            {
                title: "Task 1 — Build the TechBridge Homepage",
                description: "Day: 1 - Create the first version of the TechBridge website using HTML and CSS.",
                difficulty: "Difficulty: Beginner",
            },
            {
                title: "Task 2 — Build the TechBridge Programs Experience",
                description: "Day: 4 - Create a Programs experience presenting TechBridge's available learning programs.",
                difficulty: "Difficulty: Beginner",
            },
            {
                title: "Task 3 — Build the Internship Tasks Experience",
                description: "Day: 8 - Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey.",
                difficulty: "Difficulty: Beginner → Intermediate",
            },
            {
                title: "Task 4 — Build an Interactive Internship Roadmap",
                description: "Day: 11 - Use JavaScript to allow visitors to switch between the Data Analytics and Web Development internship tracks.",
                difficulty: "Difficulty: Beginner → Intermediate",
            },
            {
                title: "Task 5 — Build the Intern Registration Experience",
                description: "Day: 15 - Create a professional registration and onboarding interface for TechBridge interns.",
                difficulty: "Difficulty: Intermediate",
            },
             {
                title: "Task 6 — Build the Task Submission System",
                description: "Day: 19 - Create an interface through which interns can prepare and submit their task work.",
                difficulty: "Difficulty: Intermediate",
            },
             {
                title: "Task 7 — Build the Intern Dashboard",
                description: "Day: 22 - Create a dashboard where an intern can view their profile, progress, tasks and submissions.",
                difficulty: "Difficulty: Intermediate",
            },
             {
                title: "Task 8 — Build the Complete TechBridge Internship Platform",
                description: "Day: 26 - Combine the different components created during the internship into a complete TechBridge platform.",
                difficulty: "Difficulty: Intermediate",
            },
        ]
    }
};
// 4. FUNCTION TO DISPLAY A SELECTED TRACK
function displayTrack(trackName) {
    currentTrack = trackName;
    const selectedTrack = tracks[trackName];
    // 5. CONDITIONAL LOGIC
    if (!selectedTrack) {
        return;
    }
    // 6. DOM MANIPULATION
    document.getElementById("trackTitle").textContent =
        selectedTrack.title;
    document.getElementById("trackDescription").textContent =
        selectedTrack.description;
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    // Display individual tasks
    selectedTrack.tasks.forEach(function(task, index) {
        const taskCard = document.createElement("div");
        taskCard.className = "task-card";
        taskCard.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description}</p>
             <p>${task.difficulty}</p>
          
             
        `;
        taskList.appendChild(taskCard);
    });
    // Hide track selection
    document.getElementById("trackSelection")
        .classList.add("hidden");
    // Show selected track information
    document.getElementById("trackContent")
        .classList.remove("hidden");
}
// 7. EVENT LISTENERS
// Select either of the two tracks
const trackButtons = document.querySelectorAll(".track-btn");
trackButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedTrack = button.dataset.track;
        displayTrack(selectedTrack);
    });
});
// SWITCH BETWEEN THE TWO TRACKS
document.getElementById("switchTrack")
    .addEventListener("click", function() {
        if (currentTrack === "data") {
            displayTrack("web");
        } else if (currentTrack === "web") {
            displayTrack("data");
        }
    });
// OK, CLOSE BUTTON
document.getElementById("closeTrack")
    .addEventListener("click", function() {
        document.getElementById("trackContent")
            .classList.add("hidden");
        document.getElementById("trackSelection")
            .classList.remove("hidden");
        currentTrack = "";
    }); 


       
