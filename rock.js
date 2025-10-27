let userScoreT = document.querySelector("#user-score");
let compScoreT = document.querySelector("#comp-score");
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector(".msg");
const msgText = document.querySelector(".text");

let userScore = 0;
let compScore = 0;

const genCompChoice = () => {
    const options = ["rock","paper","scissors"];
    const randInd = Math.floor(Math.random() *3);
    return options[randInd];
}


const drawGame = () => {
    console.log("draw game");
    msg.innerText = "Game drawn!";
    msg.style.backgroundColor = "#081b31";
    msg.style.color = "#FFFFFF";
}

const showWin = (userWin ) => {
    if (userWin == true) {
        userScore++;
        userScoreT.innerText = userScore;
        console.log("you win!");
        msg.innerText = "You win!";
        msg.style.backgroundColor = "green";
        msg.style.color = "#FFFFFF";
    }
    else  {
        compScore++;
        compScoreT.innerText = compScore;
        console.log("computer wins!");
        msg.innerText = "You lose!";
        msg.style.backgroundColor = "red";
        msg.style.color = "#FFFFFF";
    }
}
const playGame = (userChoice)=>{
    console.log("user chose =", userChoice);
    const compChoice = genCompChoice();
    console.log("Computer chose = ", compChoice);

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin =  compChoice === "paper"? true : false;
        } else if (userChoice === "paper"){
            userWin = compChoice === "rock"? true : false;
        } else if( userChoice === "scissors"){
            userWin = compChoice === "rock"? false : true;
        }
        showWin(userWin);
    }

}

choices.forEach( (choice) =>{
    
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})