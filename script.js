
const quiz = [
    {
        question: "Who is the most annoying sibling? 😂",
        options: [
            "Didi 😌",
            "Bhai 😎",
            "Both of us 😂"
        ],
        answer: 2,
        message: "Correct! We are the perfect annoying duo! 💗"
    },
    {
        question: "Who loves Didi the most? 🥹",
        options: [
            "Your Bhai ❤️",
            "Your Bhai 💗",
            "Your Bhai 🦋"
        ],
        answer: 0,
        message: "Every option is correct! Infinite Bhai love! ♾️"
    },
    {
        question: "What happens after our fights? 🌷",
        options: [
            "We stay angry forever",
            "We make up and tease again 😂",
            "We stop talking forever"
        ],
        answer: 1,
        message: "Exactly! Fighting is temporary, sibling love is forever! 💕"
    },
    {
        question: "Who is your forever little Bhai? 🦋",
        options: [
            "Your Bhai",
            "Your annoying Bhai",
            "Your favourite Bhai"
        ],
        answer: 2,
        message: "That's me! Your little Bhai forever! ❤️"
    },
    {
        question: "How special are you to your Bhai? 💖",
        options: [
            "A little special",
            "Very special",
            "More special than words can say 🥹"
        ],
        answer: 2,
        message: "You will always be irreplaceable, Didi! 💗"
    }
];

let currentQuestion = 0;

function startQuiz() {
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");

    createHearts();
    showQuestion();
}

function showQuestion() {
    const q = quiz[currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of ${quiz.length}`;

    document.getElementById("question").textContent = q.question;

    document.getElementById("progress-bar").style.width =
        (currentQuestion / quiz.length * 100) + "%";

    document.getElementById("feedback").textContent = "";

    const options = document.getElementById("options");
    options.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;

        button.onclick = () => checkAnswer(index);

        options.appendChild(button);
    });
}

function checkAnswer(index) {
    const q = quiz[currentQuestion];

    document.getElementById("feedback").textContent =
        q.message;

    document.querySelectorAll("#options button").forEach(button => {
        button.disabled = true;
    });

    setTimeout(() => {
        currentQuestion++;

        if (currentQuestion < quiz.length) {
            showQuestion();
        } else {
            finishQuiz();
        }
    }, 1600);
}

function finishQuiz() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("final-screen").classList.remove("hidden");

    document.getElementById("progress-bar").style.width = "100%";

    createHearts();
}

function createHearts() {
    const emojis = ["❤️", "💗", "💕", "🌸", "🦋", "💖"];

    for (let i = 0; i < 15; i++) {
        const heart = document.createElement("div");

        heart.className = "heart";
        heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (3 + Math.random() * 5) + "s";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 8000);
    }
}

function showHearts() {
    createHearts();

    document.getElementById("extra-love").innerHTML =
        "💗 I LOVE YOU DIDI! 💗<br>" +
        "You are my forever favourite sister! 🥹🦋";
}
