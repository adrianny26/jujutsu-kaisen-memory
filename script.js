document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('gameBoard');
    const timerElement = document.getElementById('timer');
    const modal = document.getElementById('resultModal');
    const resultImage = document.getElementById('resultImage');
    const restartButton = document.getElementById('restartButton');

    const cardImages = ['1.gif', '2.webp', '3.webp', '4.jpeg', '5.jpeg', '6.jpeg', '7.jpeg', '8.jpeg'];
    
    let cards = [];
    let flippedCards = [];
    let matchedPairs = 0;
    let lockBoard = false;
    let timer;
    let timeLeft = 60;

    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function createBoard() {
        gameBoard.innerHTML = '';
        matchedPairs = 0;
        timeLeft = 60;
        timerElement.textContent = timeLeft;

        const cardSet = [...cardImages, ...cardImages];
        shuffle(cardSet);

        cardSet.forEach(imageName => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.dataset.name = imageName;

            card.innerHTML = `
                <div class="card-face card-front">
                    <img src="img/${imageName}" alt="Card Front">
                </div>
                <div class="card-face card-back"></div>
            `;

            card.addEventListener('click', flipCard);
            gameBoard.appendChild(card);
        });
    }

    function startTimer() {
        clearInterval(timer);
        timer = setInterval(() => {
            timeLeft--;
            timerElement.textContent = timeLeft;
            if (timeLeft <= 0) {
                clearInterval(timer);
                endGame(false);
            }
        }, 1000);
    }

    function flipCard() {
        if (lockBoard || this.classList.contains('is-flipped') || flippedCards.length === 2) return;

        this.classList.add('is-flipped');
        flippedCards.push(this);

        if (flippedCards.length === 2) {
            checkForMatch();
        }
    }

    function checkForMatch() {
        lockBoard = true;
        const [card1, card2] = flippedCards;

        if (card1.dataset.name === card2.dataset.name) {
            disableCards();
        } else {
            unflipCards();
        }
    }

    function disableCards() {
        const [card1, card2] = flippedCards;
        card1.removeEventListener('click', flipCard);
        card2.removeEventListener('click', flipCard);
        card1.classList.add('matched');
        card2.classList.add('matched');
        
        matchedPairs++;
        resetBoard();

        if (matchedPairs === cardImages.length) {
            clearInterval(timer);
            endGame(true);
        }
    }

    function unflipCards() {
        setTimeout(() => {
            flippedCards.forEach(card => card.classList.remove('is-flipped'));
            resetBoard();
        }, 1200);
    }

    function resetBoard() {
        [flippedCards, lockBoard] = [[], false];
    }

    function endGame(isWin) {
        modal.classList.add('visible');
        if (isWin) {
            resultImage.src = 'https://areajugones.sport.es/wp-content/uploads/2022/04/jujutsu-kaisen-1.jpg.webp';
            resultImage.alt = 'Ganaste';
        } else {
            resultImage.src = 'https://gestion.pe/resizer/v2/P72DVDA4YJBR5GTNOJHQACIT2M.jpg?auth=9a8b0490e646020cc73a7698ad8295b630c09da2383d10398f369936d8a66357&width=3600&height=2430&quality=75&smart=true';
            resultImage.alt = 'Perdiste';
        }
    }

    function restartGame() {
        modal.classList.remove('visible');
        lockBoard = false;
        clearInterval(timer);
        createBoard();
        startTimer();
    }

    restartButton.addEventListener('click', restartGame);

    // Initial game start
    createBoard();
    startTimer();
});
