// 1. Generate a random whole number between 1 and 100
let randomNumber = parseInt(Math.random() * 100 + 1);

// 2. Select all required HTML elements from the DOM
const submit = document.querySelector("#subt");
const userInput = document.querySelector("#guessfield");
const guessSlot = document.querySelector(".guesses");
const remaining = document.querySelector(".lastresults");
const loworHi = document.querySelector(".loworhi");
const startOver = document.querySelector(".resultparas");

// Create a paragraph element to later hold the "Start new game" button
const p = document.createElement("p");

// 3. Initialize game state variables
let prevGuess = []; // Stores all numbers the user has guessed so far
let numGuess = 1;   // Tracks the current attempt number (1 to 10)
let playGame = true; // Controls whether the game is currently active

// 4. Listen for the submit button click if the game is active
if (playGame) {
  submit.addEventListener("click", function (e) {
    e.preventDefault(); // Prevent the form from refreshing the page
    const guess = parseInt(userInput.value); // Convert input string to a number
    validateGuess(guess); // Pass the number to the validation function
  });
}

// 5. Check if the user entered a valid number between 1 and 100
function validateGuess(guess) {
  if (isNaN(guess)) {
    alert("Please enter a valid number");
  } else if (guess < 1) {
    alert("Please enter a number 1 or greater");
  } else if (guess > 100) {
    alert("Please enter a number 100 or lower");
  } else {
    // Save the valid guess to the history array
    prevGuess.push(guess);

    // Check if this was the player's 10th and final attempt
    if (numGuess === 10) {
      cleanupGuess(guess);
      displayMessage(`GAME OVER, Random number is ${randomNumber}`);
      endGame();
    } else {
      // Otherwise, update the UI and check if the guess is right, low, or high
      cleanupGuess(guess);
      checkGuess(guess);
    }
  }
}

// 6. Compare the user's guess against the secret random number
function checkGuess(guess) {
  if (guess === randomNumber) {
    displayMessage(`You guessed it right!`);
    endGame();
  } else if (guess < randomNumber) {
    displayMessage(`Your guess is too low`);
  } else if (guess > randomNumber) {
    displayMessage(`Your guess is too high`);
  }
}

// 7. Clear the input field and update previous guesses and remaining attempts
function cleanupGuess(guess) {
  userInput.value = ""; // Empty the text box for the next guess
  guessSlot.innerHTML += `${guess} `; // Display the guessed number
  numGuess++; // Increment the attempt counter
  remaining.innerHTML = `${11 - numGuess}`; // Update remaining guesses on screen
}

// 8. Display feedback messages (Too low, Too high, Win, or Game Over)
function displayMessage(message) {
  loworHi.innerHTML = `<h2>${message}</h2>`;
}

// 9. Lock the game input and show the "Start new game" button
function endGame() {
  userInput.value = "";
  userInput.setAttribute("disabled", ""); // Disable input so user can't type more guesses
  p.classList.add("button");
  p.innerHTML = `<h2 id="newGame">Start new game</h2>`;
  startOver.appendChild(p); // Add the new game button to the page
  playGame = false;
  newGame(); // Activate the click listener for the new game button
}

// 10. Reset all variables and UI elements to start a fresh round
function newGame() {
  const newGamebutton = document.querySelector("#newGame");
  newGamebutton.addEventListener("click", function (e) {
    randomNumber = parseInt(Math.random() * 100 + 1); // Pick a new secret number
    prevGuess = []; // Clear guess history
    numGuess = 1; // Reset attempt counter
    guessSlot.innerHTML = ""; // Clear previous guesses from screen
    remaining.innerHTML = `${11 - numGuess}`; // Reset remaining guesses to 10
    loworHi.innerHTML = ""; // Clear the win/loss message
    userInput.removeAttribute("disabled"); // Re-enable the input box
    startOver.removeChild(p); // Remove the "Start new game" button
    playGame = true; // Set game state back to active
  });
}
