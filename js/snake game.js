// console.log("making snake water gun game")
// // like stone papers and scissors




if (confirm("Are you sure you want to play?")) {

    alert("The game is started");

} else {

    alert("Ok next time bro!");
}

let userScore = 0;
let computerScore = 0;
for (let index = 0; index < 5; index++) {
    const max = "swg"
    const random = max[Math.floor(Math.random() * max.length)];
    console.log(random)





    let userenter = prompt("Now enter alphabet s,g,w");
    userenter = userenter.toLowerCase();
    if (userenter === null) {
        alert("Game cancelled!");
        break;
    }
    if (userenter == "s" && random == "w") {

        alert("you won")
        userScore++;
    }

    if (random == "s" && userenter == "w") {

        alert(" computer won")
        computerScore++;
    }
    if (userenter == "w" && random == "g") {
        alert("you won")
        userScore++;

    }
    if (random == "w" && userenter == "g") {
        alert("computer won")
        computerScore++;
    }
    if (userenter == "g" && random == "s") {
        alert("you won")
        userScore++;
    }
    if (random == "g" && userenter == "s") {
        alert("computer won")
        computerScore++;
    }
    if (userenter == random && random == userenter) {
        alert("Draw")
    }



}
alert("Your score: " + userScore + " | Computer score: " + computerScore);


if (userScore > computerScore) {

    alert("You win!!!")
}
else if (computerScore > userScore) {

    alert("computer win!!!")
}
else {
    alert("its a tie")
}


