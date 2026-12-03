const choices = ["rock", "paper", "scissors"];
const winners = [];
const rockButton = document.querySelector("#rock");
const scissorsButton = document.querySelector("#scissors");
const paperButton = document.querySelector("#paper");
const results = document.querySelector("#results");
const score = document.querySelector("#score");

rockButton.addEventListener("click", () => {
  playRound("rock");
});

paperButton.addEventListener("click", () => {
  playRound("paper");
});

scissorsButton.addEventListener("click", () => {
  playRound("scissors");
});

function game() {
  //play the game
  //play five rounds
  //console based
  for (let i = 1; i <= 5; i++) {
    playRound(i);
  }
  logWins();
}

function playRound(playerSelection) {
  if (isGameOver()) {
    return;
  }
  const computerSelection = computerChoice();
  //  console.log(computerSelection);
  const winner = checkWinner(playerSelection, computerSelection);
  //  console.log(winner);
  winners.push(winner);
  logRound(playerSelection, computerSelection, winner, winners.length);
  logWins();
}

function isGameOver() {
  const playerWins = winners.filter((item) => item == "Player").length;
  const computerWins = winners.filter((item) => item == "Computer").length;
  return playerWins === 5 || computerWins === 5;
}

function playerChoice() {
  // get input from player
  let input = prompt("Type Rock, Paper, or Scissors");
  while (input == null) {
    input = prompt("Type Rock, Paper, or Scissors");
  }
  input = input.toLowerCase();
  let check = validateInput(input);
  while (check == false) {
    input = prompt(
      "Type Rock, Paper, or Scissors. Spelling needs to be exact, but capitalization doesnt matter",
    );
    while (input == null) {
      input = prompt("Type Rock, Paper, or Scissors");
    }
    input = input.toLowerCase();
    check = validateInput(input);
  }
  return input;
  // console.log(input)
}

function computerChoice() {
  return choices[Math.floor(Math.random() * choices.length)];
}

function validateInput(choice) {
  return choices.includes(choice);
}

function checkWinner(choiceP, choiceC) {
  if (choiceP === choiceC) {
    return "Tie";
  } else if (
    (choiceP === "rock" && choiceC == "scissors") ||
    (choiceP === "paper" && choiceC == "rock") ||
    (choiceP === "scissors" && choiceC === "paper")
  ) {
    return "Player";
  } else {
    return "Computer";
  }
}

function logWins() {
  let playerWins = winners.filter((item) => item == "Player").length;
  let computerWins = winners.filter((item) => item == "Computer").length;
  let ties = winners.filter((item) => item == "Tie").length;
  // console.log("Results:");
  // console.log("Player Wins:", playerWins);
  // console.log("Computer Wins:", computerWins);
  // console.log("Ties:", ties);
  score.textContent = `Player: ${playerWins} | Computer: ${computerWins} | Ties: ${ties}`;

  if (playerWins === 5) {
    const message = document.createElement("h2");
    message.textContent = "🎉 You won the game!";
    score.appendChild(message);
  } else if (computerWins === 5) {
    const message = document.createElement("h2");
    message.textContent = "💻 The computer won the game!";
    score.appendChild(message);
  }
}

function logRound(playerChoice, computerChoice, winner, round) {
  results.textContent = ""; // Clear previous results
  const roundResult = document.createElement("p");
  roundResult.textContent = `Round: ${round}`;
  results.appendChild(roundResult);

  const playerChoiceText = document.createElement("p");
  playerChoiceText.textContent = `Player Chose: ${playerChoice}`;
  results.appendChild(playerChoiceText);

  const computerChoiceText = document.createElement("p");
  computerChoiceText.textContent = `Computer Chose: ${computerChoice}`;
  results.appendChild(computerChoiceText);

  const winnerText = document.createElement("p");
  winnerText.textContent = `${winner} Won the round`;
  results.appendChild(winnerText);

  const separator = document.createElement("hr");
  results.appendChild(separator);
}
