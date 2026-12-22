
document.addEventListener("DOMContentLoaded", function() {

    let taskInput = document.getElementById("taskInput");
    let addBtn = document.getElementById("addBtn");
    let taskList = document.getElementById("taskList");

    let totalTasks = document.getElementById("totalTasks");
    let completedTasks = document.getElementById("completedTasks");
    let message = document.getElementById("message");


    // Add Task Function
    function addTask() {

        let taskValue = taskInput.value.trim();

        // Prevent empty tasks
        if (taskValue === "") {
            message.innerText = "Please enter a task!";
            taskInput.focus();
            return;
        }

        message.innerText = "";

        // Create list item
        let li = document.createElement("li");

        // Create left section
        let leftDiv = document.createElement("div");
        leftDiv.className = "task-left";

        // Create checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";

        // Create task text
        let span = document.createElement("span");
        span.innerText = taskValue;
        span.className = "task-text";


        // Checkbox event
        checkbox.addEventListener("change", function() {

            span.classList.toggle("completed", checkbox.checked);

            updateStats();

        });


        // Create delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.className = "deleteBtn";

        // Delete event
        deleteBtn.addEventListener("click", function() {

            li.remove();

            updateStats();

        });


        // Append elements
        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(span);

        li.appendChild(leftDiv);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

        // Clear input
        taskInput.value = "";
        taskInput.focus();

        updateStats();

    }


    // Update Task Statistics
    function updateStats() {

        let allTasks = taskList.querySelectorAll("li");

        let completed = taskList.querySelectorAll(
            ".task-checkbox:checked"
        );

        totalTasks.innerText = allTasks.length;

        completedTasks.innerText = completed.length;

    }


    // Add button event
    addBtn.addEventListener("click", addTask);


    // Enter key event
    taskInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            addTask();
        }

    });

    updateStats();

});
