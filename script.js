// ============================================================
//  MAITRE DES ECRITURES - Version fonctionnelle
// ============================================================

// -------------------- SONS --------------------
const soundCorrect = new Audio("sounds/freesound_community-correct-6033.mp3");
const soundWrong = new Audio("sounds/freesound_community-buzzerwav-14769.mp3");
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
let lives = 5;
let currentCategory = "";
let quizQuestions = [];
let questionAnswered = false;
let deferredPrompt = null;
let selectedCategory = null;
const askedQuestionsSession = new Set();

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
function getQuestionKey(q) {
    return `${q.q}__${q.ref || ""}`;
}

function getCategoryLabel(category) {
    return {
        ancien: "Ancien Testament",
        nouveau: "Nouveau Testament",
        prophetes: "Prophètes",
        rois: "Rois",
        apotres: "Apôtres",
        apocalypse: "Apocalypse"
    }[category] || category;
}

function openCategoryCard(category) {
    const isUnlocked = unlockLevels[category];
    const card = document.getElementById("categoryCard");
    const title = document.getElementById("categoryCardTitle");
    const subtitle = document.getElementById("categoryCardSubtitle");
    const countInfo = document.getElementById("categoryCountInfo");
    const rewardInfo = document.getElementById("categoryRewardInfo");
    const startBtn = document.getElementById("startFromCardBtn");

    selectedCategory = category;

    title.textContent = getCategoryLabel(category);
    subtitle.textContent = isUnlocked
        ? "Bienvenue dans ce niveau de Maître des Écritures."
        : "Niveau verrouillé. Terminez l'étape précédente pour débloquer.";
    countInfo.textContent = `${questions[category].length} questions bibliques`;
    rewardInfo.textContent = category === "apocalypse"
        ? "Récompense finale : Couronne du Maître"
        : `Récompense : Déblocage de ${getCategoryLabel({
            ancien: "nouveau",
            nouveau: "prophetes",
            prophetes: "rois",
            rois: "apotres",
            apotres: "apocalypse"
        }[category] || "niveau suivant")}`;

    startBtn.disabled = !isUnlocked;
    startBtn.textContent = isUnlocked ? "▶ Commencer le quiz" : "🔒 Niveau verrouillé";
    startBtn.onclick = () => {
        if (isUnlocked) startQuiz(category);
    };

    document.getElementById("categoriesGrid").classList.add("d-none");
    card.classList.remove("d-none");
}

function closeCategoryCard() {
    document.getElementById("categoryCard").classList.add("d-none");
    document.getElementById("categoriesGrid").classList.remove("d-none");
}

function startQuiz(category) {
    if (!unlockLevels[category]) {
        playSound(soundLock);
        alert("🔒 Vous devez terminer l'étape précédente.");
        return;
    }

    currentCategory = category;
    const availableQuestions = questions[category].filter(q => !askedQuestionsSession.has(getQuestionKey(q)));

    if (availableQuestions.length === 0) {
        alert("⚠️ Toutes les questions uniques de cette rubrique ont déjà été utilisées dans cette session. Rechargez la page pour recommencer une nouvelle session.");
        return;
    }

    quizQuestions = shuffle([...availableQuestions]);
    currentQuestion = 0;
    score = 0;
    lives = 5;
    questionAnswered = false;

    document.getElementById("categoryCard").classList.add("d-none");
    document.getElementById("quizBox").classList.remove("d-none");
    document.getElementById("result").classList.add("d-none");
    document.getElementById("score").textContent = "Score : 0";
    updateLives();
    document.getElementById("explication").classList.add("d-none");
    document.getElementById("explication").innerHTML = "";
    document.getElementById("progressBar").style.width = "0%";

    loadQuestion();
}

// -------------------- QUESTION --------------------
function loadQuestion() {
    const q = quizQuestions[currentQuestion];
    questionAnswered = false;
    askedQuestionsSession.add(getQuestionKey(q));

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
        lives--;
        updateLives();
    }

    const goodAnswerBlock = index === q.c
        ? `
        <div class="answer-highlight">
            <span class="answer-label">✅ Bonne réponse</span>
            <p class="answer-text">${q.a[q.c]}</p>
        </div>
        `
        : "";

    explication.innerHTML = `
        ${goodAnswerBlock}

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
        if (lives <= 0) {
            showResult();
            return;
        }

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

function updateLives() {
    document.getElementById("lives").textContent = "❤️".repeat(Math.max(lives, 0));
}

// -------------------- PROGRESSION --------------------
function updateProgress() {
    if (!quizQuestions.length) return;
    const percent = (currentQuestion / quizQuestions.length) * 100;
    document.getElementById("progressBar").style.width = `${percent}%`;
}

// -------------------- RÉSULTAT --------------------
function showResult() {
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
    let unlockedLevel = null;
    let nextLevel = null;

    if (lives <= 0) {
        message = "❌ Partie terminée : vous avez perdu vos 5 vies";
    } else if (percent >= requiredScore) {
        message = "✅ Niveau validé";

        nextLevel = {
            ancien: "nouveau",
            nouveau: "prophetes",
            prophetes: "rois",
            rois: "apotres",
            apotres: "apocalypse"
        }[currentCategory];

        if (nextLevel && !unlockLevels[nextLevel]) {
            unlockLevels[nextLevel] = true;
            leveledUp = true;
            unlockedLevel = nextLevel;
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

    const nextLevelBtn = document.getElementById("nextLevelBtn");
    if (nextLevelBtn) {
        nextLevelBtn.classList.add("d-none");
        nextLevelBtn.onclick = null;
    }

    if (percent >= requiredScore) {
        playSound(soundSuccess);
        setTimeout(() => playSound(soundApplause), 900);
        if (leveledUp) {
            setTimeout(() => playSound(soundLevelUp), 2200);
            setTimeout(() => playSound(soundUnlock), 3300);
        }

        if (lives > 0) {
            if (nextLevel && unlockLevels[nextLevel] && nextLevelBtn) {
                nextLevelBtn.textContent = `➡ ${getCategoryLabel(nextLevel)}`;
                nextLevelBtn.classList.remove("d-none");
                nextLevelBtn.onclick = () => {
                    document.getElementById("result").classList.add("d-none");
                    startQuiz(nextLevel);
                };
            }

            if (currentCategory === "apocalypse" && percent >= requiredScore) {
                setTimeout(() => showFinalMasterPopup(), 500);
            } else if (unlockedLevel) {
                setTimeout(() => showLevelUpPopup(currentCategory, unlockedLevel), 500);
            }
        }
    } else {
        playSound(soundWrong);
        setTimeout(() => playSound(soundLock), 700);
    }
}

function showLevelUpPopup(currentLevel, nextLevel) {
    const popup = document.getElementById("levelUpPopup");
    const currentLabel = document.getElementById("levelCurrentLabel");
    const nextText = document.getElementById("levelUpNextText");
    const verse = document.getElementById("levelUpVerse");
    const continueBtn = document.getElementById("levelUpContinueBtn");

    if (!popup || !currentLabel || !nextText || !verse || !continueBtn) return;

    currentLabel.textContent = getCategoryLabel(currentLevel);
    nextText.innerHTML = `Vous accédez maintenant au niveau suivant : <strong>${getCategoryLabel(nextLevel)}</strong>`;
    verse.innerHTML = `« Continue dans les choses que tu as apprises. »<br><strong>2 Timothée 3:14</strong>`;
    continueBtn.textContent = "Continuer ➜";
    continueBtn.onclick = closeLevelUpPopup;

    popup.classList.remove("d-none");
}

function showFinalMasterPopup() {
    const popup = document.getElementById("levelUpPopup");
    const currentLabel = document.getElementById("levelCurrentLabel");
    const nextText = document.getElementById("levelUpNextText");
    const verse = document.getElementById("levelUpVerse");
    const continueBtn = document.getElementById("levelUpContinueBtn");

    if (!popup || !currentLabel || !nextText || !verse || !continueBtn) return;

    currentLabel.textContent = "Apocalypse";
    nextText.innerHTML = `<strong>Vous avez terminé tous les niveaux.</strong><br>Vous êtes devenu Maître des Écritures !`;
    verse.innerHTML = `« Que la parole du Christ habite en vous abondamment. »<br><strong>Colossiens 3:16</strong>`;
    continueBtn.textContent = "Rejouer ↺";
    continueBtn.onclick = () => location.reload();

    popup.classList.remove("d-none");
}

function closeLevelUpPopup() {
    const popup = document.getElementById("levelUpPopup");
    if (!popup) return;
    popup.classList.add("d-none");
}

// -------------------- RESET --------------------
function resetProgress() {
    localStorage.removeItem("holyQuizProgress");
    location.reload();
}

// -------------------- POPUP INSTALLATION PWA --------------------
function hideInstallPopup(saveChoice = false) {
    const popup = document.getElementById("installPopup");
    if (!popup) return;
    popup.classList.add("d-none");
    if (saveChoice) {
        localStorage.setItem("installPopupDismissed", "1");
    }
}

function showInstallPopup() {
    const popup = document.getElementById("installPopup");
    if (!popup) return;
    popup.classList.remove("d-none");
}

function setupInstallPopup() {
    const installBtn = document.getElementById("installAppBtn");
    const closeBtn = document.getElementById("closeInstallPopup");
    const laterBtn = document.getElementById("laterInstallBtn");
    const popup = document.getElementById("installPopup");

    if (!installBtn || !closeBtn || !laterBtn || !popup) return;

    closeBtn.addEventListener("click", () => hideInstallPopup(true));
    laterBtn.addEventListener("click", () => hideInstallPopup(true));

    popup.addEventListener("click", (e) => {
        if (e.target === popup) hideInstallPopup(true);
    });

    installBtn.addEventListener("click", async () => {
        // Navigateurs compatibles (Chrome/Edge/Android)
        if (deferredPrompt) {
            deferredPrompt.prompt();
            await deferredPrompt.userChoice;
            deferredPrompt = null;
            hideInstallPopup(true);
            return;
        }

        // iOS / Safari : pas de beforeinstallprompt
        const isiOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
        if (isiOS) {
            alert("📲 Sur iPhone/iPad : appuie sur Partager puis « Sur l’écran d’accueil ».");
        } else {
            alert("💻 Sur ordinateur : utilise le menu du navigateur (installer l’application / ajouter à l’écran d’accueil).");
        }
        hideInstallPopup(true);
    });

    window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        deferredPrompt = e;
    });

    window.addEventListener("appinstalled", () => {
        deferredPrompt = null;
        hideInstallPopup(true);
    });

    // Affichage automatique pour aider tous les joueurs (desktop/tablette/téléphone)
    const dismissed = localStorage.getItem("installPopupDismissed");
    const alreadyInstalled =
        window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true;

    if (!dismissed && !alreadyInstalled) {
        setTimeout(() => showInstallPopup(), 1200);
    }
}

// -------------------- INIT --------------------
window.onload = function () {
    loadProgress();
    setupInstallPopup();
};
