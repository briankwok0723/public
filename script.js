const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let score = 0;
let xVelocity = 0;
let yVelocity = 0;
let playerX = 10;
let playerY = 10;
let trail = [];
let tail = 5;

let appleX = 15;
let appleY = 15;

// Game loop
function game() {
    playerX += xVelocity;
    playerY += yVelocity;

    // Wrap around logic
    if (playerX < 0) {
        playerX = tileCount - 1;
    }
    if (playerX > tileCount - 1) {
        playerX = 0;
    }
    if (playerY < 0) {
        playerY = tileCount - 1;
    }
    if (playerY > tileCount - 1) {
        playerY = 0;
    }

    // Background
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Snake
    ctx.fillStyle = 'lime';
    for (let i = 0; i < trail.length; i++) {
        ctx.fillRect(trail[i].x * gridSize, trail[i].y * gridSize, gridSize - 2, gridSize - 2);

        // Self collision check (only if moving)
        if (trail[i].x === playerX && trail[i].y === playerY && (xVelocity !== 0 || yVelocity !== 0)) {
            resetGame();
        }
    }

    trail.push({ x: playerX, y: playerY });
    while (trail.length > tail) {
        trail.shift();
    }

    // Apple
    if (appleX === playerX && appleY === playerY) {
        tail++;
        score++;
        scoreElement.innerText = 'Score: ' + score;
        spawnApple();
    }

    ctx.fillStyle = 'red';
    ctx.fillRect(appleX * gridSize, appleY * gridSize, gridSize - 2, gridSize - 2);
}

function spawnApple() {
    appleX = Math.floor(Math.random() * tileCount);
    appleY = Math.floor(Math.random() * tileCount);

    // Check if apple spawns on snake body
    for (let i = 0; i < trail.length; i++) {
        if (trail[i].x === appleX && trail[i].y === appleY) {
            spawnApple();
            break;
        }
    }
}

function resetGame() {
    tail = 5;
    score = 0;
    scoreElement.innerText = 'Score: ' + score;
    // Don't reset position, just tail and score, maybe stop movement?
    // Usually snake games reset to center or just continue moving.
    // Let's reset position to center and stop moving for a cleaner restart.
    playerX = 10;
    playerY = 10;
    xVelocity = 0;
    yVelocity = 0;
}

function keyPush(evt) {
    switch (evt.key) {
        case "ArrowLeft":
            if (xVelocity === 1) return; // Prevent reversing directly
            xVelocity = -1;
            yVelocity = 0;
            break;
        case "ArrowUp":
            if (yVelocity === 1) return;
            xVelocity = 0;
            yVelocity = -1;
            break;
        case "ArrowRight":
            if (xVelocity === -1) return;
            xVelocity = 1;
            yVelocity = 0;
            break;
        case "ArrowDown":
            if (yVelocity === -1) return;
            xVelocity = 0;
            yVelocity = 1;
            break;
    }
}

document.addEventListener('keydown', keyPush);

setInterval(game, 1000 / 15); // 15 FPS
