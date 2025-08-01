 var board = ['', '', '', '', '', '', '', '', ''];
        var currentPlayer = 'X';
        var gameActive = true;
        var messageElement = document.getElementById('message');
        var currentPlayerDisplay = document.getElementById('currentPlayerDisplay');
        var scores = { X: 0, O: 0, draw: 0 };

        
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            for (let i = 0; i < 20; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 3 + 's';
                particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
                particlesContainer.appendChild(particle);
            }
        }

        function updateCurrentPlayerDisplay() {
            currentPlayerDisplay.textContent = currentPlayer;
            currentPlayerDisplay.className = currentPlayer === 'X' ? 'player-x' : 'player-o';
        }

        function updateScores() {
            document.getElementById('scoreX').textContent = scores.X;
            document.getElementById('scoreO').textContent = scores.O;
            document.getElementById('scoreDraw').textContent = scores.draw;
        }

        function handleMove(event) {
            var cell = event.target;
            if (!cell.classList.contains('cell')) return;
            
            var index = cell.getAttribute('data-index');

            if (board[index] === '' && gameActive) {
                board[index] = currentPlayer;
                cell.textContent = currentPlayer;
                cell.classList.add(currentPlayer.toLowerCase());
                
                var winner = checkWin();
                if (winner) {
                    highlightWinningCells(winner.pattern);
                    messageElement.textContent = `🎉 Joueur ${winner.player} a gagné ! 🎉`;
                    messageElement.className = 'win-message';
                    scores[winner.player]++;
                    updateScores();
                    gameActive = false;
                } else if (board.indexOf('') === -1) {
                    messageElement.textContent = '🤝 Match nul ! 🤝';
                    messageElement.className = 'draw-message';
                    scores.draw++;
                    updateScores();
                    gameActive = false;
                } else {
                    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                    updateCurrentPlayerDisplay();
                    messageElement.textContent = `Au tour de ${currentPlayer} !`;
                    messageElement.className = '';
                }
            }
        }

        function checkWin() {
            var winPatterns = [
                [0, 1, 2], [3, 4, 5], [6, 7, 8], 
                [0, 3, 6], [1, 4, 7], [2, 5, 8], 
                [0, 4, 8], [2, 4, 6] 
            ];

            for (var i = 0; i < winPatterns.length; i++) {
                var [a, b, c] = winPatterns[i];
                if (board[a] !== '' && board[a] === board[b] && board[a] === board[c]) {
                    return { player: board[a], pattern: winPatterns[i] };
                }
            }
            return null;
        }

        function highlightWinningCells(pattern) {
            pattern.forEach(index => {
                document.querySelector(`[data-index="${index}"]`).classList.add('winning');
            });
        }

        function resetGame() {
            board = ['', '', '', '', '', '', '', '', ''];
            currentPlayer = 'X';
            gameActive = true;
            messageElement.textContent = 'Que le meilleur gagne ! 🏆';
            messageElement.className = '';
            updateCurrentPlayerDisplay();
            
            // Nettoyer toutes les cellules
            document.querySelectorAll('.cell').forEach(cell => {
                cell.textContent = '';
                cell.className = 'cell';
            });
        }

    
        createParticles();
        updateCurrentPlayerDisplay();
        updateScores();