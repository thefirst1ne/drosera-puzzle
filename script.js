const puzzleContainer = document.getElementById("puzzle-container");
const resultDiv = document.getElementById("result");

const imageURL = "logo.jpg"; // put your logo file in the same folder
const gridSize = 4;
let tiles = [];
let firstClick = null;
let moves = 0;

// Create tiles
function createTiles() {
  tiles = [];
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      const index = row * gridSize + col;
      const tile = document.createElement("div");
      tile.classList.add("tile");
      tile.style.backgroundImage = `url(${imageURL})`;
      tile.style.backgroundPosition = `-${col * 100}px -${row * 100}px`;
      tile.dataset.index = index;
      tiles.push(tile);
    }
  }
}

// Shuffle tiles
function shuffle(array) {
  let shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Render puzzle
function renderPuzzle() {
  puzzleContainer.innerHTML = "";
  tiles.forEach((tile, i) => {
    tile.onclick = () => handleTileClick(i);
    puzzleContainer.appendChild(tile);
  });
}

// Handle tile clicks
function handleTileClick(i) {
  if (firstClick === null) {
    firstClick = i;
    tiles[i].classList.add("selected");
  } else {
    tiles[firstClick].classList.remove("selected");
    swapTiles(firstClick, i);
    firstClick = null;
    moves++;
    checkWin();
  }
}

// Swap tiles
function swapTiles(i, j) {
  [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  renderPuzzle();
}

// Check win
function checkWin() {
  const solved = tiles.every((tile, i) => tile.dataset.index == i);
  if (solved) {
    resultDiv.innerHTML = `
      <h3>🎉 Congratulations! You solved it in ${moves} moves!</h3>
      <button onclick="shareOnX()">Share on X</button>
    `;
  }
}

// Share on X
function shareOnX() {
  const text = `I just solved this puzzle in ${moves} moves — built by @tfirt1ne Can you beat my score?`;
  const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
}

// Initialize game
createTiles();
tiles = shuffle(tiles);
renderPuzzle();
