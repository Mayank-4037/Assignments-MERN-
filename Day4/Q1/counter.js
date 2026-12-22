
let count = 0;

let counter = document.getElementById("counter");

function updateCounter() {

    counter.innerText = count;

    if (count > 0) {
        counter.style.color = "green";
    }
    else if (count < 0) {
        counter.style.color = "red";
    }
    else {
        counter.style.color = "black";
    }

}

// Increment
document.getElementById("increment").addEventListener("click", function() {

    count++;
    updateCounter();

});

// Decrement
document.getElementById("decrement").addEventListener("click", function() {

    count--;
    updateCounter();

});

// Reset
document.getElementById("reset").addEventListener("click", function() {

    count = 0;
    updateCounter();

});
