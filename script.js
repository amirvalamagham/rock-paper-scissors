const buttons = document.querySelectorAll('.bts');
let scores = JSON.parse(localStorage.getItem('emtiaz')) || {
    loses: 0,
    wins: 0,
    ties: 0
}

const resultEl = document.querySelector('.result');
const scoreEl = document.querySelector('.scores');
const resetBut = document.querySelector('.reset');

//make the game works when user click on buttons 
buttons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
        resetBut.style='display:inline-block;';
        const userMove = event.currentTarget.dataset.move;
        playGame(userMove);


    })
})

//generate random move for computer
function pickRandomMove() {
    const randomNumber = Math.random();
    let theMove = '';
    if (randomNumber > 0 && randomNumber <= 1 / 3) {
        theMove = 'rock';
    }
    else if (randomNumber > 1 / 3 && randomNumber <= 2 / 3) {
        theMove = 'paper';
    }
    else if (randomNumber > 2 / 3 && randomNumber <= 1) {
        theMove = 'scissors';
    }
    return theMove;
}

//compare pc and user's move and update the score
function playGame(userMove) {
    let result = '';
    const pcMove = pickRandomMove();
    //rock move structure
    if (userMove === 'rock' && pcMove === 'rock') {
        result = 'tie';
        scores.ties++;
    }
    else if (userMove === 'rock' && pcMove === 'paper') {
        result = 'lose';
        scores.loses++;
    }
    else if (userMove === 'rock' && pcMove === 'scissors') {
        result = 'win';
        scores.wins++;
    }
    //paper move structure
    if (userMove === 'paper' && pcMove === 'rock') {
        result = 'win';
        scores.wins++;
    }
    else if (userMove === 'paper' && pcMove === 'paper') {
        result = 'tie';
        scores.ties++;
    }
    else if (userMove === 'paper' && pcMove === 'scissors') {
        result = 'lose';
        scores.loses++;
    }
    //scissors move structure
    if (userMove === 'scissors' && pcMove === 'rock') {
        result = 'lose';
        scores.loses++;
    }
    else if (userMove === 'scissors' && pcMove === 'paper') {
        result = 'win';
        scores.wins++;
    }
    else if (userMove === 'scissors' && pcMove === 'scissors') {
        result = 'tie';
        scores.ties++;
    }
    saveToLocalStorage();
    console.log(result);

    resultEl.innerHTML = `you choosed <img src="imgs/${userMove}-emoji.JPEG"> and computer choosed <img src="imgs/${pcMove}-emoji.JPEG"> and you <strong class="result-word">${result}</strong>`;
    const resultWord = document.querySelector('.result-word');
    if (result === 'win') {
        resultWord.classList.toggle('win');
    }
    else if (result === 'lose') {
        resultWord.classList.toggle('lose')
    }
    else if (result === 'tie') {
        resultWord.classList.toggle('tie')
    }
    rednerScores();

}

//save scores in local sotrage(everytime user refresh or comes back to game it will show the result) 
function saveToLocalStorage() {
    localStorage.setItem('emtiaz', JSON.stringify(scores));
}
resetBut.hidden = true;
//make reset button interactive when pressing set all scores zero
resetBut.addEventListener('click', () => {
    scores = {
        loses: 0,
        wins: 0,
        ties: 0
    };
    saveToLocalStorage();
    alert(`All Scores Have Been Changed!
win : ${scores.wins}   loses : ${scores.loses}   tie : ${scores.ties}`)
    rednerScores();
})




//read scores from localstore and shows them
function rednerScores() {
    scoreEl.innerHTML = `win:${scores.wins} loses:${scores.loses} tie:${scores.ties}`;
}