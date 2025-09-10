const box = document.querySelectorAll('.box')
const winMessage = document.querySelector('.win-message')
const playerXScore = document.querySelector('.player-x-score')
const playerOScore = document.querySelector('.player-o-score')
const drawScore = document.querySelector('.draw')
const newGameBtn = document.getElementById('newGameBtn')

//ii.Creating a board array with 9 values, all set to null
const board = Array(9).fill(null)

let scoreX = 0;
let scoreO = 0;
let draw = 0;
let i = 0;
let gameActive = true;

//iii.Creating an array having all winning combinations for a symbol
const winningPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];
//iv.Running game based on the user clicks on the boxes
box.forEach((f, index) => {
    f.addEventListener('click', () => {
        if (!gameActive || board[index] !== null) return;

        //01.Placing the symbols in the boxes
        let player = (i % 2 == 0) ? 'X' : 'O';
        f.innerHTML = `<p style="color: #E2BE00;" class='symbol'>${player}</p>`;
        let placeSymbol = new Audio('assets/ding2-89720.mp3');
        placeSymbol.play();
        f.style.pointerEvents = 'none'; //Disabling further clicks on the box
        board[index] = player; //Adding X or O to the board array at the clicked index
        i++;

        //02.Logic for winning the game
        //=>check every (3 element) array in win pattern, for any board[pos] if all the positions match that player will win
        if (winningPatterns.some(pattern =>
            pattern.every(pos => board[pos] === player))) {

            winMessage.innerHTML = `<p>Player ${player} Wins 🎊</p>`
            setTimeout(() => {
                let win = new Audio('assets/level-win-6416.mp3');
                win.play();
            }, 300);

            if (player === 'X') {
                scoreX++;
                playerXScore.textContent = scoreX;
            } else {
                scoreO++;
                playerOScore.textContent = scoreO;
            }
            gameActive = false;

        }

        //03.Logic if the game is drawn
        if (i === 9 && !winningPatterns.some(pattern =>
            pattern.every(pos => board[pos] === 'X') ||
            pattern.every(pos => board[pos] ==='O'))) {

            draw++; //=>incrementing draw if now one wins
            winMessage.innerHTML = `<p>Ohh! the game is drawn 😞</p>` //=>showing draw message
            const drawSound = new Audio('assets/game-draw.mp3');
            drawSound.play()

            //Setting 'i' back to 0 which controls which symbol would be placed
            i = 0;
            drawScore.textContent = draw;
        }

        //04.Starting new game
        newGameBtn.addEventListener('click', () => {
            const newGameSound = new Audio('assets/game-start-317318.mp3');
            newGameSound.play();

            board.fill(null)
            box.forEach((f) => {
                f.innerHTML = ""
                f.style.pointerEvents = 'auto'
            }
            )

            winMessage.innerHTML = `<p style="color: #2B0040;">.</p>`
            gameActive = true;//after new game is start setting gameActive=true
            
            i = 0;
        })

    })
})


