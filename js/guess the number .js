
let max = 100;
let randomnumber = Math.floor(Math.random() * max) + 1
let input = 0;
let score = 0
while (input != randomnumber) {
    input = parseInt(prompt("The game is began , enter an number to guess"))
    score = score + 1;
    if (input > randomnumber) {
        alert("greater")

    }
    else if (input < randomnumber) {
        alert("lesser")

    }
    if (input == randomnumber) {
        alert("game ended")

    }



}
alert("Your score is: " + (100 - score))














