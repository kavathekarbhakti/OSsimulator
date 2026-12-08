
/* ==========================================
   OS INSIGHT LAB
   COMPONENTS.JS
   Theory + Interactive Lab Management
========================================== */


/* ==========================================
   1. EXPERIMENT DATA
========================================== */

const experiments = {

    "system-calls": {
        title: "System Calls",
        subtitle: "How applications communicate with the OS.",
        description: "System calls allow programs to request services from the operating system.",
        objective: "Understand how applications request OS services.",
        number: "01",
        definition: "System calls are interfaces through which a user program requests services from the operating system kernel.",
        working: [
            "An application makes a request.",
            "The request is transferred to the kernel.",
            "The kernel performs the requested operation.",
            "The result is returned to the application."
        ],
        example: "When an application opens a file, it requests the operating system to access that file.",
        topics: ["Process Control", "File Management", "Device Management"]
    },

    "main-memory": {
        title: "Main Memory Management",
        subtitle: "How the OS manages RAM.",
        description: "The OS allocates and deallocates memory to processes.",
        objective: "Understand memory allocation and utilization.",
        number: "02",
        definition: "Memory management is the function of an operating system that manages primary memory and allocates memory to different processes.",
        working: [
            "The OS checks available memory.",
            "Memory is allocated to a process.",
            "The process uses the allocated memory.",
            "Memory is released when it is no longer required."
        ],
        example: "When you open a browser, the operating system allocates RAM for its execution.",
        topics: ["Memory Allocation", "Memory Deallocation", "Memory Protection"]
    },

    "file-management": {
        title: "File Management",
        subtitle: "How the OS organizes files.",
        description: "The OS manages file creation, deletion, reading and writing.",
        objective: "Understand file operations and directories.",
        number: "03",
        definition: "File management is the process of creating, storing, organizing, accessing and deleting files.",
        working: [
            "A user requests a file operation.",
            "The OS checks the file information.",
            "The requested operation is performed.",
            "The result is returned to the user."
        ],
        example: "Creating a document and saving it in a folder involves file management.",
        topics: ["File Creation", "File Access", "File Deletion"]
    },

    "process-management": {
        title: "Process Management",
        subtitle: "How the OS manages processes.",
        description: "The OS handles process creation, scheduling and termination.",
        objective: "Understand process creation and process states.",
        number: "04",
        definition: "Process management is the function of an operating system that manages the execution of processes.",
        working: [
            "A new process is created.",
            "The process enters the Ready state.",
            "The CPU executes the process.",
            "The process may wait for an event or terminate."
        ],
        example: "Running a music player and a browser simultaneously involves process management.",
        topics: ["Process Creation", "Process Scheduling", "Process Termination"]
    },

    "secondary-storage": {
        title: "Secondary Storage Management",
        subtitle: "How the OS manages permanent storage.",
        description: "The OS manages storage devices and available disk space.",
        objective: "Understand storage allocation and file deletion.",
        number: "05",
        definition: "Secondary storage management is the function of an operating system that manages data stored on devices such as hard disks and SSDs.",
        working: [
            "The OS checks available storage space.",
            "Storage blocks are allocated to files.",
            "File data is stored on the device.",
            "Deleting files releases their allocated space."
        ],
        example: "Saving a PDF on your computer occupies space on your SSD or hard disk.",
        topics: ["Storage Allocation", "Free Space Management", "Disk Management"]
    },

    "types-of-os": {
        title: "Types of Operating Systems",
        subtitle: "Explore different operating system environments.",
        description: "Different operating systems are designed for different requirements.",
        objective: "Identify and understand different operating systems.",
        number: "06",
        definition: "An operating system is system software that manages computer hardware and software resources and provides services to applications.",
        working: [
            "The OS manages system resources.",
            "It controls process execution.",
            "It manages memory and files.",
            "It provides an interface for users and applications."
        ],
        example: "Batch OS, Time-Sharing OS, Distributed OS and Real-Time OS are different types of operating systems.",
        topics: ["Batch OS", "Time-Sharing OS", "Distributed OS", "Real-Time OS"]
    }

};


/* ==========================================
   2. ELEMENT REFERENCES
========================================== */

const topicTitle = document.getElementById("topicTitle");
const topicSubtitle = document.getElementById("topicSubtitle");

const topicNav = document.getElementById("topicNav");
const theoryContent = document.getElementById("theoryContent");

const topicNumber = document.getElementById("topicNumber");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

const experimentDescription =
    document.getElementById("experimentDescription");

const learningObjective =
    document.getElementById("learningObjective");

const experimentNumber =
    document.querySelector(".experiment-number");

const simulationContent =
    document.getElementById("simulationContent");

const simulationOutput =
    document.getElementById("simulationOutput");

const learningResult =
    document.getElementById("learningResult");

const resetButton =
    document.getElementById("resetSimulation");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");


/* ==========================================
   3. PAGE MODE AND VARIABLES
========================================== */

const isTheory = document.body.dataset.mode === "theory";
const isLab = document.body.dataset.mode === "lab";

const topicIds = Object.keys(experiments);

let currentExperiment = "system-calls";


/* ==========================================
   4. THEORY SIDEBAR NAVIGATION
========================================== */

function createTheoryNavigation() {

    if (!topicNav) return;

    /*
       The LEARNING TOPICS heading already
       exists in theory.html.

       Therefore, only topic buttons are
       generated here.
    */

    topicNav.innerHTML = `

        ${topicIds.map((id, index) => `

            <button
                type="button"
                class="topic-btn ${index === 0 ? "active" : ""}"
                data-topic="${id}">

                <span>
                    ${String(index + 1).padStart(2, "0")}
                </span>

                ${experiments[id].title}

            </button>

        `).join("")}

    `;

}


/* ==========================================
   5. LOAD THEORY CONTENT
========================================== */

function loadTheory(id) {

    const topic = experiments[id];

    if (!topic || !theoryContent) return;

    theoryContent.innerHTML = `

        <div class="concept-card">

            <h3>Definition</h3>

            <p>${topic.definition}</p>

        </div>


        <div class="concept-card">

            <h3>How Does It Work?</h3>

            <ol>

                ${topic.working.map(step => `
                    <li>${step}</li>
                `).join("")}

            </ol>

        </div>


        <div class="real-life-box">

            <h3>Real-Life Example</h3>

            <p>${topic.example}</p>

        </div>


        <div class="concept-card">

            <h3>Important Topics</h3>

            <ul>

                ${topic.topics.map(item => `
                    <li>${item}</li>
                `).join("")}

            </ul>

        </div>

    `;


    const index = topicIds.indexOf(id);


    if (topicNumber) {
        topicNumber.textContent =
            "TOPIC " + topic.number;
    }


    if (progressText) {
        progressText.textContent =
            (index + 1) + " of " + topicIds.length + " topics";
    }


    if (progressBar) {
        progressBar.style.width =
            ((index + 1) / topicIds.length * 100) + "%";
    }


    if (prevBtn) {
        prevBtn.disabled = index === 0;
    }


    if (nextBtn) {
        nextBtn.disabled = index === topicIds.length - 1;
    }

}


/* ==========================================
   6. OUTPUT FUNCTIONS
========================================== */

function showOutput(message, description) {

    if (!simulationOutput) return;

    simulationOutput.innerHTML = `

        <p class="console-welcome">

            <span>OS LAB &gt;</span>

            ${message}

        </p>

        <p>${description}</p>

    `;

}


function showLearningResult(message) {

    if (!learningResult) return;

    learningResult.innerHTML = `
        <p>${message}</p>
    `;

}


/* ==========================================
   7. LOAD LAB SIMULATION
========================================== */

function loadSimulation(id) {

    if (!simulationContent) return;

    if (typeof createSimulation === "function") {
        createSimulation(id);
    }

}


/* ==========================================
   8. SELECT TOPIC / EXPERIMENT
========================================== */

function selectExperiment(id) {

    const topic = experiments[id];

    if (!topic) return;

    currentExperiment = id;


    /* UPDATE ACTIVE SIDEBAR BUTTON */

    document.querySelectorAll(".topic-btn").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.topic === id
        );

    });


    /* UPDATE PAGE TITLE */

    if (topicTitle) {
        topicTitle.textContent = topic.title;
    }


    if (topicSubtitle) {
        topicSubtitle.textContent = topic.subtitle;
    }


    /* THEORY PAGE */

    if (isTheory) {
        loadTheory(id);
    }


    /* INTERACTIVE LAB PAGE */

    if (isLab) {

        if (experimentDescription) {
            experimentDescription.textContent =
                topic.description;
        }


        if (learningObjective) {
            learningObjective.textContent =
                topic.objective;
        }


        if (experimentNumber) {
            experimentNumber.textContent =
                "EXPERIMENT " + topic.number;
        }


        loadSimulation(id);


        showOutput(
            topic.title + " experiment selected.",
            "Choose an activity to begin."
        );

    }

}


/* ==========================================
   9. PREVIOUS TOPIC BUTTON
========================================== */

if (prevBtn) {

    prevBtn.addEventListener("click", () => {

        const index = topicIds.indexOf(currentExperiment);

        if (index > 0) {

            selectExperiment(
                topicIds[index - 1]
            );

        }

    });

}


/* ==========================================
   10. NEXT TOPIC BUTTON
========================================== */

if (nextBtn) {

    nextBtn.addEventListener("click", () => {

        const index = topicIds.indexOf(currentExperiment);

        if (index < topicIds.length - 1) {

            selectExperiment(
                topicIds[index + 1]
            );

        }

    });

}


/* ==========================================
   11. SIDEBAR CLICK HANDLING
========================================== */

if (topicNav) {

    topicNav.addEventListener("click", event => {

        const button = event.target.closest("[data-topic]");

        if (button && topicNav.contains(button)) {

            selectExperiment(button.dataset.topic);

        }

    });

}


/* ==========================================
   12. LAB SIDEBAR CLICK HANDLING
========================================== */

/*
   Lab sidebar buttons already exist in HTML.
   Theory buttons are generated dynamically
   and handled by the delegated listener above.
*/

if (isLab) {

    document.querySelectorAll(".topic-btn[data-topic]").forEach(button => {

        button.addEventListener("click", () => {

            selectExperiment(button.dataset.topic);

        });

    });

}


/* ==========================================
   13. RESET EXPERIMENT
========================================== */

function resetExperiment() {

    if (!isLab) return;

    loadSimulation(currentExperiment);


    showOutput(
        "Simulation reset.",
        "The experiment is back to its initial state."
    );


    showLearningResult(
        "Try the experiment again and observe how the system works."
    );

}


if (resetButton) {

    resetButton.addEventListener("click", resetExperiment);

}


/* ==========================================
   14. INITIALIZATION
========================================== */

function initializeComponents() {

    if (isTheory) {

        createTheoryNavigation();

    }


    if (isTheory || isLab) {

        selectExperiment("system-calls");

    }

}


/*
   Wait until all scripts have loaded.

   This allows simulations.js to define
   createSimulation before the lab starts.
*/

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeComponents
    );

} else {

    initializeComponents();

}


/* ==========================================
   15. GLOBAL API FOR SIMULATIONS.JS
========================================== */

window.OSLab = {

    experiments,

    getCurrentExperiment: () => currentExperiment,

    showOutput,

    showLearningResult,

    resetExperiment,

    selectExperiment

};
