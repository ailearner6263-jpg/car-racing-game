const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

// Game State
let score = 0;
let gameSpeed = 5;
let isGameOver = false;

// Player Object
const player = {
    x: 175,
    y: 500,
    width: 50,
    height: 80,
    color: '#00ffcc',
    speed: 7
};

// Controls
const keys = {
    ArrowLeft: false,
    ArrowRight: false
};

// Event Listeners for Movement
document.addEventListener('keydown', (e) => {
    if (e.key in keys) keys[e.key] = true;
});

document.addEventListener('keyup', (e) => {
    if (e.key in keys) keys[e.key] = false;
});

// Enemy Cars Array
const enemies = [];

function spawnEnemy() {
    const laneWidth = canvas.width / 3;
    const randomLane = Math.floor(Math.random() * 3); // 3 lanes logic
    let enemyX = randomLane * laneWidth + (laneWidth - 50) / 2;

    enemies.push({
        x: enemyX,
        y: -100,
        width: 50,
        height: 80,
        color: '#ff3366'
    });
}

// Collision Logic
function checkCollision(rect1, rect2) {
    return (
        rect1.x < rect2.x + rect2.width &&
        rect1.x + rect1.width > rect2.x &&
        rect1.y < rect2.y + rect2.height &&
        rect1.y + rect1.height > rect2.y
    );
}

// Main Game Loop
function update() {
    if (isGameOver) return;

    // Clear Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Road Markings (Simple Animation)
    ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
    ctx.setLineDash([20, 20]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 3, 0);
    ctx.lineTo(canvas.width / 3, canvas.height);
    ctx.moveTo((canvas.width / 3) * 2, 0);
    ctx.lineTo((canvas.width / 3) * 2, canvas.height);
    ctx.stroke();

    // Player Movement
    if (keys.ArrowLeft && player.x > 0) player.x -= player.speed;
    if (keys.ArrowRight && player.x < canvas.width - player.width) player.x += player.speed;

    // Draw Player Car
    ctx.fillStyle = player.color;
    ctx.shadowBlur = 15;
    ctx.shadowColor = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
    ctx.shadowBlur = 0; // Reset shadow for other elements

    // Handle Enemies
    for (let i = 0; i < enemies.length; i++) {
        let enemy = enemies[i];
        enemy.y += gameSpeed;

        // Draw Enemy Car
        ctx.fillStyle = enemy.color;
        ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);

        // Check for Crash
        if (checkCollision(player, enemy)) {
            isGameOver = true;
            alert(`CRASHED! Final Score: ${score}`);
            location.reload();
        }

        // Score Update and Removal
        if (enemy.y > canvas.height) {
            enemies.splice(i, 1);
            i--;
            score += 10;
            scoreElement.innerText = score;
            gameSpeed += 0.1; // Speed up the game slowly
        }
    }

    // Spawn rate
    if (Math.random() < 0.02) spawnEnemy();

    requestAnimationFrame(update);
}

// Launch Game
update();const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

// Game State
let score = 0;
let gameSpeed = 5;
let isGameOver = false;

// Player Object
const player = {
    x: 175,
    y: 500,
    width: 50,
    height: 80,
    color: '#00ffcc',
    speed: 7
};

// Controls
const keys = {
    ArrowLeft: false,
    ArrowRight: false
};

// Event Listeners for Movement
document.addEventListener('keydown', (e) => {
    if (e.key in keys) keys[e.key] = true;
});

document.addEventListener('keyup', (e) => {
    if (e.key in keys) keys[e.key] = false;
});

// Enemy Cars Array
const enemies = [];

function spawnEnemy() {
    const laneWidth = canvas.width / 3;
    const randomLane = Math.floor(Math.random() * 3); // 3 lanes logic
    let enemyX = randomLane * laneWidth + (laneWidth - 50) / 2;

    enemies.push({
        x: enemyX,
        y: -100,
        width: 50,
        height: 80,
        color: '#ff3366'
    });
}

// Collision Logic
function checkCollision(rect1, rect2) {
    return (
        rect1.x < rect2.x + rect2.width &&
        rect1.x + rect1.width > rect2.x &&
        rect1.y < rect2.y + rect2.height &&
        rect1.y + rect1.height > rect2.y
    );
}

// Main Game Loop
function update() {
    if (isGameOver) return;

    // Clear Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Road Markings (Simple Animation)
    ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
    ctx.setLineDash([20, 20]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 3, 0);
    ctx.lineTo(canvas.width / 3, canvas.height);
    ctx.moveTo((canvas.width / 3) * 2, 0);
    ctx.lineTo((canvas.width / 3) * 2, canvas.height);
    ctx.stroke();

    // Player Movement
    if (keys.ArrowLeft && player.x > 0) player.x -= player.speed;
    if (keys.ArrowRight && player.x < canvas.width - player.width) player.x += player.speed;

    // Draw Player Car
    ctx.fillStyle = player.color;
    ctx.shadowBlur = 15;
    ctx.shadowColor = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
    ctx.shadowBlur = 0; // Reset shadow for other elements

    // Handle Enemies
    for (let i = 0; i < enemies.length; i++) {
        let enemy = enemies[i];
        enemy.y += gameSpeed;

        // Draw Enemy Car
        ctx.fillStyle = enemy.color;
        ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);

        // Check for Crash
        if (checkCollision(player, enemy)) {
            isGameOver = true;
            alert(`CRASHED! Final Score: ${score}`);
            location.reload();
        }

        // Score Update and Removal
        if (enemy.y > canvas.height) {
            enemies.splice(i, 1);
            i--;
            score += 10;
            scoreElement.innerText = score;
            gameSpeed += 0.1; // Speed up the game slowly
        }
    }

    // Spawn rate
    if (Math.random() < 0.02) spawnEnemy();

    requestAnimationFrame(update);
}

// Launch Game
update();