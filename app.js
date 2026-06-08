// Question 1
function positiveNumber() {
  let num = parseFloat(prompt("Enter a positive number"));

  document.getElementById("q1").innerHTML =
    "Number: " +
    num +
    "<br>" +
    "Round Off Value: " +
    Math.round(num) +
    "<br>" +
    "Floor Value: " +
    Math.floor(num) +
    "<br>" +
    "Ceil Value: " +
    Math.ceil(num);
}

// Question 2
function negativeNumber() {
  let num = parseFloat(prompt("Enter a negative floating point number"));

  document.getElementById("q2").innerHTML =
    "Number: " +
    num +
    "<br>" +
    "Round Off Value: " +
    Math.round(num) +
    "<br>" +
    "Floor Value: " +
    Math.floor(num) +
    "<br>" +
    "Ceil Value: " +
    Math.ceil(num);
}

// Question 3
function absoluteValue() {
  let num = parseFloat(prompt("Enter any number"));

  document.getElementById("q3").innerHTML =
    "Absolute Value of " + num + " is " + Math.abs(num);
}

// Question 4
function rollDice() {
  let dice = Math.floor(Math.random() * 6) + 1;

  document.getElementById("q4").innerHTML = "Dice Value: " + dice;
}

// Question 5
function coinToss() {
  let toss = Math.floor(Math.random() * 2) + 1;

  if (toss === 1) {
    document.getElementById("q5").innerHTML = "Heads";
  } else {
    document.getElementById("q5").innerHTML = "Tails";
  }
}

// Question 6
function randomNumber() {
  let num = Math.floor(Math.random() * 100) + 1;

  document.getElementById("q6").innerHTML = "Random Number: " + num;
}
