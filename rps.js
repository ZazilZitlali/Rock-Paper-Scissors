let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  let num = Math.floor(Math.random() * 3) + 1;

  switch (num) {
    case 1:
      return "rock";
      break;
    case 2:
      return "paper";
      break;
    case 3:
      return "scissors";
      break;
  }
}

function getHumanChoice() {
  input = prompt("Rock, Paper or Scissors?");
  return input;
}

function playRound(humanChoice, computerChoice) {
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
    console.log(`You won! ${upperHuman} beats ${upperCPU}`);
  } else if (
    (cpu === "rock" && human === "scissors") ||
    (cpu === "paper" && human === "rock") ||
    (cpu === "scissors" && human === "paper")
  ) {
    computerScore++;
    console.log(`You lose! ${upperCPU} beats ${upperHuman}`);
  } else {
    console.log("Draw!");
  }
}

function playGame() {
  let numGame = 0;

  for (numGame; numGame < 5; numGame++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }
  console.log("Your score: " + humanScore);
  console.log("Computer score: " + computerScore);
}

playGame();
