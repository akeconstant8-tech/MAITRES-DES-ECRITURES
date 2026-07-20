// ============================================================
//  MAITRE DES ECRITURES - Version fonctionnelle
// ============================================================

// -------------------- SONS --------------------
const soundCorrect = new Audio("sounds/freesound_community-correct-6033.mp3");
const soundWrong = new Audio("sounds/freesound_community-buzzerwav-14769.mp3");
const soundTimer = new Audio("sounds/universfield-clock-ticking-149907.mp3");
const soundClick = new Audio("sounds/universfield-computer-mouse-click-352734.mp3");
const soundSuccess = new Audio("sounds/meldix-success-340660.mp3");
const soundApplause = new Audio("sounds/pwlpl-applause-sound-effect-521104.mp3");
const soundLevelUp = new Audio("sounds/universfield-level-up-06-370051.mp3");
const soundUnlock = new Audio("sounds/universfield-new-level-unlocked-143027.mp3");
const soundLock = new Audio("sounds/freesound_community-door-lock-82542.mp3");

// Helpers audio (évite les erreurs sur mobile / autoplay)
function playSound(sound) {
    try {
        sound.currentTime = 0;
        sound.play().catch(() => {});
    } catch (e) {}
}
function stopSound(sound) {
    try {
        sound.pause();
        sound.currentTime = 0;
    } catch (e) {}
}

// -------------------- ÉTAT DU JEU --------------------
let currentQuestion = 0;
let score = 0;
let timer = null;
let timeLeft = 90;
let currentCategory = "";
let quizQuestions = [];
let questionAnswered = false;

const unlockLevels = {
    ancien: true,
    nouveau: false,
    prophetes: false,
    rois: false,
    apotres: false,
    apocalypse: false
};

const requiredScore = 70;

// -------------------- SAUVEGARDE --------------------
function saveProgress() {
    localStorage.setItem("holyQuizProgress", JSON.stringify(unlockLevels));
}
function loadProgress() {
    const saved = localStorage.getItem("holyQuizProgress");
    if (saved) {
        Object.assign(unlockLevels, JSON.parse(saved));
    }
}

// -------------------- UTILITAIRES --------------------
function shuffle(array) {
    let currentIndex = array.length;
    while (currentIndex !== 0) {
        const randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

// -------------------- DÉMARRAGE --------------------
function startQuiz(category) {
    if (!unlockLevels[category]) {
        playSound(soundLock);
        alert("🔒 Vous devez terminer l'étape précédente.");
        return;
    }

    currentCategory = category;
    quizQuestions = shuffle([...questions[category]]);
    currentQuestion = 0;
    score = 0;
    timeLeft = 90;
    questionAnswered = false;

    document.getElementById("quizBox").classList.remove("d-none");
    document.getElementById("result").classList.add("d-none");
    document.getElementById("score").textContent = "Score : 0";
    document.getElementById("timer").textContent = "90";
    document.getElementById("explication").classList.add("d-none");
    document.getElementById("explication").innerHTML = "";
    document.getElementById("progressBar").style.width = "0%";

    loadQuestion();
    startTimer();
}

// -------------------- QUESTION --------------------
function loadQuestion() {
    const q = quizQuestions[currentQuestion];
    questionAnswered = false;

    document.getElementById("question").innerHTML = `
        <small>Question ${currentQuestion + 1} / ${quizQuestions.length}</small>
        <br><br>
        ${q.q}
    `;

    let answersHTML = "";
    q.a.forEach((answer, index) => {
        answersHTML += `
            <div class="answer-wrap">
                <button class="answer-btn" onclick="checkAnswer(${index})">
                    ${answer}
                </button>
                <div class="answer-verse d-none">${q.ref || ""}</div>
            </div>
        `;
    });

    document.getElementById("answers").innerHTML = answersHTML;
    updateProgress();
}

// -------------------- RÉPONSE --------------------
function checkAnswer(index) {
    if (questionAnswered) return;
    questionAnswered = true;

    playSound(soundClick);

    const q = quizQuestions[currentQuestion];
    const buttons = document.querySelectorAll(".answer-btn");
    const wraps = document.querySelectorAll(".answer-wrap");
    const explication = document.getElementById("explication");

    buttons.forEach((btn, i) => {
        btn.disabled = true;

        if (i === q.c) {
            btn.classList.add("correct");
        }
        if (i === index && i !== q.c) {
            btn.classList.add("wrong");
        }
    });

    if (index === q.c) {
        score++;
        playSound(soundCorrect);
    } else {
        playSound(soundWrong);
    }

    explication.innerHTML = `
        <div class="answer-highlight">
            <span class="answer-label">✅ Bonne réponse</span>
            <p class="answer-text">${q.a[q.c]}</p>
        </div>

        <div class="verse-card">
            <div class="verse-card-header">
                <span class="verse-icon">📖</span>
                <span class="verse-title">Verset biblique</span>
            </div>
            <blockquote class="verse-content">
                ${q.ref}
            </blockquote>
        </div>

        <div class="explication-card">
            <div class="explication-title">💡 Explication</div>
            <p class="explication-text">${q.explication}</p>
        </div>
    `;
    explication.classList.remove("d-none");
    explication.scrollIntoView({ behavior: "smooth", block: "nearest" });

    document.getElementById("score").textContent = `Score : ${score}`;

    setTimeout(() => {
        currentQuestion++;

        if (currentQuestion < quizQuestions.length) {
            explication.classList.add("d-none");
            explication.innerHTML = "";
            loadQuestion();
        } else {
            document.getElementById("progressBar").style.width = "100%";
            showResult();
        }
    }, 1300);
}

// -------------------- PROGRESSION --------------------
function updateProgress() {
    if (!quizQuestions.length) return;
    const percent = (currentQuestion / quizQuestions.length) * 100;
    document.getElementById("progressBar").style.width = `${percent}%`;
}

// -------------------- TIMER --------------------
function startTimer() {
    clearInterval(timer);
    stopSound(soundTimer);

    soundTimer.loop = true;
    soundTimer.play().catch(() => {});

    const timerEl = document.getElementById("timer");
    timerEl.textContent = timeLeft;
    timerEl.classList.remove("timer-warning");

    timer = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft;

        if (timeLeft <= 10) {
            timerEl.classList.add("timer-warning");
        }

        if (timeLeft <= 0) {
            clearInterval(timer);
            stopSound(soundTimer);
            showResult();
        }
    }, 1000);
}

// -------------------- RÉSULTAT --------------------
function showResult() {
    clearInterval(timer);
    stopSound(soundTimer);

    document.getElementById("quizBox").classList.add("d-none");
    document.getElementById("result").classList.remove("d-none");

    const total = quizQuestions.length || 1;
    const percent = Math.round((score / total) * 100);

    let message = "";
    let badge = "";

    if (percent >= 90) {
        badge = "👑 Maître des Écritures";
    } else if (percent >= 70) {
        badge = "🥇 Guerrier de la Foi";
    } else {
        badge = "🥉 Disciple Débutant";
    }

    let leveledUp = false;

    if (percent >= requiredScore) {
        message = "✅ Niveau validé";

        const nextLevel = {
            ancien: "nouveau",
            nouveau: "prophetes",
            prophetes: "rois",
            rois: "apotres",
            apotres: "apocalypse"
        }[currentCategory];

        if (nextLevel && !unlockLevels[nextLevel]) {
            unlockLevels[nextLevel] = true;
            leveledUp = true;
        }

        saveProgress();
    } else {
        message = "❌ Vous devez obtenir au moins 70 %";
    }

    document.getElementById("finalScore").innerHTML = `
        <h1>${percent}%</h1>
        <h3>${score} / ${total}</h3>
        <p>${message}</p>
        <h2>${badge}</h2>
    `;

    if (percent >= requiredScore) {
        playSound(soundSuccess);
        setTimeout(() => playSound(soundApplause), 900);
        if (leveledUp) {
            setTimeout(() => playSound(soundLevelUp), 2200);
            setTimeout(() => playSound(soundUnlock), 3300);
        }
    } else {
        playSound(soundWrong);
        setTimeout(() => playSound(soundLock), 700);
    }
}

// -------------------- RESET --------------------
function resetProgress() {
    localStorage.removeItem("holyQuizProgress");
    location.reload();
}

// -------------------- INIT --------------------
window.onload = function () {
    loadProgress();
};
