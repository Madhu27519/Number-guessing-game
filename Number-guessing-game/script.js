
let secretNumber;
let attemptsLeft;
let score = 0;
let gameOver = false;

// Start a new game
function restartGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;

    attemptsLeft = Number(
        document.getElementById("difficulty").value
    );

    gameOver = false;

    document.getElementById("attempts").textContent = attemptsLeft;
    document.getElementById("score").textContent = score;
    document.getElementById("message").textContent = "Start guessing!";
    document.getElementById("guess").value = "";
    document.getElementById("guess").disabled = false;
}

// Check the user's guess
function checkGuess() {

    if (gameOver) return;

    let guess = Number(document.getElementById("guess").value);
    let message = document.getElementById("message");

    if (!guess || guess < 1 || guess > 100) {
        message.textContent = "Enter a number between 1 and 100!";
        return;
    }

    attemptsLeft--;

    if (guess === secretNumber) {

        message.textContent = "🎉 Congratulations! You Won!";
        score += attemptsLeft + 10;
        gameOver = true;

    } else if (guess > secretNumber) {

        message.textContent = "📉 Too High! Try a smaller number.";

    } else {

        message.textContent = "📈 Too Low! Try a bigger number.";
    }

    if (!gameOver && attemptsLeft === 0) {
        message.textContent =
            "😢 Game Over! The number was " + secretNumber;
        gameOver = true;
    }

    document.getElementById("attempts").textContent = attemptsLeft;
    document.getElementById("score").textContent = score;

    if (gameOver) {
        document.getElementById("guess").disabled = true;
    }
}

// Restart when difficulty changes
document.getElementById("difficulty").addEventListener(
    "change", restartGame
);

// Start the first game
restartGame();
