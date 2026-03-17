const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('reset-btn');
const newBtn = document.getElementById('new-btn');
const refreshBtn = document.getElementById('refresh-btn');
const scoreXText = document.getElementById('score-x');
const scoreOText = document.getElementById('score-o');

// Add listener right away or in initializeGame?
// Let's add it here for simplicity or inside initializeGame.
// initializeGame is called immediately.
// Let's add to initializeGame to keep it grouped.

const winConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = false;
let scoreX = 0;
let scoreO = 0;

initializeGame();

function initializeGame() {
    cells.forEach(cell => cell.addEventListener('click', cellClicked));
    resetBtn.addEventListener('click', restartMatch);
    newBtn.addEventListener('click', restartGame);
    refreshBtn.addEventListener('click', () => window.location.reload());
    updateStatus();
    running = true;
}

function cellClicked() {
    const cellIndex = this.getAttribute('data-index');

    if (options[cellIndex] !== "" || !running) {
        return;
    }

    updateCell(this, cellIndex);
    checkWinner();
}

function updateCell(cell, index) {
    options[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase()); // Adds 'x' or 'o' class for styling/animations
}

function changePlayer() {
    currentPlayer = (currentPlayer === "X") ? "O" : "X";
    updateStatus();
}

function updateStatus() {
    const playerClass = currentPlayer === 'X' ? 'player-x' : 'player-o';
    statusText.innerHTML = `Player <span class="${playerClass}">${currentPlayer}</span>'s turn`;
}

function checkWinner() {
    let roundWon = false;
    let winningCells = [];

    for (let i = 0; i < winConditions.length; i++) {
        const condition = winConditions[i];
        const cellA = options[condition[0]];
        const cellB = options[condition[1]];
        const cellC = options[condition[2]];

        if (cellA === "" || cellB === "" || cellC === "") {
            continue;
        }
        if (cellA === cellB && cellB === cellC) {
            roundWon = true;
            winningCells = condition;
            break;
        }
    }

    if (roundWon) {
        const playerClass = currentPlayer === 'X' ? 'player-x' : 'player-o';
        statusText.innerHTML = `Player <span class="${playerClass}">${currentPlayer}</span> wins! 🎉`;
        running = false;

        if (currentPlayer === 'X') {
            scoreX++;
            scoreXText.textContent = scoreX;
        } else {
            scoreO++;
            scoreOText.textContent = scoreO;
        }

        // Highlight winning cells
        winningCells.forEach(index => {
            cells[index].classList.add('winner');
        });

        newBtn.classList.remove('hidden');
    } else if (!options.includes("")) {
        statusText.innerHTML = `It's a draw! 🤝`;
        running = false;
        newBtn.classList.remove('hidden');
    } else {
        changePlayer();
    }
}

function restartMatch() {
    scoreX = 0;
    scoreO = 0;
    scoreXText.textContent = scoreX;
    scoreOText.textContent = scoreO;
    restartGame();
}

function restartGame() {
    currentPlayer = "X";
    options = ["", "", "", "", "", "", "", "", ""];
    updateStatus();
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove('x', 'o', 'winner');
    });
    newBtn.classList.add('hidden');
    running = true;
}
