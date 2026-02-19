// Question Bank
const questionBank = [
    // General Knowledge - Easy
    { category: "General Knowledge", difficulty: "Easy", question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], answer: "Paris" },
    { category: "General Knowledge", difficulty: "Easy", question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: "Mars" },
    { category: "General Knowledge", difficulty: "Easy", question: "How many continents are there?", options: ["5", "6", "7", "8"], answer: "7" },
    { category: "General Knowledge", difficulty: "Easy", question: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: "Pacific" },
    
    // General Knowledge - Medium
    { category: "General Knowledge", difficulty: "Medium", question: "Who painted the Mona Lisa?", options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"], answer: "Leonardo da Vinci" },
    { category: "General Knowledge", difficulty: "Medium", question: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], answer: "Vatican City" },
    { category: "General Knowledge", difficulty: "Medium", question: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], answer: "1945" },
    
    // General Knowledge - Hard
    { category: "General Knowledge", difficulty: "Hard", question: "What is the chemical symbol for Gold?", options: ["Go", "Gd", "Au", "Ag"], answer: "Au" },
    { category: "General Knowledge", difficulty: "Hard", question: "Who wrote 'One Hundred Years of Solitude'?", options: ["Gabriel García Márquez", "Pablo Neruda", "Jorge Luis Borges", "Octavio Paz"], answer: "Gabriel García Márquez" },
    { category: "General Knowledge", difficulty: "Hard", question: "What is the speed of light in vacuum?", options: ["299,792 km/s", "300,000 km/s", "299,000 km/s", "298,792 km/s"], answer: "299,792 km/s" },
    
    // Programming - Easy
    { category: "Programming", difficulty: "Easy", question: "What does CPU stand for?", options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Central Processor Unit"], answer: "Central Processing Unit" },
    { category: "Programming", difficulty: "Easy", question: "Which language is known as the mother of all languages?", options: ["C", "Assembly", "FORTRAN", "COBOL"], answer: "C" },
    { category: "Programming", difficulty: "Easy", question: "What does RAM stand for?", options: ["Random Access Memory", "Read Access Memory", "Run Access Memory", "Rapid Access Memory"], answer: "Random Access Memory" },
    { category: "Programming", difficulty: "Easy", question: "Which symbol is used for single-line comments in Python?", options: ["//", "#", "/*", "--"], answer: "#" },
    
    // Programming - Medium
    { category: "Programming", difficulty: "Medium", question: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], answer: "O(log n)" },
    { category: "Programming", difficulty: "Medium", question: "Which data structure uses LIFO?", options: ["Queue", "Stack", "Array", "Tree"], answer: "Stack" },
    { category: "Programming", difficulty: "Medium", question: "What does OOP stand for?", options: ["Object Oriented Programming", "Object Oriented Process", "Order Of Operations", "Objective Oriented Programming"], answer: "Object Oriented Programming" },
    
    // Programming - Hard
    { category: "Programming", difficulty: "Hard", question: "What is a deadlock in operating systems?", options: ["A process waiting indefinitely", "A circular wait condition", "Both processes waiting for each other", "All of the above"], answer: "All of the above" },
    { category: "Programming", difficulty: "Hard", question: "Which sorting algorithm has best average case complexity?", options: ["Bubble Sort", "Quick Sort", "Selection Sort", "Insertion Sort"], answer: "Quick Sort" },
    { category: "Programming", difficulty: "Hard", question: "What is the purpose of a virtual function in C++?", options: ["Memory allocation", "Runtime polymorphism", "Compile-time polymorphism", "Data hiding"], answer: "Runtime polymorphism" },
    
    // HTML - Easy
    { category: "HTML", difficulty: "Easy", question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyper Tabular Markup Language", "None of these"], answer: "Hyper Text Markup Language" },
    { category: "HTML", difficulty: "Easy", question: "Which tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<hyperlink>"], answer: "<a>" },
    { category: "HTML", difficulty: "Easy", question: "Which tag is used for the largest heading?", options: ["<h6>", "<h1>", "<heading>", "<head>"], answer: "<h1>" },
    { category: "HTML", difficulty: "Easy", question: "Which attribute specifies an alternate text for an image?", options: ["title", "alt", "src", "text"], answer: "alt" },
    
    // HTML - Medium
    { category: "HTML", difficulty: "Medium", question: "Which HTML element defines the title of a document?", options: ["<meta>", "<title>", "<head>", "<header>"], answer: "<title>" },
    { category: "HTML", difficulty: "Medium", question: "What is the correct HTML for creating a checkbox?", options: ["<input type='check'>", "<input type='checkbox'>", "<checkbox>", "<check>"], answer: "<input type='checkbox'>" },
    { category: "HTML", difficulty: "Medium", question: "Which HTML attribute is used to define inline styles?", options: ["class", "style", "styles", "font"], answer: "style" },
    
    // HTML - Hard
    { category: "HTML", difficulty: "Hard", question: "What is the purpose of the <canvas> element?", options: ["To draw graphics", "To play videos", "To create forms", "To embed audio"], answer: "To draw graphics" },
    { category: "HTML", difficulty: "Hard", question: "Which HTML5 element is used for semantic navigation?", options: ["<navigation>", "<nav>", "<navigate>", "<menu>"], answer: "<nav>" },
    { category: "HTML", difficulty: "Hard", question: "What does the 'defer' attribute do in a script tag?", options: ["Delays execution", "Executes after page load", "Executes before parsing", "Prevents execution"], answer: "Executes after page load" },
    
    // CSS - Easy
    { category: "CSS", difficulty: "Easy", question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Creative Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], answer: "Cascading Style Sheets" },
    { category: "CSS", difficulty: "Easy", question: "Which property is used to change the background color?", options: ["color", "bgcolor", "background-color", "bg-color"], answer: "background-color" },
    { category: "CSS", difficulty: "Easy", question: "How do you select an element with id 'header'?", options: [".header", "#header", "*header", "header"], answer: "#header" },
    { category: "CSS", difficulty: "Easy", question: "Which property is used to change text color?", options: ["text-color", "font-color", "color", "text-style"], answer: "color" },
    
    // CSS - Medium
    { category: "CSS", difficulty: "Medium", question: "What is the default value of the position property?", options: ["relative", "fixed", "absolute", "static"], answer: "static" },
    { category: "CSS", difficulty: "Medium", question: "Which property is used to create space between elements?", options: ["padding", "margin", "spacing", "border"], answer: "margin" },
    { category: "CSS", difficulty: "Medium", question: "What does 'display: flex' do?", options: ["Creates a flexible layout", "Hides element", "Makes element inline", "Creates grid"], answer: "Creates a flexible layout" },
    
    // CSS - Hard
    { category: "CSS", difficulty: "Hard", question: "What is the specificity value of an ID selector?", options: ["1", "10", "100", "1000"], answer: "100" },
    { category: "CSS", difficulty: "Hard", question: "Which CSS property controls the stacking order?", options: ["z-index", "stack-order", "layer", "position"], answer: "z-index" },
    { category: "CSS", difficulty: "Hard", question: "What does 'box-sizing: border-box' do?", options: ["Includes padding in width", "Excludes border", "Adds margin", "Removes padding"], answer: "Includes padding in width" },
    
    // JavaScript - Easy
    { category: "JavaScript", difficulty: "Easy", question: "Which keyword is used to declare a variable in ES6?", options: ["var", "let", "const", "Both let and const"], answer: "Both let and const" },
    { category: "JavaScript", difficulty: "Easy", question: "What is the correct way to write a JavaScript array?", options: ["var colors = 'red', 'green'", "var colors = (1:'red', 2:'green')", "var colors = ['red', 'green']", "var colors = 1 = 'red', 2 = 'green'"], answer: "var colors = ['red', 'green']" },
    { category: "JavaScript", difficulty: "Easy", question: "How do you write 'Hello World' in an alert box?", options: ["msg('Hello World')", "alert('Hello World')", "msgBox('Hello World')", "alertBox('Hello World')"], answer: "alert('Hello World')" },
    { category: "JavaScript", difficulty: "Easy", question: "Which operator is used to assign a value to a variable?", options: ["*", "=", "-", "x"], answer: "=" },
    
    // JavaScript - Medium
    { category: "JavaScript", difficulty: "Medium", question: "What is the difference between '==' and '==='?", options: ["No difference", "=== checks type", "== checks type", "=== is faster"], answer: "=== checks type" },
    { category: "JavaScript", difficulty: "Medium", question: "What does 'this' keyword refer to?", options: ["Current function", "Current object", "Global object", "Parent object"], answer: "Current object" },
    { category: "JavaScript", difficulty: "Medium", question: "Which method is used to add elements to an array?", options: ["push()", "add()", "append()", "insert()"], answer: "push()" },
    
    // JavaScript - Hard
    { category: "JavaScript", difficulty: "Hard", question: "What is a closure in JavaScript?", options: ["A function with access to parent scope", "A closed function", "A private function", "An anonymous function"], answer: "A function with access to parent scope" },
    { category: "JavaScript", difficulty: "Hard", question: "What is event bubbling?", options: ["Event propagation upward", "Event propagation downward", "Event cancellation", "Event creation"], answer: "Event propagation upward" },
    { category: "JavaScript", difficulty: "Hard", question: "What does 'use strict' do?", options: ["Enables strict mode", "Disables errors", "Speeds up code", "Compresses code"], answer: "Enables strict mode" }
];

// State Management
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let selectedAnswer = null;

// Sound Effects
const sounds = {
    correct: () => playTone(800, 0.1, 'sine'),
    wrong: () => playTone(200, 0.2, 'sawtooth'),
    click: () => playTone(600, 0.05, 'sine'),
    tick: () => playTone(400, 0.03, 'square'),
    complete: () => {
        playTone(523, 0.1, 'sine');
        setTimeout(() => playTone(659, 0.1, 'sine'), 100);
        setTimeout(() => playTone(784, 0.2, 'sine'), 200);
    }
};

function playTone(frequency, duration, type = 'sine') {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

// DOM Elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');
const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const categorySelect = document.getElementById('category');
const difficultySelect = document.getElementById('difficulty');
const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('optionsContainer');
const currentScoreElement = document.getElementById('currentScore');
const timerElement = document.getElementById('timer');
const progressBar = document.getElementById('progressBar');
const questionNumber = document.getElementById('questionNumber');
const highScoreDisplay = document.getElementById('highScoreDisplay');
const finalScore = document.getElementById('finalScore');
const percentage = document.getElementById('percentage');
const performanceMessage = document.getElementById('performanceMessage');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    displayHighScore();
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', restartQuiz);
});

// Display High Score
function displayHighScore() {
    const highScore = localStorage.getItem('quizHighScore') || 0;
    highScoreDisplay.textContent = `🏆 High Score: ${highScore}`;
}

// Start Quiz
function startQuiz() {
    sounds.click();
    const category = categorySelect.value;
    const difficulty = difficultySelect.value;
    
    // Filter questions based on category and difficulty
    currentQuestions = questionBank.filter(q => 
        q.category === category && q.difficulty === difficulty
    );
    
    // Shuffle questions
    currentQuestions = shuffleArray(currentQuestions).slice(0, 10);
    
    // Reset state
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    
    // Update UI
    currentScoreElement.textContent = score;
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    
    loadQuestion();
}

// Shuffle Array
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Load Question
function loadQuestion() {
    if (currentQuestionIndex >= currentQuestions.length) {
        showResults();
        return;
    }
    
    const question = currentQuestions[currentQuestionIndex];
    selectedAnswer = null;
    nextBtn.disabled = true;
    
    // Update question info
    questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
    questionElement.textContent = question.question;
    
    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
    
    // Shuffle and display options
    const shuffledOptions = shuffleArray(question.options);
    optionsContainer.innerHTML = '';
    
    shuffledOptions.forEach(option => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => selectAnswer(option, question.answer));
        optionsContainer.appendChild(optionElement);
    });
    
    // Start timer
    startTimer();
}

// Start Timer
function startTimer() {
    timeLeft = 15;
    timerElement.textContent = timeLeft;
    timerElement.classList.remove('timer-warning');
    
    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;
        
        if (timeLeft <= 5) {
            timerElement.classList.add('timer-warning');
            sounds.tick();
        }
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeout();
        }
    }, 1000);
}

// Handle Timeout
function handleTimeout() {
    const question = currentQuestions[currentQuestionIndex];
    const options = optionsContainer.querySelectorAll('.option');
    
    options.forEach(option => {
        option.classList.add('disabled');
        if (option.textContent === question.answer) {
            option.classList.add('correct');
        }
    });
    
    nextBtn.disabled = false;
}

// Select Answer
function selectAnswer(selected, correct) {
    if (selectedAnswer !== null) return; // Prevent multiple selections
    
    selectedAnswer = selected;
    clearInterval(timer);
    
    const options = optionsContainer.querySelectorAll('.option');
    
    options.forEach(option => {
        option.classList.add('disabled');
        
        if (option.textContent === correct) {
            option.classList.add('correct');
        }
        
        if (option.textContent === selected && selected !== correct) {
            option.classList.add('wrong');
        }
        
        if (option.textContent === selected) {
            option.classList.add('selected');
        }
    });
    
    // Update score
    if (selected === correct) {
        score++;
        currentScoreElement.textContent = score;
        sounds.correct();
    } else {
        sounds.wrong();
    }
    
    nextBtn.disabled = false;
}

// Next Question
function nextQuestion() {
    sounds.click();
    currentQuestionIndex++;
    loadQuestion();
}

// Show Results
function showResults() {
    clearInterval(timer);
    sounds.complete();
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    
    const totalQuestions = currentQuestions.length;
    const percentageScore = Math.round((score / totalQuestions) * 100);
    
    finalScore.textContent = `${score}/${totalQuestions}`;
    percentage.textContent = `${percentageScore}%`;
    
    // Performance message
    let message = '';
    if (percentageScore >= 90) {
        message = '🎉 Excellent! Outstanding performance!';
    } else if (percentageScore >= 60) {
        message = '👍 Good Job! Well done!';
    } else {
        message = '📚 Keep Practicing! You can do better!';
    }
    performanceMessage.textContent = message;
    
    // Update high score
    const highScore = localStorage.getItem('quizHighScore') || 0;
    if (score > highScore) {
        localStorage.setItem('quizHighScore', score);
    }
}

// Restart Quiz
function restartQuiz() {
    sounds.click();
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
    displayHighScore();
}
