// DOM Manipulation
// Get elements from DOM
const countDisplay = document.getElementById("count");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

let count = 0;

// Increment
incrementBtn.addEventListener("click", function(){
    count++;
    countDisplay.textContent = count;
});

// Decrement (prevent below 0)
decrementBtn.addEventListener("click", function(){
    if(count > 0){
        count--;
        countDisplay.textContent = count;
    }
});

// Reset
resetBtn.addEventListener("click", function(){
    count = 0;
    countDisplay.textContent = count;
});