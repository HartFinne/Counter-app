// let count = document.getElementById("count-el").innerText;
// console.log(typeof count);
// count = Number(count)
// console.log(typeof count);


let count = Number(localStorage.getItem("count")) || 0;
const countEl = document.getElementById("count-el");
const addBtn = document.getElementById("add");
const addBtn2 = document.getElementById("add2");

countEl.innerText = count;

// Increments count and saves it to localStorage
function increment() {
    count++;
    countEl.innerText = count;
    localStorage.setItem("count", count);
}

// when the Add button is clicked the function increment is called
addBtn.addEventListener("click", increment);
addBtn2.addEventListener("click", increment);


function callConsole() {
    console.log(42);
}

callConsole();

let lapsCompleted = 0;
function incrementLaps () {
    lapsCompleted += 1;
    console.log("Laps completed: " + lapsCompleted);``
}

incrementLaps();
incrementLaps();    
incrementLaps();



