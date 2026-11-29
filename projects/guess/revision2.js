let randomNumber = parseInt(Math.random() * 100 + 1)

const userInput = document.querySelector("#guessfield")

const submit = document.querySelector("#subt")

const prevGuess = document.querySelector(".guesses")
const remainingGuess = document.querySelector(".lastresults")
const startOver = document.querySelector(".resultparas");

const loworhi = document.querySelector(".loworhi")

let guessCounter = 1
let prevGuessstore = []
let playGame = true


const p = document.createElement("p")

if(playGame){
    submit.addEventListener("click",function(e){
        e.preventDefault()
        const guess = parseInt(userInput.value)
        validateGuess(guess)
    })
}

function validateGuess(guess){
    if(isNaN(guess)){
        alert("Please enter a number")
    } else if(guess < 1){
        alert("Please enter a number greater than 1")
    } else if(guess > 100){
        alert("Please Enter a number less than 100")
    } else{
        prevGuessstore.push(guess)
        if (guessCounter === 10){
            cleanupGuess(guess)
            displayMessage(`Game over the random number is ${randomNumber}`)
            endGame()
        } else{
            cleanupGuess(guess)
            checkGuess(guess)
        }
    }


}

function checkGuess(guess){
    if(guess === randomNumber){
        displayMessage(`You guessed it write congrats`)
        endGame()
        
    } else if(guess < randomNumber){
        displayMessage(`You guessed is too low`)

    } else if (guess > randomNumber){
        displayMessage(`Your guess is too high`)

    }

}

function cleanupGuess(guess){
    userInput.value = ''
    prevGuess.innerHTML += `${guess} `;
    guessCounter++
    remainingGuess.innerHTML = `${11 - guessCounter}`
    loworhi.innerHTML = ''


}



function displayMessage(message){
    loworhi.innerHTML = `<h2>${message}</h2>`


    

}

function endGame(){
    userInput.value = ''
    userInput.setAttribute("disabled", "")
    p.classList.add("button")
    p.innerHTML = `<h2 id= "newGame">Start a new game</h2>`
    startOver.appendChild(p)
    playGame = false
    newGame()
}

function newGame(){
    const Newgamebutton = document.querySelector("#newGame")
    Newgamebutton.addEventListener("click",function(e){
        randomNumber = parseInt(Math.random() * 100 + 1);
        prevGuessstore = []
        guessCounter = 1
        remainingGuess.innerHTML = `${11 - guessCounter}`
        prevGuess.innerHTML = ''
        loworhi.innerHTML = ''
        userInput.removeAttribute("disabled","")
        startOver.removeChild(p)
        playGame = true


    })
}