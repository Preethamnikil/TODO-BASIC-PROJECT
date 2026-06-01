const date = document.querySelector('.date-time p');
const time = document.querySelector('.date-time span');

function showDateTime() {

    const currentDate = new Date();

    date.innerHTML = currentDate.toDateString();

    time.innerHTML = currentDate.toLocaleTimeString();
}

showDateTime();

setInterval(showDateTime, 1000);



// COUNTERS
const totalTasks =
    document.getElementById('totalTasks');

const completedTasks =
    document.getElementById('completedTasks');

const pendingTasks =
    document.getElementById('pendingTasks');



// TASK ELEMENTS
const taskInput =
    document.getElementById('taskInput');

const addTaskBtn =
    document.getElementById('addTaskBtn');

const taskList =
    document.getElementById('taskList');



// FILTER BUTTONS
const filterButtons =
    document.querySelectorAll('input[name="filter"]');



// UPDATE COUNTERS
function updateCounters() {

    const total =
        document.querySelectorAll('.task-item').length;

    const completed =
        document.querySelectorAll('.task-item.completed').length;

    const pending = total - completed;

    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;
}

updateCounters();



// ADD TASK
addTaskBtn.addEventListener('click', addTask);

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === '') {

        alert('Enter a task');

        return;
    }

    // CREATE TASK
    const taskItem = document.createElement('div');

    taskItem.classList.add('task-item');

    taskItem.innerHTML = `

        <input type="checkbox" class="checkbox">

        <span>${taskText}</span>

        <button class="delete-btn">
            Delete
        </button>
    `;

    // ADD TASK TO LIST
    taskList.appendChild(taskItem);

    // SELECT ELEMENTS
    const checkbox =
        taskItem.querySelector('.checkbox');

    const deleteBtn =
        taskItem.querySelector('.delete-btn');


    // CHECKBOX
    checkbox.addEventListener('change', function () {

        if (checkbox.checked) {

            taskItem.classList.add('completed');

        } else {

            taskItem.classList.remove('completed');
        }

        updateCounters();

        filterTasks();
    });


    // DELETE TASK
    deleteBtn.addEventListener('click', function () {

        taskItem.remove();

        updateCounters();
    });


    // CLEAR INPUT
    taskInput.value = '';

    updateCounters();

    filterTasks();
}



// FILTER TASKS
function filterTasks() {

    const selectedFilter =
        document.querySelector(
            'input[name="filter"]:checked'
        ).value;

    const allTasks =
        document.querySelectorAll('.task-item');


    allTasks.forEach(function (task) {

        // ALL
        if (selectedFilter === 'all') {

            task.style.display = 'flex';
        }

        // COMPLETED
        else if (selectedFilter === 'completed') {

            if (task.classList.contains('completed')) {

                task.style.display = 'flex';

            } else {

                task.style.display = 'none';
            }
        }

        // PENDING
        else if (selectedFilter === 'pending') {

            if (!task.classList.contains('completed')) {

                task.style.display = 'flex';

            } else {

                task.style.display = 'none';
            }
        }
    });
}



// FILTER BUTTON EVENTS
filterButtons.forEach(function (button) {

    button.addEventListener('change', filterTasks);
});