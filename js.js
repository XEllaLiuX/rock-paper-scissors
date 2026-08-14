humanScore =0;
computerScore =0;
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playGame()



//return rock,paper,scissors 
function getComputerChoice() {
    const choice = ["rock","paper","scissors"];
    const randomIndex = Math.floor(Math.random() * choice.length );
    const computerChoice = choice[randomIndex];
    return computerChoice

    
}

function getHumanChoice(){
    humanChoice = prompt ("Enter you rock paper scissors :");
    return humanChoice
    
}

function playRound (humanChoice,computerChoice){
    humanChoice=humanChoice.toLowerCase();

    if (humanChoice === computerChoice){
        console.log("Tie, try again" );
        return;
    }

    const winConditions = {
        rock: "scissors",
        paper: "rock",
        scissors: "paper"
    };

    if(winConditions[humanChoice] === computerChoice){
        humanScore++;
        console.log(`You win, ${humanChoice} beats ${computerChoice}`);

    }
    else{
        computerScore++;
        console.log(`You lose ${computerChoice} beats ${humanChoice}`);
    }

}

function playGame(){

    while (humanScore < 5 && computerScore <5 ){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
}
        if (humanScore === 5){
            console.log(`Player win, ${humanScore} : ${computerScore}`);
            return;
        }
        else if (computerScore === 5){
            console.log(`Play win, ${humanScore} : ${computerScore}`);
            return;
        }

}

