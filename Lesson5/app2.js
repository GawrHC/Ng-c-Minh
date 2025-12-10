const cards = [
  { name: 'apple', img: 'apple.png' },
  { name: 'banana', img: 'banana.png' },
  { name: 'apple', img: 'apple.png' },
  { name: 'banana', img: 'banana.png' },
];

cards.sort(() => 0.5 - Math.random());

const grid = document.querySelector('.grid');
let score = 0;
let chosenCards = [];

function createBoard() {
  cards.forEach((card, index) => {
    const cardElement = document.createElement('img');
    cardElement.setAttribute('src', 'back.png');
    cardElement.setAttribute('data-id', index);
    cardElement.classList.add('card');
    cardElement.addEventListener('click', flipCard);
    grid.appendChild(cardElement);
  });
}

function flipCard() {
  const cardId = this.getAttribute('data-id');
  this.setAttribute('src', cards[cardId].img);
  chosenCards.push({ id: cardId, element: this });

  if (chosenCards.length === 2) {
    setTimeout(checkMatch, 500);
  }
}

function checkMatch() {
  const [first, second] = chosenCards;
  if (cards[first.id].name === cards[second.id].name) {
    first.element.style.visibility = 'hidden';
    second.element.style.visibility = 'hidden';
    score++;
    document.getElementById('score').textContent = `Score: ${score}`;
  } else {
    first.element.setAttribute('src', 'back.png');
    second.element.setAttribute('src', 'back.png');
    alert('Không giống nhau!');
  }
  chosenCards = [];
}

createBoard();