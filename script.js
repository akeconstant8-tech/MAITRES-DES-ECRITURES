// Les tableaux de questions sont définis ci-dessous.
// La variable `questions` est créée après ces tableaux.


const ancien = [

{q:"Qui était le père d'Abraham ?",a:["Nahor","Térach","Héber","Lot"],c:1},
{q:"Quel était le nom de la femme d'Isaac ?",a:["Rachel","Sara","Rébecca","Léa"],c:2},
{q:"Combien de jours dura le déluge ?",a:["40","120","150","365"],c:2},
{q:"Qui vendit Joseph aux Ismaélites ?",a:["Ses frères","Potiphar","Pharaon","Jacob"],c:0},
{q:"Quel était le nom du frère de Moïse ?",a:["Josué","Aaron","Caleb","Samuel"],c:1},
{q:"Qui succéda à Moïse ?",a:["Aaron","Josué","Caleb","Samuel"],c:1},
{q:"Quel juge possédait une force extraordinaire ?",a:["Gédéon","Samson","Barak","Jephthé"],c:1},
{q:"Quel prophète oignit David ?",a:["Nathan","Samuel","Gad","Élie"],c:1},
{q:"Qui interpréta les songes de Pharaon ?",a:["Joseph","Daniel","Moïse","Aaron"],c:0},
{q:"Quel roi construisit le premier Temple ?",a:["David","Salomon","Saül","Ézéchias"],c:1},
{q:"Quel prophète fut nourri par des corbeaux ?",a:["Élisée","Élie","Amos","Osée"],c:1},
{q:"Qui fut jeté dans la fosse aux lions ?",a:["Jérémie","Daniel","Ézéchiel","Néhémie"],c:1},
{q:"Quel prophète fut avalé par un grand poisson ?",a:["Jonas","Amos","Osée","Nahum"],c:0},
{q:"Quel roi consulta la sorcière d'En-Dor ?",a:["David","Saül","Salomon","Achab"],c:1},
{q:"Quel était le nom de la mère de Samuel ?",a:["Anne","Sara","Rébecca","Naomi"],c:0},
{q:"Qui reconstruisit les murailles de Jérusalem ?",a:["Esdras","Néhémie","Zorobabel","Josué"],c:1},
{q:"Combien d'espions furent envoyés en Canaan ?",a:["10","12","14","70"],c:1},
{q:"Quel était le nom du géant vaincu par David ?",a:["Og","Anak","Goliath","Sihon"],c:2},
{q:"Qui était le père de David ?",a:["Samuel","Isaï","Abner","Nathan"],c:1},
{q:"Quel prophète confronta les prophètes de Baal ?",a:["Élisée","Élie","Nathan","Michée"],c:1},
{q:"Quel roi fut frappé de lèpre ?",a:["Ozias","Achab","Joas","Joram"],c:0},
{q:"Qui trouva le livre de la loi sous Josias ?",a:["Hilkija","Nathan","Gad","Abiathar"],c:0},
{q:"Quel prophète vit les ossements desséchés ?",a:["Daniel","Ézéchiel","Amos","Joël"],c:1},
{q:"Qui était la fille de Jacob ?",a:["Miriam","Dina","Débora","Ruth"],c:1},
{q:"Quel homme lutta avec l'ange ?",a:["Abraham","Jacob","Isaac","Joseph"],c:1}

];


const nouveau = [

{q:"Dans quelle ville Jésus est-il né ?",a:["Nazareth","Bethléhem","Jérusalem","Capernaüm"],c:1},
{q:"Qui baptisa Jésus ?",a:["Pierre","Jean-Baptiste","André","Philippe"],c:1},
{q:"Combien de jours Jésus jeûna-t-il ?",a:["30","40","50","70"],c:1},
{q:"Quel disciple marcha sur les eaux ?",a:["Jean","Pierre","Jacques","Thomas"],c:1},
{q:"Qui trahit Jésus ?",a:["Pierre","Thomas","Judas","Jean"],c:2},
{q:"Qui porta la croix de Jésus ?",a:["Joseph","Simon de Cyrène","Pierre","Jean"],c:1},
{q:"Quel disciple douta de la résurrection ?",a:["Thomas","Pierre","Jean","André"],c:0},
{q:"Qui écrivit les Actes des Apôtres ?",a:["Paul","Luc","Marc","Pierre"],c:1},
{q:"Quel était le métier de Matthieu ?",a:["Pêcheur","Publicain","Médecin","Soldat"],c:1},
{q:"Quel fut le premier martyr chrétien ?",a:["Pierre","Étienne","Paul","Jacques"],c:1},
{q:"Qui remplaça Judas ?",a:["Barnabas","Matthias","Silas","Timothée"],c:1},
{q:"Quel apôtre était médecin ?",a:["Marc","Luc","Silas","Tite"],c:1},
{q:"Qui était surnommé fils de consolation ?",a:["Barnabas","Timothée","Marc","Silas"],c:0},
{q:"Dans quelle ville les disciples furent-ils appelés chrétiens pour la première fois ?",a:["Éphèse","Corinthe","Antioche","Jérusalem"],c:2},
{q:"Qui écrivit l'Apocalypse ?",a:["Pierre","Paul","Jean","Jacques"],c:2},
{q:"Sur quelle île Jean reçut-il l'Apocalypse ?",a:["Patmos","Malte","Crète","Chypre"],c:0},
{q:"Combien d'églises sont mentionnées dans l'Apocalypse ?",a:["5","6","7","8"],c:2},
{q:"Qui était la mère de Jean-Baptiste ?",a:["Marie","Anne","Élisabeth","Marthe"],c:2},
{q:"Qui coupa l'oreille de Malchus ?",a:["Jean","Pierre","Jacques","Thomas"],c:1},
{q:"Combien de jours Jésus resta-t-il sur terre après sa résurrection ?",a:["30","40","50","70"],c:1},
{q:"Quel était le nom hébreu de Paul ?",a:["Saul","Silas","Barnabas","Luc"],c:0},
{q:"Qui baptisa l'eunuque éthiopien ?",a:["Pierre","Philippe","Paul","Jean"],c:1},
{q:"Quel était le métier de Zachée ?",a:["Pêcheur","Publicain","Pharisien","Soldat"],c:1},
{q:"Combien de paniers restèrent après la multiplication des 5000 ?",a:["7","10","12","14"],c:2},
{q:"Qui demanda le corps de Jésus ?",a:["Nicodème","Joseph d'Arimathée","Pierre","Jean"],c:1}

];

const prophetes = [

{q:"Quel prophète fut avalé par un grand poisson ?",a:["Amos","Jonas","Osée","Nahum"],c:1},

{q:"Quel prophète annonça la naissance du Messie d'une vierge ?",a:["Jérémie","Ésaïe","Ézéchiel","Daniel"],c:1},

{q:"Quel prophète vit une vallée d'ossements desséchés ?",a:["Daniel","Ézéchiel","Joël","Amos"],c:1},

{q:"Quel prophète reçut la vision des 70 semaines ?",a:["Ésaïe","Jérémie","Daniel","Aggée"],c:2},

{q:"Quel prophète épousa Gomer ?",a:["Amos","Osée","Michée","Nahum"],c:1},

{q:"Qui affronta les prophètes de Baal au mont Carmel ?",a:["Élisée","Élie","Nathan","Samuel"],c:1},

{q:"Quel prophète fut enlevé au ciel dans un char de feu ?",a:["Élisée","Élie","Ézéchiel","Amos"],c:1},

{q:"Quel prophète fut appelé alors qu'il était enfant dans le temple ?",a:["Jérémie","Samuel","Nathan","Élie"],c:1},

{q:"Quel prophète pleura sur Jérusalem ?",a:["Daniel","Jérémie","Michée","Osée"],c:1},

{q:"Quel prophète annonça l'effusion du Saint-Esprit ?",a:["Amos","Joël","Sophonie","Habacuc"],c:1},

{q:"Quel prophète fut jeté dans une citerne ?",a:["Jérémie","Ésaïe","Joël","Nahum"],c:0},

{q:"Quel prophète prophétisa après l'exil avec Zacharie ?",a:["Aggée","Amos","Abdias","Michée"],c:0},

{q:"Quel prophète vit Dieu assis sur un trône élevé ?",a:["Daniel","Ésaïe","Ézéchiel","Joël"],c:1},

{q:"Quel prophète fut contemporain du roi Ézéchias ?",a:["Michée","Osée","Amos","Les deux premiers"],c:3},

{q:"Quel prophète annonça la destruction de Ninive ?",a:["Nahum","Jonas","Amos","Joël"],c:0},

{q:"Quel prophète demanda : 'Jusques à quand, Éternel ?'",a:["Habacuc","Aggée","Abdias","Nahum"],c:0},

{q:"Quel prophète vit quatre animaux sortir de la mer ?",a:["Daniel","Ézéchiel","Joël","Amos"],c:0},

{q:"Quel prophète interpréta l'écriture sur la muraille ?",a:["Jérémie","Daniel","Ézéchiel","Nathan"],c:1},

{q:"Quel prophète annonça Bethléhem comme lieu de naissance du Messie ?",a:["Michée","Amos","Osée","Sophonie"],c:0},

{q:"Quel prophète fut envoyé vers les nations dès sa jeunesse ?",a:["Jérémie","Ésaïe","Élie","Joël"],c:0},

{q:"Quel prophète eut une vision de roues remplies d'yeux ?",a:["Daniel","Ézéchiel","Joël","Amos"],c:1},

{q:"Quel prophète annonça le jour de l'Éternel avec des sauterelles ?",a:["Joël","Nahum","Abdias","Sophonie"],c:0},

{q:"Quel prophète fut berger avant son appel ?",a:["Amos","Osée","Michée","Nahum"],c:0},

{q:"Quel prophète reçut l'ordre de manger un rouleau ?",a:["Ézéchiel","Daniel","Amos","Joël"],c:0},

{q:"Quel prophète annonça la venue du messager préparant le chemin du Seigneur ?",a:["Malachie","Aggée","Nahum","Abdias"],c:0}

];


const rois = [

{q:"Qui fut le premier roi d'Israël ?",a:["David","Salomon","Saül","Samuel"],c:2},

{q:"Quel roi demanda la sagesse à Dieu ?",a:["David","Saül","Salomon","Ézéchias"],c:2},

{q:"Quel roi construisit le premier Temple de Jérusalem ?",a:["David","Salomon","Roboam","Josias"],c:1},

{q:"Quel roi consulta la sorcière d'En-Dor ?",a:["David","Saül","Achab","Salomon"],c:1},

{q:"Qui succéda à David sur le trône ?",a:["Absalom","Salomon","Adonija","Roboam"],c:1},

{q:"Quel roi vit le royaume divisé après sa mort ?",a:["Saül","David","Salomon","Josias"],c:2},

{q:"Qui était le fils de Salomon devenu roi de Juda ?",a:["Jéroboam","Roboam","Abija","Asa"],c:1},

{q:"Quel roi d'Israël établit les veaux d'or à Béthel et Dan ?",a:["Achab","Jéroboam","Omri","Jéhu"],c:1},

{q:"Quel roi épousa Jézabel ?",a:["Achab","Omri","Joram","Jéhu"],c:0},

{q:"Quel roi fut oint par Samuel alors qu'il gardait les brebis ?",a:["Saül","David","Salomon","Absalom"],c:1},

{q:"Quel roi fut célèbre pour sa richesse exceptionnelle ?",a:["David","Salomon","Ézéchias","Josias"],c:1},

{q:"Quel roi fut frappé de lèpre pour avoir offert le parfum dans le Temple ?",a:["Achaz","Ozias","Manassé","Joas"],c:1},

{q:"Quel roi trouva le livre de la loi pendant la restauration du Temple ?",a:["Josias","Ézéchias","Joas","Asa"],c:0},

{q:"Quel roi pria Dieu et obtint 15 années supplémentaires de vie ?",a:["Josias","Ézéchias","Asa","Jotham"],c:1},

{q:"Quel roi fit passer son fils par le feu ?",a:["Josias","Manassé","Ézéchias","Asa"],c:1},

{q:"Quel roi fut le plus jeune à commencer son règne à 8 ans ?",a:["Josias","Joas","Manassé","Amatsia"],c:1},

{q:"Quel roi détruisit la maison d'Achab ?",a:["Jéhu","Jéroboam","Baesha","Omri"],c:0},

{q:"Quel roi fut conseillé par le prophète Ésaïe ?",a:["Saül","Ézéchias","Achab","Jéhu"],c:1},

{q:"Quel roi perdit dix tribus à cause de sa dureté ?",a:["Salomon","Roboam","Achaz","Abija"],c:1},

{q:"Quel roi reconstruisit les villes fortifiées de Juda ?",a:["Asa","David","Joram","Joachaz"],c:0},

{q:"Quel roi fut emmené captif à Babylone après la chute de Jérusalem ?",a:["Sédécias","Josias","Ézéchias","Joas"],c:0},

{q:"Quel roi vit une main écrire sur une muraille pendant un festin ?",a:["Nebucadnetsar","Belschatsar","Darius","Cyrus"],c:1},

{q:"Quel roi de Babylone eut un songe d'une grande statue interprété par Daniel ?",a:["Darius","Nebucadnetsar","Cyrus","Belschatsar"],c:1},

{q:"Quel roi de Perse permit aux Juifs de retourner à Jérusalem ?",a:["Darius","Artaxerxès","Cyrus","Assuérus"],c:2},

{q:"Quel roi fit jeter Daniel dans la fosse aux lions ?",a:["Nebucadnetsar","Cyrus","Darius","Belschatsar"],c:2}

];

const apotres = [

{q:"Qui remplaça Judas Iscariot parmi les douze ?",a:["Barnabas","Matthias","Silas","Tite"],c:1},

{q:"Quel apôtre était collecteur d'impôts avant de suivre Jésus ?",a:["Pierre","Matthieu","Thomas","André"],c:1},

{q:"Quel apôtre était surnommé 'le disciple que Jésus aimait' ?",a:["Pierre","Jean","Jacques","Philippe"],c:1},

{q:"Qui était le frère de Pierre ?",a:["Jacques","Jean","André","Philippe"],c:2},

{q:"Quel apôtre douta de la résurrection de Jésus ?",a:["Thomas","Matthieu","Simon","Jude"],c:0},

{q:"Qui écrivit l'Apocalypse ?",a:["Pierre","Paul","Jean","Jacques"],c:2},

{q:"Quel apôtre était médecin ?",a:["Marc","Luc","Silas","Tite"],c:1},

{q:"Qui était surnommé 'fils de consolation' ?",a:["Barnabas","Timothée","Marc","Tite"],c:0},

{q:"Quel apôtre évangélisa principalement les nations païennes ?",a:["Pierre","Paul","Jean","André"],c:1},

{q:"Quel apôtre fut aveuglé sur le chemin de Damas ?",a:["Pierre","Paul","Jacques","Jean"],c:1},

{q:"Quel apôtre baptisa l'eunuque éthiopien ?",a:["Pierre","Philippe","Paul","Barnabas"],c:1},

{q:"Quel apôtre fut libéré miraculeusement de prison par un ange ?",a:["Jean","Pierre","André","Thomas"],c:1},

{q:"Qui accompagna Paul lors de son premier voyage missionnaire ?",a:["Barnabas","Luc","Timothée","Silas"],c:0},

{q:"Quel apôtre était originaire de Tarse ?",a:["Pierre","Paul","Jean","Thomas"],c:1},

{q:"Quel apôtre prêcha le jour de la Pentecôte ?",a:["Pierre","Jean","Jacques","André"],c:0},

{q:"Qui fut lapidé alors qu'il témoignait de Christ ?",a:["Étienne","Philippe","Barnabas","Marc"],c:0},

{q:"Quel apôtre écrivit l'épître aux Romains ?",a:["Pierre","Jean","Paul","Jacques"],c:2},

{q:"Quel apôtre fut appelé Saul avant sa conversion ?",a:["Paul","Barnabas","Silas","Timothée"],c:0},

{q:"Quel apôtre était fabricant de tentes ?",a:["Pierre","Paul","André","Philippe"],c:1},

{q:"Quel apôtre accompagna Paul et Silas à Philippes ?",a:["Luc","Tite","Barnabas","Marc"],c:0},

{q:"Qui écrivit l'Évangile selon Marc ?",a:["Marc","Pierre","Luc","Jean"],c:0},

{q:"Quel apôtre était frère de Jacques, fils de Zébédée ?",a:["Pierre","Jean","André","Philippe"],c:1},

{q:"Quel apôtre demanda à voir le Père ?",a:["Thomas","Philippe","Matthieu","Simon"],c:1},

{q:"Quel apôtre porta aussi le nom de Nathanaël ?",a:["Barthélemy","Jude","Simon","Matthias"],c:0},

{q:"Qui déclara : 'Seigneur, à qui irions-nous ? Tu as les paroles de la vie éternelle' ?",a:["Jean","Pierre","Thomas","André"],c:1}

];

const apocalypse = [

{q:"Qui reçut la révélation de l'Apocalypse ?",a:["Pierre","Paul","Jean","Jacques"],c:2},

{q:"Sur quelle île Jean reçut-il cette révélation ?",a:["Crète","Patmos","Malte","Chypre"],c:1},

{q:"Combien d'églises sont mentionnées dans l'Apocalypse ?",a:["5","6","7","8"],c:2},

{q:"Quelle église avait abandonné son premier amour ?",a:["Smyrne","Éphèse","Pergame","Thyatire"],c:1},

{q:"Quelle église était qualifiée de tiède ?",a:["Laodicée","Philadelphie","Sardes","Pergame"],c:0},

{q:"Combien d'anciens entouraient le trône de Dieu ?",a:["12","24","70","144"],c:1},

{q:"Combien d'êtres vivants se tenaient autour du trône ?",a:["2","4","6","7"],c:1},

{q:"Combien de sceaux le livre contenait-il ?",a:["5","6","7","12"],c:2},

{q:"Quelle couleur avait le premier cheval ?",a:["Rouge","Noir","Blanc","Verdâtre"],c:2},

{q:"Quelle couleur avait le cheval de la famine ?",a:["Rouge","Noir","Blanc","Jaune"],c:1},

{q:"Combien de trompettes furent sonnées ?",a:["5","6","7","12"],c:2},

{q:"Quel est le nom de l'étoile tombée du ciel sur les eaux ?",a:["Abaddon","Apollyon","Absinthe","Lucifer"],c:2},

{q:"Combien de mois les sauterelles tourmentèrent-elles les hommes ?",a:["3","5","7","12"],c:1},

{q:"Quel est le nom de l'ange de l'abîme ?",a:["Michel","Gabriel","Abaddon","Raphaël"],c:2},

{q:"Combien de témoins prophétisent à Jérusalem ?",a:["1","2","3","4"],c:1},

{q:"Combien de jours les deux témoins prophétisent-ils ?",a:["1000","1260","1290","1335"],c:1},

{q:"Combien de tribus composent les 144000 scellés ?",a:["10","12","14","24"],c:1},

{q:"Combien de personnes sont scellées de chaque tribu ?",a:["1000","12000","24000","144000"],c:1},

{q:"Quel est le nombre de la bête ?",a:["616","666","777","999"],c:1},

{q:"Combien de têtes possède la bête qui monte de la mer ?",a:["5","7","10","12"],c:1},

{q:"Combien de cornes possède cette bête ?",a:["7","10","12","14"],c:1},

{q:"Comment s'appelle la grande prostituée ?",a:["Jérusalem","Rome","Babylone","Ninive"],c:2},

{q:"Quel est le nom de la ville qui descend du ciel ?",a:["Éphèse","Babylone","Nouvelle Jérusalem","Sion"],c:2},

{q:"Combien de portes possède la Nouvelle Jérusalem ?",a:["7","10","12","24"],c:2},

{q:"Combien d'années dure le règne de Christ avant le jugement final selon Apocalypse 20 ?",a:["100","500","1000","7000"],c:2}

];

const questions = {
    ancien: ancien,
    nouveau: nouveau,
    prophetes: prophetes,
    rois: rois,
    apotres: apotres,
    apocalypse: apocalypse
};

let currentQuestion = 0;
let score = 0;
let timer = null;
let timeLeft = 90;
let currentCategory = "";

const unlockLevels = {
    ancien: true,
    nouveau: false,
    prophetes: false,
    rois: false,
    apotres: false,
    apocalypse: false
};

const requiredScore = 70;

function saveProgress() {
    localStorage.setItem(
        "holyQuizProgress",
        JSON.stringify(unlockLevels)
    );
}

function loadProgress() {
    const saved = localStorage.getItem("holyQuizProgress");

    if (saved) {
        Object.assign(
            unlockLevels,
            JSON.parse(saved)
        );
    }
}

function shuffle(array) {
    let currentIndex = array.length;

    while (currentIndex !== 0) {

        let randomIndex =
            Math.floor(
                Math.random() * currentIndex
            );

        currentIndex--;

        [
            array[currentIndex],
            array[randomIndex]
        ] = [
            array[randomIndex],
            array[currentIndex]
        ];
    }

    return array;
}

let quizQuestions = [];

function startQuiz(category) {

    if (!unlockLevels[category]) {
        alert(
            "🔒 Vous devez terminer l'étape précédente."
        );
        return;
    }

    currentCategory = category;

    quizQuestions =
        shuffle(
            [...questions[category]]
        );

    currentQuestion = 0;
    score = 0;
    timeLeft = 90;

    document.getElementById("quizBox")
        .classList.remove("d-none");

    document.getElementById("result")
        .classList.add("d-none");

    document.getElementById("score")
        .innerHTML = "Score : 0";

    document.getElementById("timer")
        .innerHTML = "90";

    loadQuestion();
    startTimer();
}

function loadQuestion() {

    const q =
        quizQuestions[currentQuestion];

    document.getElementById("question")
        .innerHTML = `
        <small>
        Question ${currentQuestion + 1}
        / ${quizQuestions.length}
        </small>
        <br><br>
        ${q.q}
    `;

    let answersHTML = "";

    q.a.forEach((answer,index)=>{

                // Each answer is wrapped to allow showing a supporting verse/explanation beside it
                const refText = q.ref ? q.ref : "";

                answersHTML += `
                <div class="answer-wrap">
                    <button
                        class="answer-btn"
                        onclick="checkAnswer(${index})">
                        ${answer}
                    </button>
                    <div class="answer-verse d-none">${refText}</div>
                </div>
                `;
    });

    document.getElementById("answers")
        .innerHTML = answersHTML;

    updateProgress();
}

function checkAnswer(index) {

    const correct =
        quizQuestions[currentQuestion].c;

    const buttons =
        document.querySelectorAll(
            ".answer-btn"
        );

    buttons.forEach(btn=>{
        btn.disabled = true;
    });

    if(index === correct){

        score++;

        buttons[index]
            .classList.add("correct");

        // show supporting verse if present
        const wrap = buttons[index].closest('.answer-wrap');
        if(wrap){
            const verseEl = wrap.querySelector('.answer-verse');
            if(verseEl && verseEl.textContent.trim()){
                verseEl.classList.remove('d-none');
                verseEl.classList.add('show');
            }
        }

    }else{

        buttons[index]
            .classList.add("wrong");

        buttons[correct]
            .classList.add("correct");

        // show supporting verse for the correct answer if present
        const wrap = buttons[correct].closest('.answer-wrap');
        if(wrap){
            const verseEl = wrap.querySelector('.answer-verse');
            if(verseEl && verseEl.textContent.trim()){
                verseEl.classList.remove('d-none');
                verseEl.classList.add('show');
            }
        }
    }

    document.getElementById("score")
        .innerHTML =
        `Score : ${score}`;

    setTimeout(()=>{

        currentQuestion++;

        if(
            currentQuestion <
            quizQuestions.length
        ){

            loadQuestion();

        }else{

            showResult();
        }

    },1000);
}

function updateProgress() {

    const percent =
    (
        currentQuestion /
        quizQuestions.length
    ) * 100;

    document.getElementById(
        "progressBar"
    ).style.width =
    percent + "%";
}

function startTimer() {

    clearInterval(timer);

    const timerEl = document.getElementById("timer");

    // état initial (au cas où on relance avec <10s)
    if(timeLeft <= 10){
        timerEl.classList.add("timer-warning");
    } else {
        timerEl.classList.remove("timer-warning");
    }

    timer = setInterval(()=>{

        timeLeft--;

        timerEl.innerHTML = timeLeft;

        if(timeLeft <= 10){
            timerEl.classList.add("timer-warning");
        } else {
            timerEl.classList.remove("timer-warning");
        }

        if(timeLeft <= 0){

            clearInterval(timer);

            showResult();
        }

    },1000);
}

function showResult() {

    clearInterval(timer);

    document.getElementById("quizBox")
        .classList.add("d-none");

    document.getElementById("result")
        .classList.remove("d-none");

    const percent =
        Math.round(
            (score /
            quizQuestions.length)
            * 100
        );

    let message = "";
    let badge = "";

    if(percent >= 90){

        badge =
        "👑 Maître des Écritures";

    }else if(percent >= 70){

        badge =
        "🥇 Guerrier de la Foi";

    }else{

        badge =
        "🥉 Disciple Débutant";
    }

    if(percent >= requiredScore){

        message =
        "✅ Niveau validé";

        switch(currentCategory){

            case "ancien":
                unlockLevels.nouveau = true;
                break;

            case "nouveau":
                unlockLevels.prophetes = true;
                break;

            case "prophetes":
                unlockLevels.rois = true;
                break;

            case "rois":
                unlockLevels.apotres = true;
                break;

            case "apotres":
                unlockLevels.apocalypse = true;
                break;
        }

        saveProgress();

    }else{

        message =
        "❌ Vous devez obtenir au moins 70 %";
    }

    document.getElementById(
        "finalScore"
    ).innerHTML = `

    <h1>${percent}%</h1>

    <h3>
    ${score}
    /
    ${quizQuestions.length}
    </h3>

    <p>${message}</p>

    <h2>${badge}</h2>
    `;
}

function resetProgress(){

    localStorage.removeItem(
        "holyQuizProgress"
    );

    location.reload();
}

window.onload = function(){

    loadProgress();
};