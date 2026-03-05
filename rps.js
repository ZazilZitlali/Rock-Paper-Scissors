let humanScore = 0;
let computerScore = 0;
const player = document.querySelector("#playerText");
const cpu1 = document.querySelector("#cpuText");
const playerChoice = document.querySelector(".player-choice");
const playerScore = document.querySelector("#playerScore");
const cpuScore = document.querySelector("#cpuScore");
const result = document.querySelector(".result");
const reset = document.querySelector(".reset");

function getComputerChoice() {
  let num = Math.floor(Math.random() * 3) + 1;

  switch (num) {
    case 1:
      return "Rock";
      break;
    case 2:
      return "Paper";
      break;
    case 3:
      return "Scissors";
      break;
  }
}

function resetGame(){
  humanScore = 0;
  computerScore = 0;
  player.textContent = "Player Choice: ";
  playerScore.textContent = "Score: 0";
  cpu1.textContent = "CPU Choice: ";
  cpuScore.textContent = "Score: 0";
  result.textContent = "";
}

function playRound(humanChoice, computerChoice) {
  player.textContent = "Player Choice: " + humanChoice;
  cpu1.textContent = "CPU Choice: " + computerChoice;
  const human = humanChoice.toLowerCase();
  const cpu = computerChoice.toLowerCase();

  const upperHuman = human.charAt(0).toUpperCase() + human.substring(1);
  const upperCPU = cpu.charAt(0).toUpperCase() + cpu.substring(1);

  if (
    (human === "rock" && cpu === "scissors") ||
    (human === "paper" && cpu === "rock") ||
    (human === "scissors" && cpu === "paper")
  ) {
    humanScore++;
    playerScore.textContent = "Score: " + humanScore;
    if (humanScore == 5){
      result.textContent = "You won!";
    }
  } else if (
    (cpu === "rock" && human === "scissors") ||
    (cpu === "paper" && human === "rock") ||
    (cpu === "scissors" && human === "paper")
  ) {
    computerScore++;
    cpuScore.textContent = "Score: " + computerScore;
    if (computerScore == 5){
      result.textContent = "CPU won";
    }
  }
}

let pChoice = "";
playerChoice.addEventListener("click", (event) => {
  if (humanScore === 5 || computerScore === 5){
    resetGame();
  }
  let choice = event.target;
  let pChoice = "";
  switch (choice.id) {
    case "rock":
      pChoice = "Rock";
      break;
    case "paper":
      pChoice = "Paper";
      break;
    case "scissors":
      pChoice = "Scissors";
      break;
  }

  playRound(pChoice, getComputerChoice());
});

reset.addEventListener("click", resetGame);
