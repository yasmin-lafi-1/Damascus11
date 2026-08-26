/* =====================================================
   اسأل المثقف | معرض الكتاب الدمشقي
   Quiz JavaScript - Complete Bilingual Engine
===================================================== */

const quizData = {
    literature: [
        {
            question: "من مؤلف رواية رجال في الشمس؟",
            question_en: "Who is the author of the novel 'Men in the Sun'?",
            options: ["نجيب محفوظ", "غسان كنفاني", "إليف شافاق", "محمود درويش"],
            options_en: ["Naguib Mahfouz", "Ghassan Kanafani", "Elif Shafak", "Mahmoud Darwish"],
            answer: 1
        },
        {
            question: "من هو صاحب كتاب كليلة ودمنة (المترجم إلى العربية)؟",
            question_en: "Who translated the classic 'Kalila wa Dimna' into Arabic?",
            options: ["ابن المقفع", "الجاحظ", "المتنبي", "أبو العلاء المعري"],
            options_en: ["Ibn al-Muqaffa", "Al-Jahiz", "Al-Mutanabbi", "Abu al-Ala al-Maarri"],
            answer: 0
        },
        {
            question: "من لُقّب بأمير الشعراء؟",
            question_en: "Who was titled the 'Prince of Poets'?",
            options: ["المتنبي", "أحمد شوقي", "نزار قباني", "محمود درويش"],
            options_en: ["Al-Mutanabbi", "Ahmed Shawqi", "Nizar Qabbani", "Mahmoud Darwish"],
            answer: 1
        },
        {
            question: "من مؤلف رواية البؤساء؟",
            question_en: "Who is the author of 'Les Misérables'?",
            options: ["فيكتور هوغو", "تولستوي", "دوستويفسكي", "شكسبير"],
            options_en: ["Victor Hugo", "Leo Tolstoy", "Fyodor Dostoevsky", "William Shakespeare"],
            answer: 0
        },
        {
            question: "من هو الشاعر المعروف بلقب شاعر النيل؟",
            question_en: "Which poet was known as the 'Poet of the Nile'?",
            options: ["حافظ إبراهيم", "أحمد شوقي", "نزار قباني", "أبو تمام"],
            options_en: ["Hafez Ibrahim", "Ahmed Shawqi", "Nizar Qabbani", "Abu Tammam"],
            answer: 0
        },
        {
            question: "من مؤلف رواية مئة عام من العزلة؟",
            question_en: "Who wrote 'One Hundred Years of Solitude'?",
            options: ["باولو كويلو", "غابرييل غارسيا ماركيز", "إرنست همنغواي", "فيودور دوستويفسكي"],
            options_en: ["Paulo Coelho", "Gabriel García Márquez", "Ernest Hemingway", "Fyodor Dostoevsky"],
            answer: 1
        },
        {
            question: "من مؤلف مسرحية روميو وجولييت؟",
            question_en: "Who wrote the play 'Romeo and Juliet'?",
            options: ["شكسبير", "فيكتور هوغو", "دانتي", "هوميروس"],
            options_en: ["William Shakespeare", "Victor Hugo", "Dante", "Homer"],
            answer: 0
        },
        {
            question: "من صاحب كتاب الأغاني؟",
            question_en: "Who authored 'Kitab al-Aghani' (Book of Songs)?",
            options: ["أبو الفرج الأصفهاني", "الجاحظ", "ابن خلدون", "ابن سينا"],
            options_en: ["Abu al-Faraj al-Isfahani", "Al-Jahiz", "Ibn Khaldun", "Ibn Sina"],
            answer: 0
        },
        {
            question: "من هو الشاعر الفلسطيني صاحب قصيدة سجل أنا عربي؟",
            question_en: "Which Palestinian poet wrote 'Write Down, I am an Arab'?",
            options: ["سميح القاسم", "محمود درويش", "نزار قباني", "أدونيس"],
            options_en: ["Samih al-Qasim", "Mahmoud Darwish", "Nizar Qabbani", "Adonis"],
            answer: 1
        },
        {
            question: "من مؤلف رواية الحرب والسلام؟",
            question_en: "Who wrote the masterpiece novel 'War and Peace'?",
            options: ["تولستوي", "دوستويفسكي", "تشيخوف", "غوركي"],
            options_en: ["Leo Tolstoy", "Fyodor Dostoevsky", "Anton Chekhov", "Maxim Gorky"],
            answer: 0
        }
    ],

    history: [
        {
            question: "أين قامت الحضارة المصرية القديمة؟",
            question_en: "Where did ancient Egyptian civilization develop?",
            options: ["على نهر النيل", "على نهر دجلة", "على نهر الفرات", "على نهر الأردن"],
            options_en: ["Along the Nile River", "Along the Tigris", "Along the Euphrates", "Along the Jordan River"],
            answer: 0
        },
        {
            question: "من بنى الأهرامات في الجيزة؟",
            question_en: "Who built the great Pyramids of Giza?",
            options: ["المصريون القدماء", "الرومان", "الفينيقيون", "الفرس"],
            options_en: ["Ancient Egyptians", "Romans", "Phoenicians", "Persians"],
            answer: 0
        },
        {
            question: "في أي قارة تقع اليونان القديمة؟",
            question_en: "On which continent is ancient Greece located?",
            options: ["أوروبا", "آسيا", "أفريقيا", "أستراليا"],
            options_en: ["Europe", "Asia", "Africa", "Australia"],
            answer: 0
        },
        {
            question: "ما اسم المدينة التاريخية التي كانت تعرف بالقسطنطينية؟",
            question_en: "What is the historical name of Constantinople today?",
            options: ["إسطنبول", "دمشق", "روما", "أنقرة"],
            options_en: ["Istanbul", "Damascus", "Rome", "Ankara"],
            answer: 0
        },
        {
            question: "من هو القائد الذي فتح القسطنطينية عام 1453؟",
            question_en: "Which leader conquered Constantinople in 1453?",
            options: ["صلاح الدين الأيوبي", "محمد الفاتح", "طارق بن زياد", "خالد بن الوليد"],
            options_en: ["Saladin", "Mehmed the Conqueror", "Tariq ibn Ziyad", "Khalid ibn al-Walid"],
            answer: 1
        },
        {
            question: "أين تقع مدينة تدمر الأثرية؟",
            question_en: "In which country is the ancient city of Palmyra located?",
            options: ["سوريا", "العراق", "مصر", "الأردن"],
            options_en: ["Syria", "Iraq", "Egypt", "Jordan"],
            answer: 0
        },
        {
            question: "ما هي عاصمة الإمبراطورية البيزنطية؟",
            question_en: "What was the capital of the Byzantine Empire?",
            options: ["القسطنطينية", "أثينا", "الإسكندرية", "قرطاج"],
            options_en: ["Constantinople", "Athens", "Alexandria", "Carthage"],
            answer: 0
        },
        {
            question: "من مؤسس علم الاجتماع وفلسفة التاريخ؟",
            question_en: "Who is celebrated as the founder of sociology and history philosophy?",
            options: ["ابن خلدون", "ابن بطوطة", "ابن رشد", "الفارابي"],
            options_en: ["Ibn Khaldun", "Ibn Battuta", "Ibn Rushd", "Al-Farabi"],
            answer: 0
        },
        {
            question: "في أي عام انتهت الحرب العالمية الثانية؟",
            question_en: "In which year did World War II end?",
            options: ["1945", "1939", "1918", "1950"],
            options_en: ["1945", "1939", "1918", "1950"],
            answer: 0
        },
        {
            question: "ما هي أقدم حضارة في بلاد الرافدين؟",
            question_en: "What is considered the earliest civilization of Mesopotamia?",
            options: ["الحضارة السومرية", "الحضارة البابلية", "الحضارة الآشورية", "الحضارة الأكادية"],
            options_en: ["Sumerian Civilization", "Babylonian Civilization", "Assyrian Civilization", "Akkadian Civilization"],
            answer: 0
        }
    ],

    syria: [
        {
            question: "ما عاصمة سوريا؟",
            question_en: "What is the capital of Syria?",
            options: ["دمشق", "حلب", "حمص", "اللاذقية"],
            options_en: ["Damascus", "Aleppo", "Homs", "Latakia"],
            answer: 0
        },
        {
            question: "ما المدينة السورية المشهورة بقلعتها التاريخية الشامخة؟",
            question_en: "Which Syrian city is renowned for its iconic historic citadel?",
            options: ["حلب", "طرطوس", "درعا", "الرقة"],
            options_en: ["Aleppo", "Tartus", "Daraa", "Raqqa"],
            answer: 0
        },
        {
            question: "ما اسم السوق الدمشقي الأثري الأشهر المغطى بالحديد؟",
            question_en: "What is the name of Damascus' most famous covered souq?",
            options: ["سوق الحميدية", "سوق واقف", "سوق المباركية", "سوق العطارين"],
            options_en: ["Souq Al-Hamidiyah", "Souq Waqif", "Souq Al-Mubarakiya", "Souq Al-Attareen"],
            answer: 0
        },
        {
            question: "أين تقع مدينة تدمر الأثرية في سوريا؟",
            question_en: "Where is the ancient city of Palmyra geographically situated?",
            options: ["بادية حمص", "ريف دمشق", "حلب", "اللاذقية"],
            options_en: ["Syrian Desert (Homs)", "Rural Damascus", "Aleppo", "Latakia"],
            answer: 0
        },
        {
            question: "ما المدينة السورية المعروفة تاريخياً بصناعة الصابون الغار الطبيعي؟",
            question_en: "Which Syrian city is globally renowned for traditional Laurel soap?",
            options: ["حلب", "درعا", "الرقة", "إدلب"],
            options_en: ["Aleppo", "Daraa", "Raqqa", "Idlib"],
            answer: 0
        },
        {
            question: "ما اسم الجامع الشهير الواقع في قلب دمشق القديمة؟",
            question_en: "What is the grand historical mosque in the heart of Old Damascus?",
            options: ["الجامع الأموي", "جامع الأزهر", "جامع القيروان", "جامع السلطان أحمد"],
            options_en: ["Umayyad Mosque", "Al-Azhar Mosque", "Kairouan Mosque", "Sultan Ahmed Mosque"],
            answer: 0
        },
        {
            question: "ما هو النهر الذي يمر بمدينة دمشق وتفرعاته الشهيرة؟",
            question_en: "Which river flows through Damascus and gives life to its oasis?",
            options: ["نهر بردى", "نهر الفرات", "نهر العاصي", "نهر دجلة"],
            options_en: ["Barada River", "Euphrates River", "Orontes River", "Tigris River"],
            answer: 0
        },
        {
            question: "ما هي ملكة تدمر التاريخية الشهيرة التي قادت التمرد ضد روما؟",
            question_en: "Who was the legendary Queen of Palmyra who challenged Rome?",
            options: ["الملكة زنوبيا", "الملكة بلقيس", "الملكة كليوباترا", "الملكة نفرتيتي"],
            options_en: ["Queen Zenobia", "Queen Bilqis", "Queen Cleopatra", "Queen Nefertiti"],
            answer: 0
        },
        {
            question: "ما هي أقدم أبجدية مكتوبة في التاريخ اكتُشفت في الساحل السوري؟",
            question_en: "What is the earliest recorded cuneiform alphabet discovered on Syria's coast?",
            options: ["أبجدية أوغاريت", "الأبجدية الفينيقية", "الأبجدية الآرامية", "الأبجدية الهيروغليفية"],
            options_en: ["Ugaritic Alphabet", "Phoenician Alphabet", "Aramaic Alphabet", "Hieroglyphic Alphabet"],
            answer: 0
        },
        {
            question: "ما النهر الذي يمر بمدينة حماة وتدور عليه النواعير الشهيرة؟",
            question_en: "Which river powers the historical waterwheels (Norias) of Hama?",
            options: ["نهر العاصي", "نهر بردى", "نهر الفرات", "نهر السن"],
            options_en: ["Orontes River (Al-Asi)", "Barada River", "Euphrates River", "Al-Senn River"],
            answer: 0
        }
    ],

    books: [
        {
            question: "من مؤلف كتاب مقدمة ابن خلدون؟",
            question_en: "Who is the author of 'The Muqaddimah'?",
            options: ["ابن خلدون", "ابن بطوطة", "ابن رشد", "الغزالي"],
            options_en: ["Ibn Khaldun", "Ibn Battuta", "Ibn Rushd", "Al-Ghazali"],
            answer: 0
        },
        {
            question: "من مؤلف كتاب طوق الحمامة في الألفة والأُلاّف؟",
            question_en: "Who authored 'The Ring of the Dove' (Tawq al-Hamama)?",
            options: ["ابن حزم الأندلسي", "ابن عبد ربه", "ابن خفاجة", "لسان الدين بن الخطيب"],
            options_en: ["Ibn Hazm al-Andalusi", "Ibn Abd Rabbih", "Ibn Khafaja", "Ibn al-Khatib"],
            answer: 0
        },
        {
            question: "من مؤلف كتاب إحياء علوم الدين؟",
            question_en: "Who is the author of 'Ihya Ulum al-Din' (Revival of Religious Sciences)?",
            options: ["أبو حامد الغزالي", "ابن تيمية", "ابن القيم", "الشافعي"],
            options_en: ["Abu Hamid al-Ghazali", "Ibn Taymiyyah", "Ibn al-Qayyim", "Al-Shafi'i"],
            answer: 0
        },
        {
            question: "من مؤلف كتاب الداء والدواء؟",
            question_en: "Who authored 'The Sickness and the Cure' (Al-Daa' wa Al-Dawaa)?",
            options: ["ابن قيم الجوزية", "ابن تيمية", "الغزالي", "ابن سينا"],
            options_en: ["Ibn Qayyim al-Jawziyya", "Ibn Taymiyyah", "Al-Ghazali", "Ibn Sina"],
            answer: 0
        },
        {
            question: "من مؤلف الرواية الفلسفية حي بن يقظان؟",
            question_en: "Who wrote the philosophical novel 'Hayy ibn Yaqdhan'?",
            options: ["ابن طفيل", "ابن رشد", "الفارابي", "الجاحظ"],
            options_en: ["Ibn Tufayl", "Ibn Rushd", "Al-Farabi", "Al-Jahiz"],
            answer: 0
        },
        {
            question: "من مؤلف رواية عائد إلى حيفا؟",
            question_en: "Who wrote the celebrated novel 'Returning to Haifa'?",
            options: ["غسان كنفاني", "نجيب محفوظ", "نزار قباني", "إميل حبيبي"],
            options_en: ["Ghassan Kanafani", "Naguib Mahfouz", "Nizar Qabbani", "Emile Habibi"],
            answer: 0
        },
        {
            question: "من مؤلفة رواية قواعد العشق الأربعون؟",
            question_en: "Who is the author of 'The Forty Rules of Love'?",
            options: ["إليف شافاق", "أحلام مستغانمي", "رضوى عاشور", "غادة السمان"],
            options_en: ["Elif Shafak", "Ahlam Mosteghanemi", "Radwa Ashour", "Ghada al-Samman"],
            answer: 0
        },
        {
            question: "من مؤلف كتاب البخلاء؟",
            question_en: "Who authored the classic literary work 'Kitab al-Bukhala' (The Book of Misers)?",
            options: ["الجاحظ", "ابن المقفع", "المتنبي", "أبو العلاء المعري"],
            options_en: ["Al-Jahiz", "Ibn al-Muqaffa", "Al-Mutanabbi", "Abu al-Ala al-Maarri"],
            answer: 0
        },
        {
            question: "من مؤلف كتاب الأمير في الفلسفة السياسية؟",
            question_en: "Who authored the political treatise 'The Prince'?",
            options: ["نيكولو مكيافيلي", "أفلاطون", "أرسطو", "سقراط"],
            options_en: ["Niccolò Machiavelli", "Plato", "Aristotle", "Socrates"],
            answer: 0
        },
        {
            question: "من مؤلف كتاب الجمهورية؟",
            question_en: "Who authored the philosophical classic 'The Republic'?",
            options: ["أفلاطون", "أرسطو", "سقراط", "ابن رشد"],
            options_en: ["Plato", "Aristotle", "Socrates", "Ibn Rushd"],
            answer: 0
        }
    ]
};

let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let selectedCategory = "";

function isEnglish() {
    return (localStorage.getItem("selectedLanguage") || "ar") === "en";
}

const categorySection = document.getElementById("category-section");
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const currentQuestionElement = document.getElementById("current-question");
const totalQuestionsElement = document.getElementById("total-questions");
const timerElement = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");
const answerMessage = document.getElementById("answer-message");
const nextButton = document.getElementById("next-button");
const scoreElement = document.getElementById("score");
const resultLevelElement = document.getElementById("result-level");
const resultMessageElement = document.getElementById("result-message");
const restartButton = document.getElementById("restart-button");

document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;
        questions = quizData[selectedCategory] || [];
        startQuiz();
    });
});

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    if (categorySection) categorySection.style.display = "none";
    if (resultContainer) resultContainer.style.display = "none";
    if (quizContainer) quizContainer.style.display = "block";
    if (totalQuestionsElement) totalQuestionsElement.textContent = questions.length;
    showQuestion();
}

function showQuestion() {
    clearInterval(timer);
    if (!answerMessage) return;
    answerMessage.textContent = "";
    answerMessage.className = "answer-message";
    if (nextButton) nextButton.style.display = "none";

    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) {
        showResult();
        return;
    }

    const isEn = isEnglish();
    questionElement.textContent = isEn ? (currentQuestion.question_en || currentQuestion.question) : currentQuestion.question;
    currentQuestionElement.textContent = currentQuestionIndex + 1;

    createOptions(currentQuestion);
    updateProgress();
    startTimer();
}

function createOptions(question) {
    if (!optionsElement) return;
    optionsElement.innerHTML = "";

    const isEn = isEnglish();
    const opts = (isEn && question.options_en) ? question.options_en : question.options;

    opts.forEach((optionText, index) => {
        const button = document.createElement("button");
        button.className = "option";
        button.innerHTML = `
            <span class="option-number">${index + 1}</span>
            <span>${optionText}</span>
        `;
        button.addEventListener("click", () => selectAnswer(index, button));
        optionsElement.appendChild(button);
    });
}

function selectAnswer(selectedAnswer, selectedButton) {
    clearInterval(timer);
    const currentQuestion = questions[currentQuestionIndex];
    const correctAnswer = currentQuestion.answer;
    const isEn = isEnglish();

    document.querySelectorAll(".option").forEach(button => {
        button.disabled = true;
    });

    if (selectedAnswer === correctAnswer) {
        selectedButton.classList.add("correct");
        score++;
        answerMessage.textContent = isEn ? "🎉 Correct answer! Well done." : "🎉 إجابة صحيحة! أحسنت.";
        answerMessage.classList.add("correct-message");
    } else {
        selectedButton.classList.add("wrong");
        const allOptions = document.querySelectorAll(".option");
        if (allOptions[correctAnswer]) {
            allOptions[correctAnswer].classList.add("correct");
        }
        answerMessage.textContent = isEn ? "❌ Incorrect. The correct answer is highlighted in green." : "❌ إجابة غير صحيحة. الإجابة الصحيحة مميزة باللون الأخضر.";
        answerMessage.classList.add("wrong-message");
    }

    if (nextButton) nextButton.style.display = "inline-flex";
}

function startTimer() {
    clearInterval(timer);
    timeLeft = 15;
    if (timerElement) {
        timerElement.textContent = timeLeft;
        timerElement.parentElement.classList.remove("warning");
        timerElement.parentElement.classList.remove("danger");
    }

    timer = setInterval(() => {
        timeLeft--;
        if (timerElement) timerElement.textContent = timeLeft;
        playTickSound();

        if (timeLeft <= 5 && timeLeft > 0 && timerElement) {
            timerElement.parentElement.classList.add("danger");
            playWarningSound();
        }

        if (timeLeft <= 0) {
            clearInterval(timer);
            timeIsOver();
        }
    }, 1000);
}

function playTickSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = 700;
        gain.gain.setValueAtTime(0.05, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.08);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.08);
    } catch (e) {}
}

function playWarningSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = "square";
        oscillator.frequency.value = 850;
        gain.gain.setValueAtTime(0.08, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.15);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.15);
    } catch (e) {}
}

function timeIsOver() {
    clearInterval(timer);
    const currentQuestion = questions[currentQuestionIndex];
    const correctAnswer = currentQuestion.answer;
    const isEn = isEnglish();

    document.querySelectorAll(".option").forEach(button => {
        button.disabled = true;
    });

    const allOptions = document.querySelectorAll(".option");
    if (allOptions[correctAnswer]) {
        allOptions[correctAnswer].classList.add("correct");
    }

    if (answerMessage) {
        answerMessage.textContent = isEn ? "⏰ Time is up!" : "⏰ انتهى الوقت!";
        answerMessage.classList.add("wrong-message");
    }

    playTimeUpSound();
    if (nextButton) nextButton.style.display = "inline-flex";
}

function playTimeUpSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = "sawtooth";
        oscillator.frequency.value = 300;
        gain.gain.setValueAtTime(0.15, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.5);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {}
}

if (nextButton) {
    nextButton.addEventListener("click", () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    });
}

function updateProgress() {
    if (!progressBar || questions.length === 0) return;
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
}

function showResult() {
    clearInterval(timer);
    if (quizContainer) quizContainer.style.display = "none";
    if (resultContainer) resultContainer.style.display = "block";
    if (scoreElement) scoreElement.textContent = score;

    setResultLevel();
    saveBestScore();
}

function setResultLevel() {
    const percentage = questions.length > 0 ? (score / questions.length) * 100 : 0;
    const isEn = isEnglish();

    if (percentage === 100) {
        if (resultLevelElement) resultLevelElement.textContent = isEn ? "🏆 Cultural Encyclopedia" : "🏆 موسوعة ثقافية";
        if (resultMessageElement) resultMessageElement.textContent = isEn ? "Outstanding! Your cultural knowledge is truly remarkable." : "رائع جدًا! معلوماتك الثقافية مميزة للغاية.";
    } else if (percentage >= 80) {
        if (resultLevelElement) resultLevelElement.textContent = isEn ? "🥇 Distinguished Intellectual" : "🥇 مثقف متميز";
        if (resultMessageElement) resultMessageElement.textContent = isEn ? "Excellent! You possess extensive cultural knowledge." : "ممتاز! لديك معرفة ثقافية واسعة.";
    } else if (percentage >= 60) {
        if (resultLevelElement) resultLevelElement.textContent = isEn ? "🥈 Good Intellectual" : "🥈 مثقف جيد";
        if (resultMessageElement) resultMessageElement.textContent = isEn ? "Well done! You have a solid cultural foundation that you can develop further." : "أحسنت! لديك أساس ثقافي جيد ويمكنك تطويره أكثر.";
    } else if (percentage >= 40) {
        if (resultLevelElement) resultLevelElement.textContent = isEn ? "📚 Promising Intellectual" : "📚 مثقف واعد";
        if (resultMessageElement) resultMessageElement.textContent = isEn ? "Good start! Keep reading and discovering knowledge." : "بداية جيدة! استمر في القراءة واكتشاف المعرفة.";
    } else {
        if (resultLevelElement) resultLevelElement.textContent = isEn ? "🌱 Cultural Beginner" : "🌱 مبتدئ ثقافي";
        if (resultMessageElement) resultMessageElement.textContent = isEn ? "Never mind! Every mistaken answer is a chance to learn something new." : "لا بأس! كل إجابة خاطئة هي فرصة لتتعلم شيئًا جديدًا.";
    }
}

if (restartButton) {
    restartButton.addEventListener("click", () => {
        if (resultContainer) resultContainer.style.display = "none";
        if (categorySection) categorySection.style.display = "block";
        if (quizContainer) quizContainer.style.display = "none";
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

function saveBestScore() {
    if (!selectedCategory) return;
    const storageKey = `bestScore_${selectedCategory}`;
    const oldScore = Number(localStorage.getItem(storageKey)) || 0;
    if (score > oldScore) {
        localStorage.setItem(storageKey, score);
    }
}

window.addEventListener("siteLanguageChanged", function () {
    if (quizContainer && quizContainer.style.display === "block" && questions.length > 0) {
        const currentQuestion = questions[currentQuestionIndex];
        if (currentQuestion) {
            const isEn = isEnglish();
            if (questionElement) questionElement.textContent = isEn ? (currentQuestion.question_en || currentQuestion.question) : currentQuestion.question;
            createOptions(currentQuestion);
        }
    } else if (resultContainer && resultContainer.style.display === "block") {
        setResultLevel();
    }
});