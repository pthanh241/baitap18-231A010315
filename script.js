const cardsData = ['A', 'A', 'B', 'B', 'C', 'C', 'D', 'D'];
let cards = [];
let flippedCards = [];
let moves = 0;
let matchedPairs = 0;

const gameBoard = document.getElementById('game-board');
const movesDisplay = document.getElementById('moves');
const resetButton = document.getElementById('reset');

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function createCard(content) {
    const card = document.createElement('div');
    card.classList.add('card');

    const inner = document.createElement('div');
    inner.classList.add('card-inner');

    const front = document.createElement('div');
    front.classList.add('card-front');
    front.textContent = '?';

    const back = document.createElement('div');
    back.classList.add('card-back');
    back.textContent = content;

    inner.appendChild(front);
    inner.appendChild(back);
    card.appendChild(inner);

    card.addEventListener('click', flipCard);
    return card;
}

function initGame() {
    cards = shuffle([...cardsData]);
    gameBoard.innerHTML = '';
    cards.forEach(content => {
        gameBoard.appendChild(createCard(content));
    });
    flippedCards = [];
    moves = 0;
    matchedPairs = 0;
    updateMoves();
}

function updateMoves() {
    movesDisplay.textContent = `Số lượt: ${moves}`;
}

function flipCard() {
    if (flippedCards.length < 2 && !this.classList.contains('flipped') && !this.classList.contains('matched')) {
        this.classList.add('flipped');
        flippedCards.push(this);

        if (flippedCards.length === 2) {
            moves++;
            updateMoves();
            checkMatch();
        }
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    const content1 = card1.querySelector('.card-back').textContent;
    const content2 = card2.querySelector('.card-back').textContent;

    if (content1 === content2) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        if (matchedPairs === cardsData.length / 2) {
            setTimeout(() => alert('Bạn thắng!'), 500);
        }
        flippedCards = [];
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

resetButton.addEventListener('click', initGame);

initGame();