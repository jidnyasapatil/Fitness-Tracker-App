let totalCalories = 0;

function addWorkout(){

    let exercise = document.getElementById("exercise").value;
    let time = document.getElementById("time").value;
    let calories = Number(document.getElementById("calories").value);

    if(exercise=="" || time=="" || calories==""){
        alert("Please fill all fields");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = exercise + " - " + time + " min - " + calories + " cal";

    document.getElementById("list").appendChild(li);

    totalCalories += calories;
    document.getElementById("total").innerHTML = totalCalories;

    document.getElementById("exercise").value="";
    document.getElementById("time").value="";
    document.getElementById("calories").value="";
}