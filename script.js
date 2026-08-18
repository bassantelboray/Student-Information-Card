let button = document.getElementById("showResult");

button.addEventListener("click", function() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let grade = document.getElementById("grade").value;

    let status;

    if (grade < 0 || grade > 100) {
        status = "Invalid Grade";
    }
    else if (grade >= 90 && grade <= 100) {
        status = "Excellent ⭐⭐⭐";
    }
    else if (grade >= 75 && grade < 90) {
        status = "Very Good ⭐⭐";
    }
    else if (grade >= 50 && grade < 75) {
        status = "Pass ⭐";
    }
    else {
        status = "Fail ❌";
    }

    let result = document.getElementById("result");

    result.innerHTML =
        "Name: " + name + "<br>" +
        "Age: " + age + "<br>" +
        "Grade: " + grade + "<br>" +
        "Status: " + status;

    result.style.fontSize = "20px";

    if (status == "Excellent ⭐⭐⭐") {
        result.style.color = "green";
    }
    else if (status == "Very Good ⭐⭐") {
        result.style.color = "blue";
    }
    else if (status == "Pass ⭐") {
        result.style.color = "orange";
    }
    else {
        result.style.color = "red";
    }

});