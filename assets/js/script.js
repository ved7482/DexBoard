// Shree Hari 

function openAndCloseFeature() {
    document.querySelectorAll(".cardElem")
    .forEach(e => {
        e.addEventListener("click", () => {
            document.querySelectorAll(".eachElem")[e.id]
            .classList.replace("hidden", "block");
        })
    });
    
    document.querySelectorAll(".eachElem .closeBtn")
    .forEach(elem => {
        elem.addEventListener("click", () => {
            document.querySelectorAll(".eachElem")[elem.id]
            .classList.toggle("hidden");  
        })
    });
};

openAndCloseFeature();

function todoList() {
    
    var currentTask = [];

    if (localStorage.getItem("currentTask")) {
        currentTask = JSON.parse(localStorage.getItem("currentTask"));
    } else {
        console.log("Empty");
    }
    
    function renderTask() {
        let allTask = document.querySelector('.allTask');
        let sum = "";
        
        currentTask.forEach((elem, idx) => {
            sum += `<div id="${elem.taskID}" class="task w-full flex justify-between items-center py-2 px-4 mb-4 rounded-lg bg-[var(--ter)]">
                        <h5 class="flex items-start gap-2 text-3xl font-semibold font-['NeueMachinaL'] text-[var(--qua)] overflow-auto no-scrollbar">${elem.task} <span class="${elem.imp ? '' : 'hidden'} text-xs p-[.09rem_.2rem] rounded-xl bg-[var(--qua2)]">imp</span></h5>
                        <button id="${idx}" class="py-3 px-6 text-lg font-semibold rounded-md border-none active:scale-[0.96] text-[var(--qua)] bg-green-600">Mark As Completed</button>
                    </div>`;
        })
        
        allTask.innerHTML = sum;
        
        localStorage.setItem("currentTask", JSON.stringify(currentTask));
        
        // Feature: removing the task (With Mark As Complete Btn.)
        document.querySelectorAll(".task button")
        .forEach(btn => {
            btn.addEventListener("click", () => {
                currentTask.splice(btn.id, 1);
                renderTask();
            })
        })
    }
    
    renderTask();
    
    let taskInput = document.querySelector(".addTask form #taskInput");
    let taskDetailsInput = document.querySelector(".addTask form textarea");
    let taskCheckBox = document.querySelector(".addTask form #check");
    
    document.querySelector(".addTask form")
    .addEventListener("submit", e => {
        e.preventDefault();

        if (taskInput.value && taskDetailsInput.value) {
            currentTask.push(
                {
                    taskID: `${Math.floor(Math.random() * 100000)}`,  
                    task: taskInput.value,
                    details: taskDetailsInput.value,
                    imp: taskCheckBox.checked
                }
            );

            renderTask();
            
            taskInput.value = "";
            taskDetailsInput.value = "";
            taskCheckBox.checked = false;
        }
    })
}

todoList();

function dayPlanner(){
    let dayPlanData = JSON.parse(localStorage.getItem('dayPlanData')) || {};
    var wholeDaySum = '';
    Array.from({length: 18}, (_, idx) => `${5 + idx}:00 - ${6 + idx}:00`).forEach((e, idx) => {
        
        wholeDaySum += `<div class="dayPlannerTime relative w-[48%] flex items-center mb-4">
        <p class="absolute top-[10%] left-[2%] text-lg text-[var(--qua)]">${e}</p>
        <input id=${idx} class="w-full py-5 px-16 pt-8 text-2xl rounded-md border-none outline-none bg-[var(--ter)]" type="text" placeholder="..." value=${dayPlanData[idx] || ''}>
        </div>`
    });
    
    document.querySelector('.dayPlanner')
    .innerHTML = wholeDaySum;
    
    document.querySelectorAll('.dayPlanner input')
    .forEach(elem => {
        elem.addEventListener('input', () => {
            dayPlanData[elem.id] = elem.value;
            
            localStorage.setItem('dayPlanData', JSON.stringify(dayPlanData));
        })
    })
};

dayPlanner();

async function fetchQuote () {
    let response = await fetch('https://thequoteshub.com/api/');
    let data = await response.json();
    
    document.querySelector('.quoteArea')
    .innerHTML = data.text;

    document.querySelector('.quoteAuthor')
    .innerHTML = '~ ' + data.author;
}

fetchQuote();
