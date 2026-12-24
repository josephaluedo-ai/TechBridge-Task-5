 /*---------- CHALLENGE HUB PAGE JS ---------- */

// 1. CHALLENGE DATA
const challenges = [
    {
        id: 1,
        title: "Sales Analysis",
        track: "Data Analysis",
        difficulty: "Beginner",
        description: "you will learn how to examine sales records, identify profitable products, understand sales trends, and help businesses make better decisions.",
        outcome: "At the end of these challenges, you will have practical experience and improved analytical thinking.",
        objective: "The objective of this challenge is to help interns analyse company sales data, identify sales trends, compare monthly performance, and present meaningful business insights through an interactive dashboard.",
        skills: ["Data cleaning", "Data organization"],
        tools: ["Microsoft Excel", "Google Sheets"],
        produce: "the intern must submit cleaned and organized sales dataset an the end.",
        time: "2 – 3 days",
        result: "By the end of this challenge, the intern should have developed a professional sales dashboard that clearly presents the company's monthly sales performance."
    },
    {
        id: 2,
        title: "Customer Analysis",
        track: "Data Analysis",
        difficulty: "Beginner",
        description: "You will develop the ability to understand customer behaviour, identify customer needs, and discover ways businesses can improve customer satisfaction and retention.",
        outcome: "At the end of these challenges, you will have practical experience and problem-solving skills.",
        objective: "The objective of this challenge is to help interns analyse company sales data, identify sales trends, compare monthly performance, and present meaningful business insights through an interactive dashboard.",
        skills: ["Basic data analysis.", "Data interpretation."],
        tools: ["Google Sheets.", "Power BI."],
        produce: "A dashboard displaying monthly sales performance.",
        time: "2 – 3 days",
        result: "The dashboard should help users understand sales trends and identify top-performing products."
    },
    {
        id: 3,
        title: "Business Dashboard Development",
        track: "Data Analysis",
        difficulty: "Intermediate",
        description: "You will learn how to transform complex information into clear charts, graphs, and visual reports that help organisations monitor their performance and make informed decisions.",
        outcome: "At the end of these challenges, you will have practical experience and projects to showcase in your professional portfolio.",
        objective: "The objective of this challenge is to help interns analyse company sales data, identify sales trends, compare monthly performance, and present meaningful business insights through an interactive dashboard.",
        skills: ["Chart and dashboard creation.", "Problem-solving and critical thinking."],
        tools: ["Tableau.", "Microsoft PowerPoint (for presenting findings)."],
        produce: "Charts showing sales trends.",
        time: "2 – 3 days",
        result: "The dashboard should help users understand compare monthly results and make informed business decisions."
    },
    {
        id: 4,
        title: "Landing Page Development",
        track: "Web Development",
        difficulty: "Beginner",
        description: "You will learn how to create engaging webpages that introduce businesses, promote products, and attract visitors.",
        outcome: "At the end of these challenges, you will have practical experience in HTML, CSS, and JavaScript.",
        objective: "The objective of this challenge is to help interns develop practical website development skills by designing website.",
        skills: ["HTML5: Creating and structuring webpage content.", "CSS3: Styling webpages, layouts, colours, and typography."],
        tools: ["Visual Studio Code", "Web browser"],
        produce: "At the end of each challenge, interns should submit a working website or web development project: such as, a responsive business landing page and personal portfolio website.",
        time: "3 – 5 days",
        result: "By the end of the challenge, interns should be able to independently design, develop, and present a functional website."
    },
    {
        id: 5,
        title: "Contact Form Development",
        track: "Web Development",
        difficulty: "Intermediate",
        description: "You will learn how to create interactive forms that allow website visitors to communicate, submit enquiries, and connect with businesses.",
        outcome: "At the end of these challenges, you will have practical experience in HTML, CSS, and JavaScript, improved problem-solving abilities, and completed projects to showcase in your professional portfolio.",
        objective: "The objective of this challenge is to help interns develop practical website development skills by designing and building functional, attractive, and responsive websites. Interns will learn how to structure webpages, create appealing designs, add interactive features, and develop websites that work across different screen sizes.",
        skills: ["Git and GitHub: Managing and sharing project code.", "Creativity: Developing attractive and user-friendly interfaces."],
        tools: ["GitHub", "Vercle"],
        produce: "At the end of each challenge, interns should submit a working website or web development project: such as, a functional contact form and an interactive JavaScript application.",
        time: "3 – 5 days",
        result: "By the end of the challenge, interns should be able to independently and confidently manage their project files using GitHub."
    },
    {
        id: 6,
        title: "Portfolio Website Creation",
        track: "Web Development",
        difficulty: "Beginner",
        description: "You will understand how to showcase your skills, projects, achievements, and professional experience online.",
        outcome: "At the end of these challenges, you will have practical experience in HTML, CSS, and JavaScript and improved problem-solving abilities.",
        objective: "The objective of this challenge is to help interns develop responsive websites. Interns will learn how to structure webpages, create appealing designs, and develop websites that work across different screen sizes.",
        skills: ["Responsive Design: Making websites suitable for mobile phones, tablets, and desktops.", "JavaScript: Adding interactive and functional features."],
        tools: ["Visual Studio Code", "Google Drive"],
        produce: "At the end of each challenge, interns should submit a working website or web development project: such as, a website with working navigation buttons and a responsive website with attractive layouts.",
        time: "3 – 5 days",
        result: "They should demonstrate an understanding of HTML, CSS, and JavaScript, create responsive webpage layouts and implement interactive features."
    }
];
// 2. SELECT HTML ELEMENTS
const challengeGrid = document.getElementById("challengeGrid");
const trackFilter = document.getElementById("trackFilter");
const difficultyFilter = document.getElementById("difficultyFilter");
const modal = document.getElementById("challengeModal");
const closeModal = document.getElementById("closeModal");
// 3. DISPLAY CHALLENGES
function displayChallenges() {
    const selectedTrack = trackFilter.value;
    const selectedDifficulty = difficultyFilter.value;
    // Filter challenges based on both selections
    const filteredChallenges = challenges.filter(challenge => {
        const trackMatch =
            selectedTrack === "All" ||
            challenge.track === selectedTrack;
        const difficultyMatch =
            selectedDifficulty === "All" ||
            challenge.difficulty === selectedDifficulty;
        return trackMatch && difficultyMatch;
    });
    challengeGrid.innerHTML = "";
    // Display message if no challenge matches
    if (filteredChallenges.length === 0) {
        challengeGrid.innerHTML =
            `<div class="no-results">
                <h3>No Challenges Found</h3>
                <p>Try selecting a different track or difficulty level.</p>
            </div>`;
        return;
    }
    // Create challenge cards
    filteredChallenges.forEach(challenge => {
        const card = document.createElement("div");
        card.className = "challenge-card";
        card.innerHTML = `
            <span class="track">${challenge.track}</span>
            <h3>${challenge.title}</h3>
            <span class="difficulty ${challenge.difficulty}">
                Difficulty: ${challenge.difficulty}
            </span>
            <p>${challenge.description}</p>
            <div class="outcome">
                <strong>What You Will Gain:</strong><br>
                ${challenge.outcome}
            </div>
            <button class="view-btn"
                data-id="${challenge.id}">
                View Challenge
            </button>
        `;
        challengeGrid.appendChild(card);
    });
}
// 4. VIEW MORE INFORMATION IN MODAL
function viewChallenge(id) {
    const challenge = challenges.find(item => item.id === id);
    if (!challenge) return;
    document.getElementById("modalTitle").textContent =
        challenge.title;
    document.getElementById("modalTrack").textContent =
        challenge.track + " | " + challenge.difficulty;
    document.getElementById("modalObjective").textContent =
        challenge.objective;
    document.getElementById("modalProduce").textContent =
        challenge.produce;
    document.getElementById("modalTime").textContent =
        challenge.time;
    document.getElementById("modalResult").textContent =
        challenge.result;
    // Display skills
    document.getElementById("modalSkills").innerHTML =
        challenge.skills.map(skill =>
            `<li>${skill}</li>`
        ).join("");
    // Display tools
    document.getElementById("modalTools").innerHTML =
        challenge.tools.map(tool =>
            `<li>${tool}</li>`
        ).join("");
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeModal.focus();
}
// 5. HANDLE VIEW CHALLENGE BUTTONS
challengeGrid.addEventListener("click", function(event) {
    const button = event.target.closest(".view-btn");
    if (button) {
        const challengeId = Number(button.dataset.id);
        viewChallenge(challengeId);
    }
});
// 6. CLOSE MODAL
function hideModal() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}
// Close using the close button
closeModal.addEventListener("click", hideModal);
// Close when clicking outside the popup
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        hideModal();
    }
});
// Close using Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && modal.classList.contains("show")) {
        hideModal();
    }
});
// 7. FILTER EVENT LISTENERS
trackFilter.addEventListener("change", displayChallenges);
difficultyFilter.addEventListener("change", displayChallenges);
// 8. SHOW ALL CHALLENGES WHEN PAGE LOADS
displayChallenges();