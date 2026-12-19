const cells = [...document.querySelectorAll('.cell')];
const statusText = document.querySelector('#game-status');
const restartButton = document.querySelector('#restart-button');
const resetScoreButton = document.querySelector('#reset-score-button');
const scoreX = document.querySelector('#score-x');
const scoreO = document.querySelector('#score-o');
const scoreDraw = document.querySelector('#score-draw');

const winningLines = Object.freeze([
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
]);

let board = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;
let scores = { X: 0, O: 0, draw: 0 };

function findWinningLine() {
  return winningLines.find(([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]);
}

function isDraw() {
  return board.every(Boolean) && !findWinningLine();
}

function playTurn(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);
  if (!Number.isInteger(index) || index < 0 || index >= board.length || gameOver || board[index]) return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer === 'X' ? 'mark-x' : 'mark-o');
  cell.setAttribute('aria-label', `${cell.getAttribute('aria-label')}, ${currentPlayer}`);
  cell.disabled = true;

  const winningLine = findWinningLine();
  if (winningLine) {
    gameOver = true;
    winningLine.forEach((winningIndex) => cells[winningIndex].classList.add('winner'));
    cells.forEach((boardCell) => { boardCell.disabled = true; });
    scores[currentPlayer] += 1;
    updateScore();
    statusText.textContent = `Player ${currentPlayer} wins with three in a row!`;
    return;
  }

  if (isDraw()) {
    gameOver = true;
    cells.forEach((boardCell) => { boardCell.disabled = true; });
    scores.draw += 1;
    updateScore();
    statusText.textContent = "It's a draw!";
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function updateScore() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
  scoreDraw.textContent = scores.draw;
}

function resetScores() {
  scores = { X: 0, O: 0, draw: 0 };
  updateScore();
  restartGame();
}

function restartGame() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameOver = false;
  statusText.textContent = "Player X's turn";

  cells.forEach((cell, index) => {
    const row = Math.floor(index / 3) + 1;
    const column = (index % 3) + 1;
    cell.textContent = '';
    cell.disabled = false;
    cell.classList.remove('mark-x', 'mark-o', 'winner');
    cell.setAttribute('aria-label', `Row ${row}, column ${column}`);
  });
  cells[0].focus();
}

cells.forEach((cell) => cell.addEventListener('click', playTurn));
restartButton.addEventListener('click', restartGame);
resetScoreButton.addEventListener('click', resetScores);
