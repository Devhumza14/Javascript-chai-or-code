let randomNumber = parseInt(Math.random() * 100 + 1)

const submit = document.querySelector("#subt")

const userInput = document.querySelector("#guessfield")

const guessSlot = document.querySelector(".guesses")

const remaining = document.querySelector(".lastresults")

const lowOrhi = document.querySelector(".loworhi")

const startOver = document.querySelector(".resultparas")

const p =  document.createElement("p")

let prevGuess = []

let numGuess = 1

let playGame = true

if(playGame){
    submit.addEventListener("click",function(e){
        e.preventDefault()
        const guess = parseInt(userInput.value)
        validateGuess(guess)

    })
}

function validateGuess(guess){
    if(isNaN(guess)){
        alert("Please Enter a valid Number")
    }
    else if(guess < 1){
        alert("Please Enter a  number greater than 1")
    }
    else if(guess > 100){
        alert("Please Enter a less than 100")
    } else{
        prevGuess.push(guess)
        if(numGuess === 10){
            displayGuess(guess)
            displayMessage(`Game Over Random number is ${randomNumber}`)
            endGame();
        } else{
            displayGuess(guess)
            checkGuess(guess)
        }
    }


}


function checkGuess(guess){
    if(guess === randomNumber){
        displayMessage(`You guessed it right`)
        endGame()

    } else if(guess < randomNumber){
        displayMessage(`Number is too low`)

    } else if(guess > randomNumber){
        displayMessage(`Number is too high`)
        
    }
}

function displayMessage(message){
    
    lowOrhi.innerHTML = `<h2>${message}</h2>`
}

function displayGuess(guess){
    userInput.value = ""
    guessSlot.innerHTML += `${guess} `
    numGuess++
    remaining.innerHTML = `${11 - numGuess}`
    
}

function endGame(){
    userInput.value = ""
    userInput.setAttribute("disabled","")
    p.classList.add("butoon")
    p.innerHTML =  `<h2 id = "newgame">Start New game</h2>`
    startOver.appendChild(p)
    playGame = false
    newGame();
    
}


function newGame(){
    const newGamebutton = document.querySelector("#newgame")
    newGamebutton.addEventListener("click",function(e){
        randomNumber = parseInt(Math.random() * 100 + 1)
        prevGuess = []
        numGuess = 1
        playGame = true
        guessSlot.innerHTML = ""
        lowOrhi.innerHTML = ""
        remaining.innerHTML = `${11 - numGuess}`
        userInput.removeAttribute("disabled","")
        startOver.removeChild(p)

    })

}




