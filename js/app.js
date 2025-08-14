/*-------------------------------- Constants --------------------------------*/
// Cached element references
const squareEls = document.querySelectorAll(".sqr");
const messageEl = document.querySelector("#message");

console.log(squareEls, messageEl);


/*---------------------------- Variables (state) ----------------------------*/
let board;
let turn;
let winner;
let tie;


/*-------------------------------- Functions --------------------------------*/
function init() {
  console.log('init() has run');
  board = Array(9).fill('');
  turn = 'X';
  winner = false;
  tie = false;
  render();
}

function render() {
         updateBoard();
           updateMessage();
}

function updateBoard() {
  board.forEach((cell, idx) => {
    squareEls[idx].textContent = cell;
  });
}

function updateMessage() {
  if (!winner && !tie) {
         messageEl.textContent = `Turn: ${turn}`;
 } else if (!winner && tie) {
    messageEl.textContent = "It's a tie!";
} else {
      messageEl.textContent = `Congratulations, ${turn} won!`;
  }
}

function handleClick(evt) {
  const sq = evt.target;
    const idx = parseInt(sq.id.replace('sq', ''), 10);
      if (board[idx] || winner) return;
  placePiece(idx);
    checkForWinner();
  checkForTie();
  switchPlayerTurn();
  render();
}

function placePiece(idx) {
    board[idx] = turn;
  console.log(board);
}

const winningCombos = [
  [0, 1, 2],  [3, 4, 5], [6, 7, 8],
  [0, 3, 6],  [1, 4, 7], [2, 5, 8],
  [0, 4, 8],  [2, 4, 6]
];

function checkForWinner() {
  winningCombos.forEach(combo => {
    const [a, b, c] = combo;
    if (
    board[a] !== '' &&
 board[a] === board[b] &&
      board[a] === board[c]
    ) {
      winner = true;
    }
  });
  console.log('winner?', winner);
}

function checkForTie() {
  if (winner) return;
     if (board.every(cell => cell !== '')) {
    tie = true;
  }
        console.log('tie?', tie);
}

function switchPlayerTurn() {
      if (winner) return;
turn = turn === 'X' ? 'O' : 'X';
     console.log('turn now:', turn);
}


/*----------------------------- Event Listeners -----------------------------*/
window.addEventListener('load', init);


squareEls.forEach(sq => sq.addEventListener('click', handleClick));


