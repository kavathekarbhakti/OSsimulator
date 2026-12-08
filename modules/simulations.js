
/* =====================================================
   OS INSIGHT LAB
   SIMULATIONS.JS
   Six interactive Operating System experiments
===================================================== */


/* 1. COMMON UTILITIES */

const lab = document.getElementById("simulationContent");

let activeSimulation = null;
let simulationState = {};


function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


function output(message, description) {
    if (window.OSLab) {
        window.OSLab.showOutput(
            escapeHTML(message),
            escapeHTML(description)
        );
    }
}


function result(message) {
    if (window.OSLab) {
        window.OSLab.showLearningResult(
            escapeHTML(message)
        );
    }
}


function setHTML(content) {
    if (lab) {
        lab.innerHTML = content;
    }
}


function heading(title, description) {
    return `
        <div class="simulation-card">
            <h3>${title}</h3>
            <p>${description}</p>
        </div>
    `;
}


function actionButton(action, text) {
    return `
        <button type="button"
                class="action-btn"
                data-action="${action}">
            ${text}
        </button>
    `;
}


/* =====================================================
   2. SYSTEM CALLS SIMULATION
===================================================== */

function systemCallsSimulation() {

    setHTML(`

        ${heading(
            "System Call Interface",
            "Select an operation to see how an application requests a service from the OS."
        )}

        <div class="simulation-grid">

            <div class="simulation-step" id="userLayer">
                <h4>01</h4>
                <strong>User Application</strong>
                <p>Program requests a service</p>
            </div>

            <div class="simulation-step" id="kernelLayer">
                <h4>02</h4>
                <strong>Kernel</strong>
                <p>OS processes the request</p>
            </div>

            <div class="simulation-step" id="serviceLayer">
                <h4>03</h4>
                <strong>OS Service</strong>
                <p>Operation is performed</p>
            </div>

            <div class="simulation-step" id="returnLayer">
                <h4>04</h4>
                <strong>Result</strong>
                <p>Response returned</p>
            </div>

        </div>

        <div class="simulation-card" style="margin-top:20px">

            <h3>Choose a System Call</h3>

            <p>What should the application request?</p>

            <div class="simulation-controls">

                ${actionButton("sys-read", "Read File")}

                ${actionButton("sys-write", "Write File")}

                ${actionButton("sys-create", "Create Process")}

            </div>

        </div>

        <div id="sysExplanation" class="simulation-card"
             style="margin-top:20px">

            <strong>Waiting for your request...</strong>

            <p>Select any system call to begin.</p>

        </div>

    `);

}


function executeSystemCall(action) {

    const operations = {

        "sys-read": {
            name: "Read File",
            call: "read()",
            service: "File data is retrieved.",
            explanation:
                "The application requests the OS to read data from a file. The kernel checks the request and provides the requested data."
        },

        "sys-write": {
            name: "Write File",
            call: "write()",
            service: "File data is updated.",
            explanation:
                "The application requests the OS to write data into a file. The kernel handles the file operation and returns its status."
        },

        "sys-create": {
            name: "Create Process",
            call: "fork()",
            service: "A new process is created.",
            explanation:
                "The application requests process creation. The OS creates a new process and manages its execution."
        }

    };

    const operation = operations[action];

    if (!operation) return;

    document.querySelectorAll(".simulation-step").forEach(step => {
        step.classList.remove("active", "completed");
    });

    const explanation = document.getElementById("sysExplanation");

    const stages = [
        "userLayer",
        "kernelLayer",
        "serviceLayer",
        "returnLayer"
    ];

    stages.forEach(id => {
        const element = document.getElementById(id);

        if (element) {
            element.classList.add("completed");
        }
    });

    const user = document.getElementById("userLayer");
    if (user) user.classList.add("active");

    if (explanation) {
        explanation.innerHTML = `
            <h3>${escapeHTML(operation.name)}</h3>
            <p><strong>System Call:</strong>
            ${escapeHTML(operation.call)}</p>
            <p>${escapeHTML(operation.explanation)}</p>
            <p><strong>Result:</strong>
            ${escapeHTML(operation.service)}</p>
        `;
    }

    output(
        operation.call + " executed.",
        operation.service
    );

    result(
        "You learned that system calls provide an interface between user applications and OS services."
    );

}


/* =====================================================
   3. MAIN MEMORY MANAGEMENT SIMULATION
===================================================== */

function memorySimulation() {

    simulationState = {
        blocks: Array(8).fill(null),
        nextProcess: 1
    };

    renderMemory();

}


function renderMemory() {

    const blocks = simulationState.blocks;

    let used = blocks.filter(block => block !== null).length;

    let free = blocks.length - used;

    setHTML(`

        ${heading(
            "Memory Allocation",
            "Each memory block represents 10 MB of RAM. Allocate or release memory and observe the changes."
        )}

        <div class="simulation-card" style="margin-top:15px">

            <h3>Memory Status</h3>

            <div class="simulation-grid">

                <div class="simulation-step">
                    <strong>${used * 10} MB</strong>
                    <p>Used Memory</p>
                </div>

                <div class="simulation-step">
                    <strong>${free * 10} MB</strong>
                    <p>Free Memory</p>
                </div>

            </div>

            <div style="margin-top:20px">

                <div style="
                    display:grid;
                    grid-template-columns:repeat(4,minmax(0,1fr));
                    gap:10px;
                ">

                    ${blocks.map((block, index) => `

                        <div class="simulation-step ${
                            block ? "completed" : ""
                        }">

                            <strong>Block ${index + 1}</strong>

                            <p>${block
                                ? escapeHTML(block)
                                : "FREE"
                            }</p>

                            <small>10 MB</small>

                        </div>

                    `).join("")}

                </div>

            </div>

        </div>

        <div class="simulation-card" style="margin-top:20px">

            <h3>Allocate Memory</h3>

            <p>Select the amount of memory required.</p>

            <div class="simulation-controls">

                ${actionButton("allocate-20", "Allocate 20 MB")}

                ${actionButton("allocate-30", "Allocate 30 MB")}

                ${actionButton("allocate-10", "Allocate 10 MB")}

            </div>

            <div style="margin-top:20px">

                ${actionButton("release-memory", "Release First Process")}

            </div>

        </div>

    `);

}


function allocateMemory(amount) {

    const blocks = simulationState.blocks;

    let requiredBlocks = amount / 10;

    let start = -1;

    // First Fit allocation

    for (let i = 0; i <= blocks.length - requiredBlocks; i++) {

        let available = true;

        for (let j = 0; j < requiredBlocks; j++) {
            if (blocks[i + j] !== null) {
                available = false;
                break;
            }
        }

        if (available) {
            start = i;
            break;
        }

    }

    if (start === -1) {

        output(
            "Memory allocation failed.",
            "No sufficient contiguous free memory blocks were found."
        );

        result(
            "Memory allocation requires sufficient contiguous free blocks for this experiment."
        );

        return;
    }

    const processName = "P" + simulationState.nextProcess++;

    for (let i = 0; i < requiredBlocks; i++) {
        blocks[start + i] = processName;
    }

    renderMemory();

    output(
        processName + " allocated " + amount + " MB.",
        "Memory was allocated using the First Fit method."
    );

    result(
        "The operating system searches for suitable free memory blocks and allocates them to a process."
    );

}


function releaseMemory() {

    const blocks = simulationState.blocks;

    const processName = blocks.find(block => block !== null);

    if (!processName) {

        output(
            "No allocated memory found.",
            "Allocate memory before trying to release it."
        );

        return;
    }

    blocks.forEach((block, index) => {

        if (block === processName) {
            blocks[index] = null;
        }

    });

    renderMemory();

    output(
        processName + " memory released.",
        "The allocated blocks are now available for other processes."
    );

    result(
        "Memory deallocation releases previously occupied memory so that other processes can use it."
    );

}


/* =====================================================
   4. FILE MANAGEMENT SIMULATION
===================================================== */

function fileManagementSimulation() {

    simulationState = {
        files: {}
    };

    renderFiles();

}


function renderFiles() {

    const files = simulationState.files;

    const fileNames = Object.keys(files);

    setHTML(`

        ${heading(
            "File Management System",
            "Perform basic file operations and observe how a file system responds."
        )}

        <div class="simulation-card" style="margin-top:15px">

            <h3>File Explorer</h3>

            <div class="simulation-table">

                <table class="simulation-table">

                    <thead>
                        <tr>
                            <th>File Name</th>
                            <th>Content</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>

                        ${fileNames.length === 0
                            ? `
                                <tr>
                                    <td colspan="3">
                                        No files available
                                    </td>
                                </tr>
                            `
                            : fileNames.map(name => `
                                <tr>
                                    <td>${escapeHTML(name)}</td>
                                    <td>${escapeHTML(files[name])}</td>
                                    <td>Available</td>
                                </tr>
                            `).join("")
                        }

                    </tbody>

                </table>

            </div>

        </div>

        <div class="simulation-card" style="margin-top:20px">

            <h3>File Operations</h3>

            <label for="fileName">File Name</label>

            <input id="fileName"
                   type="text"
                   placeholder="example.txt"
                   maxlength="40">

            <label for="fileContent" style="margin-top:15px">
                File Content
            </label>

            <input id="fileContent"
                   type="text"
                   placeholder="Enter file content"
                   maxlength="150">

            <div class="simulation-controls"
                 style="margin-top:20px">

                ${actionButton("file-create", "Create File")}

                ${actionButton("file-read", "Read File")}

                ${actionButton("file-write", "Write File")}

                ${actionButton("file-delete", "Delete File")}

            </div>

        </div>

    `);

}


function getFileInputs() {

    const name = document.getElementById("fileName")?.value.trim();

    const content =
        document.getElementById("fileContent")?.value.trim();

    return { name, content };

}


function performFileOperation(action) {

    const { name, content } = getFileInputs();

    if (!name) {

        output(
            "File name required.",
            "Enter a file name before performing an operation."
        );

        return;
    }

    const files = simulationState.files;

    switch (action) {

        case "file-create":

            if (Object.prototype.hasOwnProperty.call(files, name)) {

                output("File already exists.", name);
                return;

            }

            files[name] = "";

            renderFiles();

            output(
                "File created successfully.",
                name + " has been added to the file system."
            );

            result(
                "The create operation adds a new file to the file system."
            );

            break;


        case "file-read":

            if (!Object.prototype.hasOwnProperty.call(files, name)) {

                output("File not found.", name);
                return;

            }

            output(
                "Reading file: " + name,
                "Content: " + (files[name] || "(Empty file)")
            );

            result(
                "The read operation retrieves the contents of an existing file."
            );

            break;


        case "file-write":

            if (!Object.prototype.hasOwnProperty.call(files, name)) {

                output("File not found.", "Create the file first.");
                return;

            }

            if (!content) {

                output(
                    "Content required.",
                    "Enter some content before writing to the file."
                );

                return;
            }

            files[name] = content;

            renderFiles();

            output(
                "File updated successfully.",
                "New content has been saved in " + name
            );

            result(
                "The write operation modifies or stores data inside an existing file."
            );

            break;


        case "file-delete":

            if (!Object.prototype.hasOwnProperty.call(files, name)) {

                output("File not found.", name);
                return;

            }

            delete files[name];

            renderFiles();

            output(
                "File deleted successfully.",
                name + " has been removed from the file system."
            );

            result(
                "The delete operation removes a file from the file system."
            );

            break;

    }

}


/* =====================================================
   5. PROCESS MANAGEMENT SIMULATION
===================================================== */

function processSimulation() {

    simulationState = {
        processes: [],
        nextId: 1
    };

    renderProcesses();

}


function renderProcesses() {

    const processes = simulationState.processes;

    setHTML(`

        ${heading(
            "Process Management",
            "Create processes and change their states to understand how the OS manages execution."
        )}

        <div class="simulation-card" style="margin-top:15px">

            <h3>Process Table</h3>

            <table class="simulation-table">

                <thead>
                    <tr>
                        <th>Process ID</th>
                        <th>Process Name</th>
                        <th>State</th>
                    </tr>
                </thead>

                <tbody>

                    ${processes.length === 0
                        ? `
                            <tr>
                                <td colspan="3">
                                    No processes created
                                </td>
                            </tr>
                        `
                        : processes.map(process => `
                            <tr>
                                <td>${process.id}</td>
                                <td>${escapeHTML(process.name)}</td>
                                <td>${escapeHTML(process.state)}</td>
                            </tr>
                        `).join("")
                    }

                </tbody>

            </table>

        </div>

        <div class="simulation-card" style="margin-top:20px">

            <h3>Process Controls</h3>

            <div class="simulation-controls">

                ${actionButton("process-create", "Create Process")}

                ${actionButton("process-run", "Run Process")}

                ${actionButton("process-block", "Block Process")}

                ${actionButton("process-resume", "Resume Process")}

                ${actionButton("process-terminate", "Terminate Process")}

            </div>

        </div>

        <div class="simulation-card" style="margin-top:20px">

            <h3>Process States</h3>

            <div class="simulation-grid">

                <div class="simulation-step">
                    <strong>New</strong>
                    <p>Process is created</p>
                </div>

                <div class="simulation-step">
                    <strong>Ready</strong>
                    <p>Waiting for CPU</p>
                </div>

                <div class="simulation-step">
                    <strong>Running</strong>
                    <p>Using CPU</p>
                </div>

                <div class="simulation-step">
                    <strong>Blocked</strong>
                    <p>Waiting for an event</p>
                </div>

            </div>

        </div>

    `);

}


function performProcessOperation(action) {

    const processes = simulationState.processes;

    let process;

    switch (action) {

        case "process-create":

            process = {
                id: simulationState.nextId++,
                name: "Process " + simulationState.nextId,
                state: "Ready"
            };

            processes.push(process);

            output(
                "Process P" + process.id + " created.",
                "The process has entered the Ready state."
            );

            break;


        case "process-run":

            process = processes.find(p => p.state === "Ready");

            if (!process) {

                output(
                    "No ready process found.",
                    "Create a process or resume a blocked process first."
                );

                return;
            }

            process.state = "Running";

            output(
                "Process P" + process.id + " is running.",
                "The CPU is executing this process."
            );

            break;


        case "process-block":

            process = processes.find(p => p.state === "Running");

            if (!process) {

                output(
                    "No running process found.",
                    "Run a process before blocking it."
                );

                return;
            }

            process.state = "Blocked";

            output(
                "Process P" + process.id + " is blocked.",
                "The process is waiting for an event or I/O operation."
            );

            break;


        case "process-resume":

            process = processes.find(p => p.state === "Blocked");

            if (!process) {

                output(
                    "No blocked process found.",
                    "There are no blocked processes to resume."
                );

                return;
            }

            process.state = "Ready";

            output(
                "Process P" + process.id + " resumed.",
                "The process has returned to the Ready state."
            );

            break;


        case "process-terminate":

            process = processes.find(p =>
                p.state === "Running" || p.state === "Ready"
            );

            if (!process) {

                output(
                    "No terminable process found.",
                    "Create or run a process first."
                );

                return;
            }

            process.state = "Terminated";

            output(
                "Process P" + process.id + " terminated.",
                "The process has finished its execution."
            );

            break;

    }

    renderProcesses();

    result(
        "A process changes states during its life cycle. The operating system manages these transitions."
    );

}


/* =====================================================
   6. SECONDARY STORAGE MANAGEMENT
   SIMPLE FILE STORAGE SIMULATION
===================================================== */

function diskSimulation() {

    simulationState = {
        blocks: Array(12).fill(null),
        files: []
    };

    renderDisk();
}


function renderDisk() {

    const blocks = simulationState.blocks;
    const files = simulationState.files;

    const used = blocks.filter(block => block !== null).length;
    const free = blocks.length - used;

    setHTML(`

        ${heading(
            "Secondary Storage Management",
            "Store and delete files to understand how the operating system manages disk space."
        )}

        <div class="simulation-card" style="margin-top:15px">

            <h3>Storage Status</h3>

            <div class="simulation-grid" style="margin-top:15px">

                <div class="simulation-step">
                    <strong>${used * 10} MB</strong>
                    <p>Used Storage</p>
                </div>

                <div class="simulation-step">
                    <strong>${free * 10} MB</strong>
                    <p>Free Storage</p>
                </div>

                <div class="simulation-step">
                    <strong>120 MB</strong>
                    <p>Total Storage</p>
                </div>

            </div>

        </div>

        <div class="simulation-card" style="margin-top:20px">

            <h3>Disk Visualization</h3>

            <p>Each block represents 10 MB of storage.</p>

            <div class="storage-legend">

                <span>
                    <i class="storage-dot occupied"></i>
                    Occupied
                </span>

                <span>
                    <i class="storage-dot free"></i>
                    Free
                </span>

            </div>

            <div class="storage-blocks">

                ${blocks.map((file, index) => `

                    <div class="storage-block ${file ? "occupied" : ""}">

                        <strong>Block ${index + 1}</strong>

                        <small>
                            ${file ? escapeHTML(file) : "FREE"}
                        </small>

                        <small>10 MB</small>

                    </div>

                `).join("")}

            </div>

        </div>

        <div class="simulation-card" style="margin-top:20px">

            <h3>Store a File</h3>

            <label for="storageFileName">File Name</label>

            <input
                type="text"
                id="storageFileName"
                placeholder="Example: Notes.pdf"
                maxlength="25"
            >

            <label for="storageFileSize" style="margin-top:15px">
                File Size
            </label>

            <select id="storageFileSize" style="width:100%">

                <option value="10">10 MB</option>
                <option value="20">20 MB</option>
                <option value="30">30 MB</option>
                <option value="40">40 MB</option>

            </select>

            <div class="simulation-controls" style="margin-top:20px">

                ${actionButton("storage-store", "Store File")}

            </div>

        </div>

        <div class="simulation-card" style="margin-top:20px">

            <h3>Stored Files</h3>

            ${files.length === 0
                ? `<p>No files stored yet.</p>`
                : `
                    <table class="simulation-table">

                        <thead>
                            <tr>
                                <th>File Name</th>
                                <th>Size</th>
                            </tr>
                        </thead>

                        <tbody>

                            ${files.map(file => `
                                <tr>
                                    <td>${escapeHTML(file.name)}</td>
                                    <td>${file.size} MB</td>
                                </tr>
                            `).join("")}

                        </tbody>

                    </table>
                `
            }

            <label for="storageDeleteFile" style="margin-top:20px">
                Select File to Delete
            </label>

            <select id="storageDeleteFile" style="width:100%">

                <option value="">Select a file</option>

                ${files.map(file => `
                    <option value="${escapeHTML(file.name)}">
                        ${escapeHTML(file.name)}
                    </option>
                `).join("")}

            </select>

            <div class="simulation-controls" style="margin-top:20px">

                ${actionButton("storage-delete", "Delete File")}

            </div>

        </div>

    `);

}


/* STORE FILE */

function storeStorageFile() {

    const nameInput = document.getElementById("storageFileName");
    const sizeInput = document.getElementById("storageFileSize");

    const name = nameInput.value.trim();
    const size = Number(sizeInput.value);

    if (!name) {

        output(
            "File name required.",
            "Enter a name before storing the file."
        );

        return;
    }

    if (simulationState.files.some(file => file.name.toLowerCase() === name.toLowerCase())) {

        output(
            "File already exists.",
            "Choose a different file name."
        );

        return;
    }

    const freeBlocks = simulationState.blocks
        .map((block, index) => block === null ? index : -1)
        .filter(index => index !== -1);

    const requiredBlocks = size / 10;

    if (freeBlocks.length < requiredBlocks) {

        output(
            "Not enough storage space.",
            "Delete an existing file to make more space available."
        );

        return;
    }

    const selectedBlocks = freeBlocks.slice(0, requiredBlocks);

    selectedBlocks.forEach(index => {
        simulationState.blocks[index] = name;
    });

    simulationState.files.push({
        name: name,
        size: size,
        blocks: selectedBlocks
    });

    renderDisk();

    output(
        "File stored successfully.",
        name + " now occupies " + size + " MB of secondary storage."
    );

    result(
        "The operating system stores files in available disk space. Storing a file increases used storage and reduces free storage."
    );

}


/* DELETE FILE */

function deleteStorageFile() {

    const select = document.getElementById("storageDeleteFile");
    const name = select.value;

    if (!name) {

        output(
            "Select a file first.",
            "Choose a stored file before deleting it."
        );

        return;
    }

    const fileIndex = simulationState.files.findIndex(
        file => file.name === name
    );

    if (fileIndex === -1) return;

    simulationState.blocks = simulationState.blocks.map(block =>
        block === name ? null : block
    );

    simulationState.files.splice(fileIndex, 1);

    renderDisk();

    output(
        "File deleted successfully.",
        name + " has been removed. Its storage blocks are now free."
    );

    result(
        "Deleting a file releases its occupied storage space, making those blocks available for new files."
    );

}

/* =====================================================
   7. TYPES OF OPERATING SYSTEM SIMULATION
===================================================== */

function typesSimulation() {

    const types = {

        batch: {
            title: "Batch Operating System",
            description:
                "Similar jobs are collected into batches and executed without direct user interaction during execution.",
            example:
                "Traditional payroll processing systems.",
            working:
                "Jobs are grouped and processed one after another."
        },

        time: {
            title: "Time-Sharing Operating System",
            description:
                "CPU time is divided into small time slices and shared among multiple users or processes.",
            example:
                "Multi-user computer systems.",
            working:
                "Each process receives CPU time for a short interval."
        },

        distributed: {
            title: "Distributed Operating System",
            description:
                "Multiple connected computers work together and share resources as a coordinated system.",
            example:
                "Distributed computing environments.",
            working:
                "Different computers communicate and coordinate tasks."
        },

        realtime: {
            title: "Real-Time Operating System",
            description:
                "Designed to respond to events within specified timing constraints.",
            example:
                "Industrial control and embedded systems.",
            working:
                "Tasks are handled according to timing and priority requirements."
        },

        network: {
            title: "Network Operating System",
            description:
                "Provides services to computers connected through a network.",
            example:
                "Server-based network environments.",
            working:
                "Computers share resources and communicate over a network."
        }

    };


    setHTML(`

        ${heading(
            "Explore Types of Operating Systems",
            "Select an operating system type to understand its characteristics and working."
        )}

        <div class="simulation-card" style="margin-top:20px">

            <label for="osType">
                Select Operating System
            </label>

            <select id="osType" style="width:100%">

                <option value="batch">Batch OS</option>

                <option value="time">Time-Sharing OS</option>

                <option value="distributed">Distributed OS</option>

                <option value="realtime">Real-Time OS</option>

                <option value="network">Network OS</option>

            </select>

            <div id="osTypeDetails" style="margin-top:20px">

            </div>

        </div>

    `);

    const select = document.getElementById("osType");

    select.addEventListener("change", () => {

        showOSType(types[select.value]);

    });

    showOSType(types.batch);

}


function showOSType(type) {

    const details = document.getElementById("osTypeDetails");

    if (!details) return;

    details.innerHTML = `

        <div class="simulation-step active">

            <h3>${escapeHTML(type.title)}</h3>

            <p>${escapeHTML(type.description)}</p>

        </div>

        <div class="simulation-card" style="margin-top:15px">

            <strong>How it works</strong>

            <p>${escapeHTML(type.working)}</p>

            <strong>Example</strong>

            <p>${escapeHTML(type.example)}</p>

        </div>

    `;

    output(
        type.title + " selected.",
        type.working
    );

    result(
        "Different operating systems are designed for different processing and resource management requirements."
    );

}

/* =====================================================
   8. SIMULATION INITIALIZER
===================================================== */

function createSimulation(experimentId) {

    activeSimulation = experimentId;

    simulationState = {};

    switch (experimentId) {

        case "system-calls":
            systemCallsSimulation();
            break;

        case "main-memory":
            memorySimulation();
            break;

        case "file-management":
            fileManagementSimulation();
            break;

        case "process-management":
            processSimulation();
            break;

        case "secondary-storage":
            diskSimulation();
            break;

        case "types-of-os":
            typesSimulation();
            break;

        default:

            setHTML(`
                <div class="simulation-placeholder">
                    <h3>Experiment Not Found</h3>
                    <p>Please select a valid OS experiment.</p>
                </div>
            `);

    }

}


/* =====================================================
   9. HANDLE SIMULATION BUTTON CLICKS
===================================================== */

if (lab) {

    lab.addEventListener("click", function(event) {

        const button = event.target.closest("[data-action]");

        if (!button || !lab.contains(button)) return;

        const action = button.dataset.action;

        switch (action) {

            /* SYSTEM CALLS */

            case "sys-read":
            case "sys-write":
            case "sys-create":
                executeSystemCall(action);
                break;


            /* MEMORY MANAGEMENT */

            case "allocate-10":
                allocateMemory(10);
                break;

            case "allocate-20":
                allocateMemory(20);
                break;

            case "allocate-30":
                allocateMemory(30);
                break;

            case "release-memory":
                releaseMemory();
                break;


            /* FILE MANAGEMENT */

            case "file-create":
            case "file-read":
            case "file-write":
            case "file-delete":
                performFileOperation(action);
                break;


            /* PROCESS MANAGEMENT */

            case "process-create":
            case "process-run":
            case "process-block":
            case "process-resume":
            case "process-terminate":
                performProcessOperation(action);
                break;


            /* SECONDARY STORAGE */

            case "storage-store":
                storeStorageFile();
                break;

            case "storage-delete":
                deleteStorageFile();
                break;

        }

    });

}


/* =====================================================
   10. INITIALIZATION
===================================================== */

window.createSimulation = createSimulation;