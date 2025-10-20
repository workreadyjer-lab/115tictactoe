//Game state variables
let currentPlayer = 'X'; //Start with X
let gameBoard = ['', '', '', '', '', '', '', '', '']; //Track board state
let gameActive = true;

//score tracking
let playerXScore = 0;
let playerOScore = 0;
let tieScore = 0;

//get all the boxes and reset button
const boxes = document.querySelectorAll('.box');
const resetButton = document.getElementById('reset');
const playerBoxes = document.querySelectorAll('.player-box');
const tieBox = document.querySelector('.tie-box');

//Initialize score Display
updateScoreDisplay();

//Add click event listeners to all boxes
boxes.forEach((box, index) => {
    box.addEventListener('click', () => handleBoxClick(index, box));
});

//add click event listener to reset button
resetButton.addEventListener('click', resetGame);

//Handle Box click
function handleBoxClick(index, box){
    //check if box is already filled or game is inactive
    if (gameBoard[index] !== '' || !gameActive){
        return;
    }
    //fill the box with current players symbol
    gameBoard[index] = currentPlayer;

    //Add the image to the box
    if(currentPlayer === 'X'){
        box.innerHTML = '<img src="X.png" alt="X" style="width: 100%; height: 100%; object-fit: contain;">';
    } else {
        box.innerHTML = '<img src="O.png" alt="O" style="width: 100%; height: 100%; object-fit: contain;">';
    }

    //disable the box to prevent further clicks
    box.style.pointerEvents = 'none';

    //check for win or tie
    checkGameStatus();

    //switch to the other player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

//check game status(win detection and scoring)
function checkGameStatus() {
    const winningCombinations = [
        [0,1,2], [3,4,5], [6,7,8], // Rows
        [0,3,6], [1,4,7], [2,5,8], // Columns
        [0,4,8], [2,4,6]           // Diagonals
    ];

    //check for win
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
            gameActive = false;

            //update score
            if (gameBoard[a] === 'X') {
                playerXScore++;
            } else {
                playerOScore++;
            }

            updateScoreDisplay();
            
            // Highlight winning boxes 
            highlightWinningBoxes(combination);

            setTimeout(() => {
                alert(`Player ${gameBoard[a]} wins!`);
            }, 100);

            return;
        }
    }
    
    // Check for tie
    if (!gameBoard.includes('')) {
        gameActive = false;
        tieScore++;
        updateScoreDisplay();
        setTimeout(() => {
            alert("It's a tie!");
        }, 100);
    }
}

//update score display 
function updateScoreDisplay() {
    playerBoxes[0].innerHTML = `Player 1 (X)<br><span style="font-size: 0.8em;">${playerXScore} wins</span>`;
    playerBoxes[1].innerHTML = `Player 2 (O)<br><span style="font-size: 0.8em;">${playerOScore} wins</span>`;
    tieBox.innerHTML = `Ties<br><span style="font-size: 0.8em;">${tieScore}</span>`;
}

//Highlight Winning boxes
function highlightWinningBoxes(combination) {
    combination.forEach(index => {
        boxes[index].style.backgroundColor = '#90EE90'; //light green
    });
}

//reset the game 
function resetGame() {
    //reset Game state
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;

    //clear all boxes
    boxes.forEach(box => {
        box.innerHTML = '';
        box.style.pointerEvents = 'auto'; //re-enable clicking
        box.style.backgroundColor = '#fff'; //reset background color
    });
}