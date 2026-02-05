let tasks = [];

class Task {
    constructor(title, dueDate, priority) {
        this.title = title;
        this.dueDate = dueDate;
        this.priority = priority;
        this.completed = false;
        this.completedDate = null;
    }

    markComplete() {
        this.completed = true;
        this.completedDate = new Date();
    }

    getStudyTip() {
        return "Start early and stay organized!";
    }
}

class Homework extends Task {
    getStudyTip() { return "Break homework into small parts."; }
}

class Quiz extends Task {
    getStudyTip() { return "Review key terms the night before."; }
}

class Test extends Task {
    getStudyTip() { return "Study over multiple days."; }
}



const titleInput = document.getElementById("title");
const typeInput = document.getElementById("type");
const dueInput = document.getElementById("dueDate");
const priorityInput = document.getElementById("priority");
const addButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

addButton.addEventListener("click", () => {
    const title = titleInput.value;
    const type = typeInput.value;
    const dueDate = dueInput.value;
    const priority = priorityInput.value;

    if (title === "" || dueDate === "") {
        alert("Please fill in task title and due date!");
        return;
    }

    let task;

    if (type === "Homework") task = new Homework(title, dueDate, priority);
    if (type === "Quiz") task = new Quiz(title, dueDate, priority);
    if (type === "Test") task = new Test(title, dueDate, priority);

    tasks.push(task);
    displayTasks();

    titleInput.value = "";
    dueInput.value = "";
    priorityInput.value = "2";
    typeInput.value = "Homework";

});

    function displayTasks(taskArray = tasks) {
    taskList.innerHTML = "";

    taskArray.forEach(task => {
        const li = document.createElement("li");

        
        li.innerHTML = `
        <span><strong>${task.constructor.name}</strong>: ${task.title} | Due: ${task.dueDate} | Priority: ${task.priority}</span>
        <div>
            <button class="complete">✔</button>
            <button class="delete">❌</button>
        </div>
        `;

        if (task.completed) li.classList.add("completed");

        li.querySelector(".complete").addEventListener("click", () => {
            task.markComplete();
            if (typeof checkInsights === "function") checkInsights();
            displayTasks();
        });

        li.querySelector(".delete").addEventListener("click", () => {
            tasks = tasks.filter(t => t !== task);
            displayTasks();
        });

        taskList.appendChild(li);
    });
}

// Date

function sortByDate() {
    tasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    displayTasks();
}

// Filter

function showCompleted() {
    displayTasks(tasks.filter(t => t.completed));
}

function showHighPriority() {
    displayTasks(tasks.filter(t => t.priority === "1"));
}

//Tardy

function wasLate(task){
    if(!task.completed) return false;

    const due = new Date(task.dueDate);
    due.setHours(23,59,59,999);

    return task.completedDate > due;
}


// Insights

function checkInsights(){
    const completed = tasks.filter(t => t.completed);

    if (completed.length >= 3) {
        const late = completed.filter(t => wasLate(t)).length;
        const onTime = completed.length - late;

        alert(`]StudySense's Study Insight!!
On Time: ${onTime}
Late: ${late}

Tip: ${completed[0].getStudyTip()}`);
    }
}




