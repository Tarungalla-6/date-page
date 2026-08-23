function showScreen(number) {

    document.querySelectorAll(".screen").forEach(function(screen) {
        screen.classList.remove("active");
    });

    document.getElementById("screen" + number)
        .classList.add("active");
}


function checkDate() {

    let date = document.getElementById("date").value;

    let time = document.getElementById("time").value;

    if (date === "") {
        alert("Please choose a date 💗");
        return;
    }

    if (time === "") {
        alert("Please choose a time 💗");
        return;
    }

    showScreen(3);
}


function selectFood(element) {

    document.querySelectorAll(".food").forEach(function(food) {
        food.classList.remove("selected");
    });

    element.classList.add("selected");
}


function finalMessage() {

    document.getElementById("final").innerHTML =
        "Wtf?? 😭💀";

}