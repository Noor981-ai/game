class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.scores = { X: 0, O: 0 };
        
        this.winningConditions = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];
        
        this.initializeGame();
    }
    
    initializeGame() {
        const cells = document.querySelectorAll('.cell');
        const resetBtn = document.getElementById('resetBtn');
        const gameStatus = document.getElementById('gameStatus');
        
        cells.forEach(cell => {
            cell.addEventListener('click', () => this.handleCellClick(cell));
        });
        
        resetBtn.addEventListener('click', () => this.resetGame());
        
        this.updateDisplay();
    }
    
    handleCellClick(cell) {
        const index = parseInt(cell.getAttribute('data-index'));
        
        if (this.board[index] !== '' || !this.gameActive) {
            return;
        }
        
        this.board[index] = this.currentPlayer;
        cell.textContent = this.currentPlayer;
        cell.classList.add(this.currentPlayer.toLowerCase());
        
        if (this.checkWinner()) {
            this.gameActive = false;
            this.scores[this.currentPlayer]++;
            this.highlightWinningCells();
            this.updateDisplay();
            gameStatus.textContent = `Player ${this.currentPlayer} Wins! 🎉`;
            gameStatus.classList.add('winner');
            return;
        }
        
        if (this.checkDraw()) {
            this.gameActive = false;
            this.updateDisplay();
            gameStatus.textContent = "It's a Draw! 🤝";
            gameStatus.classList.add('draw');
            return;
        }
        
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
        this.updateDisplay();
    }
    
    checkWinner() {
        return this.winningConditions.some(condition => {
            const [a, b, c] = condition;
            if (this.board[a] && 
                this.board[a] === this.board[b] && 
                this.board[a] === this.board[c]) {
                this.winningCells = condition;
                return true;
            }
            return false;
        });
    }
    
    checkDraw() {
        return this.board.every(cell => cell !== '');
    }
    
    highlightWinningCells() {
        if (this.winningCells) {
            this.winningCells.forEach(index => {
                const cell = document.querySelector(`[data-index="${index}"]`);
                cell.classList.add('winning');
            });
        }
    }
    
    updateDisplay() {
        const playerIndicator = document.getElementById('player-indicator');
        const scoreX = document.getElementById('score-x');
        const scoreO = document.getElementById('score-o');
        const gameStatus = document.getElementById('gameStatus');
        
        if (this.gameActive) {
            playerIndicator.textContent = `Player ${this.currentPlayer}'s Turn`;
        } else {
            playerIndicator.textContent = 'Game Over';
        }
        
        scoreX.textContent = this.scores.X;
        scoreO.textContent = this.scores.O;
    }
    
    resetGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.winningCells = null;
        
        const cells = document.querySelectorAll('.cell');
        const gameStatus = document.getElementById('gameStatus');
        
        cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'winning');
        });
        
        gameStatus.textContent = '';
        gameStatus.classList.remove('winner', 'draw');
        
        this.updateDisplay();
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});


