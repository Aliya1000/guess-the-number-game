
// GUESS THE NUMBER - UPGRADED VERSION
// Part 1: Core Game Logic with Difficulty Levels, Timer, and Sound Effects
// ---------- DOM ELEMENTS ----------

const difficulty = document.getElementById("difficulty");
const startGameBtn = document.getElementById("startGame");
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const hintBtn = document.getElementById("hintBtn");
const restartBtn = document.getElementById("restartBtn");
const playAgainBtn = document.getElementById("playAgain");

const message = document.getElementById("message");
const temperature = document.getElementById("temperature");

const attemptsEl = document.getElementById("attempts");
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const timerEl = document.getElementById("timer");

const guessHistory = document.getElementById("guessHistory");

const bestScoreEl = document.getElementById("bestScore");

const gamesPlayedEl = document.getElementById("gamesPlayed");
const gamesWonEl = document.getElementById("gamesWon");
const avgAttemptsEl = document.getElementById("avgAttempts");

const achievementList =
document.getElementById("achievementList");

const winScreen =
document.getElementById("winScreen");

const finalNumber =
document.getElementById("finalNumber");

const finalAttempts =
document.getElementById("finalAttempts");

const finalScore =
document.getElementById("finalScore");

const finalTime =
document.getElementById("finalTime");

const earnedAchievement =
document.getElementById("earnedAchievement");

const themeToggle =
document.getElementById("themeToggle");

// ---------- AUDIO ----------

const clickSound =
document.getElementById("clickSound");

const wrongSound =
document.getElementById("wrongSound");

const winSound =
document.getElementById("winSound");

// ---------- GAME VARIABLES ----------

let secretNumber = 0;
let maxNumber = 100;

let attempts = 0;
let score = 100;
let lives = 10;

let guesses = [];

let gameStarted = false;
let gameOver = false;

let timer = 0;
let timerInterval = null;

let hintCount = 0;

// ---------- LOCAL STORAGE ----------

let bestScore =
Number(localStorage.getItem("bestScore")) || 0;

let gamesPlayed =
Number(localStorage.getItem("gamesPlayed")) || 0;

let gamesWon =
Number(localStorage.getItem("gamesWon")) || 0;

let totalAttempts =
Number(localStorage.getItem("totalAttempts")) || 0;

let achievements =
JSON.parse(
localStorage.getItem("achievements")
) || [];

// ---------- LOAD DATA ----------

bestScoreEl.textContent = bestScore;

gamesPlayedEl.textContent = gamesPlayed;

gamesWonEl.textContent = gamesWon;

avgAttemptsEl.textContent =
gamesWon === 0
? 0
: Math.round(totalAttempts / gamesWon);

// ---------- DISABLE CONTROLS ----------

guessBtn.disabled = true;
hintBtn.disabled = true;

// ---------- WELCOME MESSAGE ----------

message.textContent =
"Select difficulty and click Start Game";

temperature.textContent = "";

timerEl.textContent = "0s";

// ---------- SHOW SAVED ACHIEVEMENTS ----------

function loadAchievements() {

    achievementList.innerHTML = "";

    if (achievements.length === 0) {

        const li =
        document.createElement("li");

        li.textContent =
        "No achievements yet";

        achievementList.appendChild(li);

        return;
    }

    achievements.forEach(item => {

        const li =
        document.createElement("li");

        li.textContent = item;

        achievementList.appendChild(li);

    });
}

loadAchievements();

// ---------- DARK MODE SAVE ----------

const darkMode =
localStorage.getItem("darkMode");

if (darkMode === "true") {

    document.body.classList.add("dark");

    themeToggle.textContent =
    "☀️ Light Mode";
}

// ---------- TIMER ----------

function startTimer() {

    clearInterval(timerInterval);

    timer = 0;

    timerEl.textContent = "0s";

    timerInterval = setInterval(() => {

        timer++;

        timerEl.textContent =
        timer + "s";

    }, 1000);
}

function stopTimer() {

    clearInterval(timerInterval);
}

// ---------- START GAME ----------

startGameBtn.addEventListener(
"click",
startGame
);

function startGame() {

    gameStarted = true;
    gameOver = false;

    attempts = 0;
    score = 100;
    hintCount = 0;

    guesses = [];

    guessHistory.innerHTML = "";

    winScreen.classList.add("hidden");

    guessBtn.disabled = false;
    hintBtn.disabled = false;

    const level =
    difficulty.value;

    if(level === "easy") {

        maxNumber = 50;
        lives = 15;

        document.body.classList.remove(
    "easy-theme",
    "medium-theme",
    "hard-theme"
);
document.body.classList.add("easy-theme");

    }

    else if(level === "medium") {

        maxNumber = 100;
        lives = 10;

        document.body.classList.remove(
    "easy-theme",
    "medium-theme",
    "hard-theme"
);
document.body.classList.add("medium-theme");
    }

    else {

        maxNumber = 500;
        lives = 5;

        document.body.classList.remove(
    "easy-theme",
    "medium-theme",
    "hard-theme"
);
document.body.classList.add("hard-theme");
    }

    secretNumber =
    Math.floor(
    Math.random() * maxNumber
    ) + 1;

    attemptsEl.textContent = 0;
    scoreEl.textContent = 100;
    livesEl.textContent = lives;

    message.textContent =
    `Guess a number between 1 and ${maxNumber}`;

    temperature.textContent = "";

    guessInput.value = "";

    gamesPlayed++;

    localStorage.setItem(
    "gamesPlayed",
    gamesPlayed
    );

    gamesPlayedEl.textContent =
    gamesPlayed;

    startTimer();

    playSound(clickSound);

    console.log(
    "Secret Number:",
    secretNumber
    );
}

// ---------- SOUND ----------

function playSound(sound) {

    if(!sound) return;

    sound.currentTime = 0;

    sound.play().catch(() => {});
}


// PART 2
// GUESS LOGIC + HINTS + GAME OVER
// ======================================

// ---------- GUESS BUTTON ----------

guessBtn.addEventListener(
"click",
makeGuess
);

// Allow Enter key
guessInput.addEventListener(
"keypress",
(e) => {

    if(e.key === "Enter"){

        makeGuess();
    }
}
);

// ---------- MAIN GUESS FUNCTION ----------

function makeGuess(){

    if(!gameStarted){

        message.textContent =
        "Click Start Game first!";
        return;
    }

    if(gameOver){

        message.textContent =
        "Game is over. Start a new game.";
        return;
    }

    const guess =
    Number(guessInput.value);

    // Validation

    if(guessInput.value.trim() === ""){

        message.textContent =
        "⚠️ Please enter a number";

        return;
    }

    if(isNaN(guess)){

        message.textContent =
        "⚠️ Invalid number";

        return;
    }

    if(guess < 1 || guess > maxNumber){

        message.textContent =
        `⚠️ Enter a number between 1 and ${maxNumber}`;

        return;
    }

    // Count Guess

    attempts++;

    lives--;

    guesses.push(guess);

    attemptsEl.textContent =
    attempts;

    livesEl.textContent =
    lives;

    score =
    Math.max(
    100 - attempts,
    0
    );

    scoreEl.textContent =
    score;

    // History

    const li =
    document.createElement("li");

    li.textContent = guess;

    guessHistory.appendChild(li);

    // Correct Guess

    if(guess === secretNumber){

        handleWin();

        return;
    }

    // Wrong Guess Sound

    playSound(wrongSound);

    // High / Low

    if(guess > secretNumber){

        message.textContent =
        "📈 Too High!";
    }
    else{

        message.textContent =
        "📉 Too Low!";
    }

    // Temperature

    updateTemperature(guess);

    // Lives Check

    if(lives <= 0){

        handleGameOver();

        return;
    }

    guessInput.value = "";
    guessInput.focus();
}

// ---------- TEMPERATURE ----------

function updateTemperature(guess){

    const diff =
    Math.abs(
    secretNumber - guess
    );

    if(diff <= 5){

        temperature.textContent =
        "🔥 Very Hot";
    }

    else if(diff <= 15){

        temperature.textContent =
        "😊 Warm";
    }

    else if(diff <= 30){

        temperature.textContent =
        "🙂 Cool";
    }

    else{

        temperature.textContent =
        "❄️ Cold";
    }
}

// ---------- HINT SYSTEM ----------

hintBtn.addEventListener(
"click",
giveHint
);

function giveHint(){

    if(!gameStarted){

        message.textContent =
        "Start the game first!";
        return;
    }

    if(gameOver){

        return;
    }

    if(attempts < 3){

        message.textContent =
        "Make at least 3 guesses first.";
        return;
    }

    hintCount++;

    let hintText = "";

    // Hint 1

    if(hintCount === 1){

        hintText =
        secretNumber % 2 === 0
        ? "💡 Number is EVEN"
        : "💡 Number is ODD";
    }

    // Hint 2

    else if(hintCount === 2){

        if(secretNumber > maxNumber / 2){

            hintText =
            `💡 Number is greater than ${Math.floor(maxNumber / 2)}`;
        }

        else{

            hintText =
            `💡 Number is less than ${Math.floor(maxNumber / 2)}`;
        }
    }

    // Hint 3

    else if(hintCount === 3){

        const min =
        Math.max(
        1,
        secretNumber - 20
        );

        const max =
        Math.min(
        maxNumber,
        secretNumber + 20
        );

        hintText =
        `💡 Number is between ${min} and ${max}`;
    }

    // Hint 4+

    else{

        hintText =
        `💡 Number is close to ${secretNumber}`;
    }

    message.textContent =
    hintText;
}

// ---------- GAME OVER ----------

function handleGameOver(){

    gameOver = true;

    stopTimer();

    guessBtn.disabled = true;
    hintBtn.disabled = true;

    message.textContent =
    `💀 Game Over! Number was ${secretNumber}`;

    temperature.textContent =
    "";

    playSound(wrongSound);
}

// ---------- RESET INPUT ----------

function clearInput(){

    guessInput.value = "";

    guessInput.focus();
}

// PART 3
// WIN SCREEN + STATS + ACHIEVEMENTS
// ======================================

// ---------- WIN GAME ----------

function handleWin(){

    gameOver = true;

    stopTimer();

    guessBtn.disabled = true;
    hintBtn.disabled = true;

    playSound(winSound);

    gamesWon++;

    totalAttempts += attempts;

    localStorage.setItem(
    "gamesWon",
    gamesWon
    );

    localStorage.setItem(
    "totalAttempts",
    totalAttempts
    );

    gamesWonEl.textContent =
    gamesWon;

    avgAttemptsEl.textContent =
    Math.round(
    totalAttempts / gamesWon
    );

    // Best Score

    if(score > bestScore){

        bestScore = score;

        localStorage.setItem(
        "bestScore",
        bestScore
        );

        bestScoreEl.textContent =
        bestScore;
    }

    // Achievement

    const achievement =
    getAchievement();

    saveAchievement(
    achievement
    );

    earnedAchievement.textContent =
    achievement;

    // Win Screen

    finalNumber.textContent =
    `🎯 Secret Number: ${secretNumber}`;

    finalAttempts.textContent =
    `🔢 Attempts: ${attempts}`;

    finalScore.textContent =
    `🏆 Score: ${score}`;

    finalTime.textContent =
    `⏱ Time: ${timer}s`;

    winScreen.classList.remove(
    "hidden"
    );

    message.textContent =
    "🎉 Congratulations!";

    temperature.textContent =
    "";

    // Optional Confetti

    startConfetti();
}

// ---------- ACHIEVEMENTS ----------

function getAchievement(){

    if(attempts <= 3){

        return "🚀 Guess Master";
    }

    if(score >= 95){

        return "⭐ Score 95+";
    }

    if(timer <= 15){

        return "⚡ Speed Runner";
    }

    if(lives === 1){

        return "❤️ Last Life Winner";
    }

    return "🏅 First Win";
}

function saveAchievement(name){

    if(
    achievements.includes(name)
    ){

        return;
    }

    achievements.push(name);

    localStorage.setItem(
    "achievements",
    JSON.stringify(
    achievements
    )
    );

    loadAchievements();
}

// ---------- DARK MODE ----------

themeToggle.addEventListener(
"click",
toggleDarkMode
);

function toggleDarkMode(){

    document.body.classList.toggle(
    "dark"
    );

    const enabled =
    document.body.classList.contains(
    "dark"
    );

    localStorage.setItem(
    "darkMode",
    enabled
    );

    if(enabled){

        themeToggle.textContent =
        "☀️ Light Mode";
    }

    else{

        themeToggle.textContent =
        "🌙 Dark Mode";
    }
}

// ---------- RESTART ----------

restartBtn.addEventListener(
"click",
restartGame
);

playAgainBtn.addEventListener(
"click",
restartGame
);

function restartGame(){

    stopTimer();

    gameStarted = false;
    gameOver = false;

    attempts = 0;
    score = 100;
    lives = 10;

    guesses = [];

    hintCount = 0;

    guessBtn.disabled = true;
    hintBtn.disabled = true;

    attemptsEl.textContent = 0;
    scoreEl.textContent = 100;
    livesEl.textContent = 0;
    timerEl.textContent = "0s";

    guessInput.value = "";

    guessHistory.innerHTML = "";

    message.textContent =
    "Select difficulty and click Start Game";

    temperature.textContent =
    "";

    winScreen.classList.add(
    "hidden"
    );
}

// ---------- CONFETTI ----------
// Basic placeholder.
// You can replace with a real
// confetti library later.

function startConfetti(){

    const canvas =
    document.getElementById(
    "confettiCanvas"
    );

    if(!canvas){

        return;
    }

    const ctx =
    canvas.getContext("2d");

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;

    const particles = [];

    for(let i=0;i<150;i++){

        particles.push({

            x: Math.random() * canvas.width,

            y: Math.random() * canvas.height,

            radius:
            Math.random() * 6 + 2,

            speed:
            Math.random() * 3 + 1
        });
    }

    let frame = 0;

    const animation =
    setInterval(() => {

        frame++;

        ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
        );

        particles.forEach(p => {

            ctx.beginPath();

            ctx.arc(
            p.x,
            p.y,
            p.radius,
            0,
            Math.PI * 2
            );

            ctx.fill();

            p.y += p.speed;

            if(
            p.y >
            canvas.height
            ){

                p.y = 0;
            }
        });

        if(frame > 120){

            clearInterval(
            animation
            );

            ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
            );
        }

    },16);
}

// ---------- WINDOW RESIZE ----------

window.addEventListener(
"resize",
() => {

    const canvas =
    document.getElementById(
    "confettiCanvas"
    );

    if(!canvas){

        return;
    }

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;
}
);

// ---------- END OF FILE ----------

console.log(
"Guess The Number Loaded Successfully 🚀"
);