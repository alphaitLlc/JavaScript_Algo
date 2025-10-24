const readlineSync = require('readline-sync');
const chalk = require('chalk');

let tasks = [];

function addTaskAtBeginning(newTask) {
    tasks = [newTask, ...tasks]; // Simpler way to prepend using spread operator
}

function promptYesNo(question) {
    const answer = readlineSync.question(chalk.yellow(`${question} (yes/no): `)).toLowerCase();
    return answer === 'yes';
}

function createTask() {
    const title = readlineSync.question("Enter the task title: ");
    const isCompleted = promptYesNo("Is the task completed?");
    
    return {
        title,
        isCompleted
    };
}

function addTask() {
    const newTask = createTask();
    
    // Choose either push or addAtBeginning - be consistent
    tasks.push(newTask);
    // OR: addTaskAtBeginning(newTask);
    
    console.log(chalk.green("Task added successfully!"));
    
    if (promptYesNo("Do you want to add another task?")) {
        addTask();
    } else {
        console.log(chalk.red("Exiting..."));
        console.log(chalk.blue("Your tasks:"));
        console.log(tasks); // Direct console.log of array is more readable
    }
}

addTask();