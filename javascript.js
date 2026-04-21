let currentPlayer = 'X'; // Start with Player X
let board = ['', '', '', '', '', '', '', '', '']; // Board state

// Function to handle a player's move
function makeMove(index) {
    if (board[index - 1] === '') {
        board[index - 1] = currentPlayer;
        document.getElementById(`b${index}`).value = currentPlayer;
        checkWinner();
        currentPlayer = (currentPlayer === 'X') ? 'O' : 'X'; // Switch turn
        document.getElementById('player-turn').textContent = `Player ${currentPlayer}'s turn`; // Update turn text
    }
}

// Function to reset the game
function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    for (let i = 1; i <= 9; i++) {
        document.getElementById(`b${i}`).value = '';
    }
    currentPlayer = 'X';
    document.getElementById('player-turn').textContent = `Player X's turn`;
    document.getElementById('print').textContent = '';
}

// Function to check the winner
function checkWinner() {
    const winningCombinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontal
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Vertical
        [0, 4, 8], [2, 4, 6] // Diagonal
    ];
    
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            document.getElementById('print').textContent = `Player ${board[a]} wins!`;
            return;
        }
    }

    if (!board.includes('')) {
        document.getElementById('print').textContent = 'It\'s a draw!';
    }
}
