/* =========================================================
   TRUTH OR DARE
   Complete game logic
========================================================= */


/* =========================
   GAME DATA
========================= */

const questions = {

    truth: {

        easy: [
            "What is your favorite movie?",
            "What is your favorite food?",
            "What is your biggest hobby?",
            "Who is your favorite celebrity?",
            "What is your dream travel destination?",
            "What is your most used emoji?",
            "What is your favorite song right now?",
            "What is one thing you are really good at?",
            "What is your favorite childhood memory?",
            "What is your favorite sport?",
            "What is your biggest pet peeve?",
            "What is your favorite subject?",
            "What is the funniest thing that happened to you recently?",
            "What is one food you could eat forever?",
            "What is your dream job?",
            "What is your favorite social media app?",
            "What is one thing you want to learn?",
            "What is your favorite season?",
            "What is your weirdest habit?",
            "What is your favorite animal?"
        ],

        medium: [
            "Who was your first crush?",
            "What is the most embarrassing thing you've done in public?",
            "Have you ever lied to your best friend?",
            "What is the biggest lie you've ever told?",
            "Who was the last person you stalked on Instagram?",
            "Have you ever had a crush on someone in this room?",
            "What is your biggest insecurity?",
            "What is something you pretend to like?",
            "What is the weirdest DM you've ever received?",
            "Have you ever ghosted someone?",
            "What is the most awkward date you've been on?",
            "What is one secret talent you have?",
            "Who in this group knows you the best?",
            "What is the dumbest thing you've done because of a crush?",
            "Have you ever sent a message to the wrong person?",
            "What is the most childish thing you still do?",
            "What is something you regret doing?",
            "What is your biggest fear?",
            "Have you ever lied about liking someone's outfit?",
            "What is the strangest thing you've searched online?"
        ],

        extreme: [
            "Who in this room would you date if you had to choose?",
            "Who was your most intense crush?",
            "What is the biggest secret you've kept from your friends?",
            "Have you ever liked someone your friend was dating?",
            "What is the most embarrassing thing in your search history?",
            "Who was the last person you had feelings for?",
            "Have you ever pretended to be busy to avoid someone?",
            "What is the most jealous you've ever been?",
            "What is the worst excuse you've used to get out of a plan?",
            "Have you ever flirted with someone just for attention?",
            "Who in this group would survive longest in a zombie apocalypse?",
            "What is something you would never tell your parents?",
            "Have you ever had feelings for a friend's friend?",
            "What is the most awkward romantic moment you've experienced?",
            "What is the biggest risk you've taken because of someone you liked?",
            "Have you ever reread an old conversation because you missed someone?",
            "Who would you trust with your biggest secret?",
            "What is something you wish you could change about yourself?",
            "Have you ever lied about where you were?",
            "What is the most impulsive thing you've done?"
        ]
    },


    dare: {

        easy: [
            "Do 10 jumping jacks.",
            "Make your funniest face for 10 seconds.",
            "Sing the chorus of your favorite song.",
            "Do your best animal impression.",
            "Dance for 20 seconds.",
            "Talk in a robot voice for one round.",
            "Do 10 squats.",
            "Pretend to be a news reporter for 20 seconds.",
            "Tell a joke.",
            "Walk around like a model.",
            "Do your best villain laugh.",
            "Act like a celebrity for 20 seconds.",
            "Say the alphabet backwards as far as you can.",
            "Do your best dramatic movie death.",
            "Balance on one leg for 20 seconds.",
            "Speak without using the letter 'E' for 30 seconds.",
            "Make everyone laugh without speaking.",
            "Do 5 push-ups.",
            "Pretend you're a cat for 20 seconds.",
            "Give yourself a ridiculous nickname."
        ],

        medium: [
            "Let the group choose your profile picture for 10 minutes.",
            "Do an impression of someone in the group.",
            "Send a funny emoji to the 5th person in your contacts.",
            "Dance without music for 30 seconds.",
            "Speak in a dramatic movie voice for the next round.",
            "Let another player style your hair.",
            "Try to make the group laugh in 20 seconds.",
            "Act out your favorite movie without speaking.",
            "Call a friend and ask them what they had for lunch.",
            "Do your best runway walk.",
            "Let the player on your left choose a word you must use five times.",
            "Sing a song chosen by the group.",
            "Do 15 squats.",
            "Pretend you're an influencer recording a vlog.",
            "Tell everyone a fake conspiracy theory.",
            "Do a dramatic proposal to a chair.",
            "Try to say five tongue twisters quickly.",
            "Speak like a cartoon character for one minute.",
            "Let another player give you a harmless nickname.",
            "Recreate a famous movie scene."
        ],

        extreme: [
            "Give a dramatic 30-second speech about why you're the best player.",
            "Let the group choose a ridiculous pose for you and hold it for 30 seconds.",
            "Perform a full dramatic breakup scene with a chair.",
            "Do your funniest dance for one full minute.",
            "Imitate three different people in the group.",
            "Create a 20-second advertisement for a random object.",
            "Try to make another player laugh while keeping a completely straight face.",
            "Give yourself a ridiculous superhero name and explain your powers.",
            "Act like you're accepting an Oscar for the worst actor ever.",
            "Do a dramatic slow-motion entrance into the room.",
            "Speak only in questions for the next 2 minutes.",
            "Create a rap about everyone in the room.",
            "Do a completely improvised comedy routine for 45 seconds.",
            "Pretend you're a motivational speaker giving advice about something ridiculous.",
            "Act out a romantic movie scene with an inanimate object.",
            "Let the group give you three random words and make a story using all three.",
            "Do your best impression of a strict teacher.",
            "Try to sell your shoe like it's a luxury product.",
            "Give a dramatic weather forecast for the next round.",
            "Perform a 45-second talent show."
        ]
    }
};


/* =========================
   STATE
========================= */

let players = [];

let currentPlayerIndex = 0;

let round = 1;

let currentChallenge = null;

let timerInterval = null;

let remainingTime = 0;

let soundEnabled = true;


/* =========================
   DOM ELEMENTS
========================= */

const setupScreen = document.getElementById("setupScreen");
const gameScreen = document.getElementById("gameScreen");
const challengeScreen = document.getElementById("challengeScreen");
const resultScreen = document.getElementById("resultScreen");

const playerInput = document.getElementById("playerInput");
const addPlayerBtn = document.getElementById("addPlayerBtn");
const playerList = document.getElementById("playerList");

const difficultySelect = document.getElementById("difficulty");
const timerSelect = document.getElementById("timerSetting");

const startBtn = document.getElementById("startBtn");
addPlayerBtn.addEventListener("click", addPlayer);
startBtn.addEventListener("click", startGame);

const currentPlayerElement =
    document.getElementById("currentPlayer");

const roundElement =
    document.getElementById("roundNumber");

const scoreList =
    document.getElementById("scoreList");

const truthBtn =
    document.getElementById("truthBtn");

const dareBtn =
    document.getElementById("dareBtn");

const challengeType =
    document.getElementById("challengeType");

const challengePlayer =
    document.getElementById("challengePlayer");

const challengeText =
    document.getElementById("challengeText");

const difficultyBadge =
    document.getElementById("difficultyBadge");

const timerContainer =
    document.getElementById("timerContainer");

const timerElement =
    document.getElementById("timer");

const completeBtn =
    document.getElementById("completeBtn");

const skipBtn =
    document.getElementById("skipBtn");

const toast =
    document.getElementById("toast");

const soundBtn =
    document.getElementById("soundBtn");


/* =========================
   ADD PLAYER
========================= */

function addPlayer() {

    const name = playerInput.value.trim();

    if (!name) {
        showToast("Enter a player name!");
        return;
    }

    if (players.length >= 10) {
        showToast("Maximum 10 players!");
        return;
    }

    const alreadyExists =
        players.some(
            player => player.name.toLowerCase() === name.toLowerCase()
        );

    if (alreadyExists) {
        showToast("That player already exists!");
        return;
    }

    players.push({
        name: name,
        score: 0
    });

    playerInput.value = "";

    renderPlayers();

    updateStartButton();
}


/* =========================
   RENDER PLAYERS
========================= */

function renderPlayers() {

    playerList.innerHTML = "";

    players.forEach((player, index) => {

        const tag = document.createElement("div");

        tag.className = "player-tag";

        tag.innerHTML = `
            👤 ${escapeHTML(player.name)}
            <span
                class="remove-player"
                onclick="removePlayer(${index})"
            >
                ×
            </span>
        `;

        playerList.appendChild(tag);
    });
}


/* =========================
   REMOVE PLAYER
========================= */

function removePlayer(index) {

    players.splice(index, 1);

    renderPlayers();

    updateStartButton();
}


/* =========================
   START BUTTON
========================= */

function updateStartButton() {

    startBtn.disabled = players.length < 2;
}


/* =========================
   START GAME
========================= */

function startGame() {

    if (players.length < 2) {
        showToast("Add at least 2 players!");
        return;
    }

    currentPlayerIndex = 0;

    round = 1;

    players.forEach(player => {
        player.score = 0;
    });

    showScreen(gameScreen);

    updateGameScreen();

    playSound("start");
}


/* =========================
   UPDATE GAME SCREEN
========================= */

function updateGameScreen() {

    const player =
        players[currentPlayerIndex];

    currentPlayerElement.textContent =
        player.name.toUpperCase();

    roundElement.textContent = round;

    renderScoreboard();

    currentPlayerElement.classList.remove("pop");

    void currentPlayerElement.offsetWidth;

    currentPlayerElement.classList.add("pop");
}


/* =========================
   SCOREBOARD
========================= */

function renderScoreboard() {

    const sortedPlayers =
        [...players].sort(
            (a, b) => b.score - a.score
        );

    scoreList.innerHTML = "";

    sortedPlayers.forEach((player, index) => {

        const row = document.createElement("div");

        row.className = "score-row";

        row.innerHTML = `
            <div class="score-rank">
                ${index + 1}
            </div>

            <div class="score-name">
                ${escapeHTML(player.name)}
            </div>

            <div class="score-points">
                ${player.score} pts
            </div>
        `;

        scoreList.appendChild(row);
    });
}


/* =========================
   TRUTH
========================= */

truthBtn.addEventListener("click", () => {

    generateChallenge("truth");

});


/* =========================
   DARE
========================= */

dareBtn.addEventListener("click", () => {

    generateChallenge("dare");

});


/* =========================
   GENERATE CHALLENGE
========================= */

function generateChallenge(type) {

    const difficulty =
        difficultySelect.value;

    const available =
        questions[type][difficulty];

    const randomIndex =
        Math.floor(Math.random() * available.length);

    const text =
        available[randomIndex];

    currentChallenge = {
        type: type,
        difficulty: difficulty,
        text: text,
        playerIndex: currentPlayerIndex
    };

    challengeType.textContent =
        type === "truth" ? "😇 TRUTH" : "😈 DARE";

    challengePlayer.textContent =
        players[currentPlayerIndex].name;

    challengeText.textContent = text;

    difficultyBadge.textContent =
        difficulty.toUpperCase();

    if (type === "dare") {

        timerContainer.classList.remove("hidden");

        startTimer();

    } else {

        timerContainer.classList.add("hidden");

        stopTimer();
    }

    showScreen(challengeScreen);

    playSound(type);

}


/* =========================
   TIMER
========================= */

function startTimer() {

    stopTimer();

    remainingTime =
        Number(timerSelect.value);

    timerElement.textContent =
        remainingTime;

    timerInterval =
        setInterval(() => {

            remainingTime--;

            timerElement.textContent =
                remainingTime;

            if (remainingTime <= 0) {

                stopTimer();

                showToast("⏰ Time's up!");

                timerElement.classList.add("shake");

                setTimeout(() => {
                    timerElement.classList.remove("shake");
                }, 400);
            }

        }, 1000);
}


/* =========================
   STOP TIMER
========================= */

function stopTimer() {

    if (timerInterval) {

        clearInterval(timerInterval);

        timerInterval = null;
    }
}


/* =========================
   COMPLETE CHALLENGE
========================= */

completeBtn.addEventListener("click", () => {

    if (!currentChallenge) {
        return;
    }

    const player =
        players[currentChallenge.playerIndex];

    const points =
        getPoints(currentChallenge.difficulty);

    player.score += points;

    showToast(`🔥 +${points} points!`);

    nextTurn();

});


/* =========================
   SKIP CHALLENGE
========================= */

skipBtn.addEventListener("click", () => {

    showToast("Challenge skipped!");

    nextTurn();

});


/* =========================
   POINTS
========================= */

function getPoints(difficulty) {

    if (difficulty === "easy") {
        return 5;
    }

    if (difficulty === "medium") {
        return 10;
    }

    return 20;
}


/* =========================
   NEXT TURN
========================= */

function nextTurn() {

    stopTimer();

    currentChallenge = null;

    currentPlayerIndex++;

    if (currentPlayerIndex >= players.length) {

        currentPlayerIndex = 0;

        round++;

    }

    /*
       After 10 rounds, finish the game.
    */

    if (round > 10) {

        showResults();

        return;
    }

    showScreen(gameScreen);

    updateGameScreen();

}


/* =========================
   RESULTS
========================= */

function showResults() {

    stopTimer();

    const sortedPlayers =
        [...players].sort(
            (a, b) => b.score - a.score
        );

    const finalScores =
        document.getElementById("finalScores");

    finalScores.innerHTML = "";

    sortedPlayers.forEach((player, index) => {

        const row =
            document.createElement("div");

        row.className =
            "final-row";

        if (index === 0) {
            row.classList.add("winner");
        }

        row.innerHTML = `
            <span>
                ${getMedal(index)}
                ${escapeHTML(player.name)}
            </span>

            <strong>
                ${player.score} pts
            </strong>
        `;

        finalScores.appendChild(row);
    });

    showScreen(resultScreen);

    playSound("win");
}


/* =========================
   MEDALS
========================= */

function getMedal(index) {

    if (index === 0) {
        return "🥇";
    }

    if (index === 1) {
        return "🥈";
    }

    if (index === 2) {
        return "🥉";
    }

    return "🏅";
}


/* =========================
   PLAY AGAIN
========================= */

document
    .getElementById("playAgainBtn")
    .addEventListener("click", () => {

        players.forEach(player => {
            player.score = 0;
        });

        currentPlayerIndex = 0;

        round = 1;

        showScreen(gameScreen);

        updateGameScreen();

    });


/* =========================
   NEW GAME
========================= */

document
    .getElementById("newGameBtn")
    .addEventListener("click", () => {

        stopTimer();

        players = [];

        currentPlayerIndex = 0;

        round = 1;

        renderPlayers();

        updateStartButton();

        showScreen(setupScreen);

    });


/* =========================
   RESTART
========================= */

document
    .getElementById("restartBtn")
    .addEventListener("click", () => {

        if (
            confirm(
                "Restart the game? Current scores will be lost."
            )
        ) {

            players.forEach(player => {
                player.score = 0;
            });

            currentPlayerIndex = 0;

            round = 1;

            updateGameScreen();

        }

    });


/* =========================
   SCREEN SWITCHING
========================= */

function showScreen(screen) {

    document
        .querySelectorAll(".screen")
        .forEach(element => {

            element.classList.remove("active");

        });

    screen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================
   TOAST
========================= */

let toastTimeout;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout =
        setTimeout(() => {

            toast.classList.remove("show");

        }, 2000);
}


/* =========================
   SOUND
========================= */

function playSound(type) {

    if (!soundEnabled) {
        return;
    }

    /*
       Browser audio requires user interaction.
       Web Audio API generates simple UI sounds.
    */

    try {

        const AudioContext =
            window.AudioContext ||
            window.webkitAudioContext;

        const audio =
            new AudioContext();

        const oscillator =
            audio.createOscillator();

        const gain =
            audio.createGain();

        oscillator.connect(gain);

        gain.connect(audio.destination);

        let frequency = 440;

        if (type === "truth") {
            frequency = 500;
        }

        if (type === "dare") {
            frequency = 700;
        }

        if (type === "win") {
            frequency = 900;
        }

        if (type === "start") {
            frequency = 600;
        }

        oscillator.frequency.value =
            frequency;

        oscillator.type = "sine";

        gain.gain.setValueAtTime(
            0.001,
            audio.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.15,
            audio.currentTime + 0.02
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audio.currentTime + 0.25
        );

        oscillator.start();

        oscillator.stop(
            audio.currentTime + 0.25
        );

    } catch (error) {

        console.log("Audio unavailable");

    }
}


/* =========================
   SOUND BUTTON
========================= */

soundBtn.addEventListener("click", () => {

    soundEnabled =
        !soundEnabled;

    soundBtn.textContent =
        soundEnabled ? "🔊" : "🔇";

    showToast(
        soundEnabled
            ? "Sound enabled"
            : "Sound disabled"
    );

});


/* =========================
   ENTER KEY
========================= */

playerInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        addPlayer();

    }

});


/* =========================
   SECURITY
========================= */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


/* =========================
   INITIALIZATION
========================= */

renderPlayers();

updateStartButton();
