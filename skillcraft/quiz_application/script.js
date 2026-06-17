// Questions Array

const questions = [

{
    question: "What does HTML stand for?",

    options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Home Tool Markup Language",
        "Hyperlinks Text Mark Language"
    ],

    answer: "Hyper Text Markup Language"
},

{
    question: "Which planet is called the Red Planet?",

    options: [
        "Earth",
        "Mars",
        "Venus",
        "Jupiter"
    ],

    answer: "Mars"
},

{
    question: "Who invented Java?",

    options: [
        "James Gosling",
        "Dennis Ritchie",
        "Guido van Rossum",
        "Bjarne Stroustrup"
    ],

    answer: "James Gosling"
},

{
    question: "Which planet is known as the Blue Planet?",

    options: [
        "Mars",
        "Earth",
        "Jupiter",
        "Venus"
    ],

    answer: "Earth"
},

{
    question: "Who is known as the Father of Computers?",

    options: [
        "Charles Babbage",
        "Alan Turing",
        "James Gosling",
        "Bill Gates"
    ],

    answer: "Charles Babbage"
},

{
    question: "Which language is mainly used for web page styling?",

    options: [
        "HTML",
        "Java",
        "CSS",
        "Python"
    ],

    answer: "CSS"
},

{
    question: "What is the capital of India?",

    options: [
        "Mumbai",
        "Hyderabad",
        "New Delhi",
        "Chennai"
    ],

    answer: "New Delhi"
},

{
    question: "Which company developed Java?",

    options: [
        "Microsoft",
        "Sun Microsystems",
        "Google",
        "Apple"
    ],

    answer: "Sun Microsystems"
},

{
    question: "What does CPU stand for?",

    options: [
        "Central Process Unit",
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Processor Utility"
    ],

    answer: "Central Processing Unit"
},

{
    question: "Which tag is used to create a hyperlink in HTML?",

    options: [
        "<p>",
        "<h1>",
        "<a>",
        "<img>"
    ],

    answer: "<a>"
}
];


let currentQuestion = 0;

let score = 0;

let timer;

let timeLeft = 15;


function startQuiz()
{
    let name = document.getElementById("username").value;

    if(name === "")
    {
        alert("Please enter your name");
    }

    else
    {
        document.getElementById("start-screen").style.display = "none";

        document.getElementById("quiz-screen").style.display = "block";

        document.getElementById("welcome").innerText =
        "Welcome " + name;

        showQuestion();

        startTimer();
    }
}


function showQuestion()
{
    document.getElementById("question").innerText =
    questions[currentQuestion].question;

    document.getElementById("option1").innerText =
    questions[currentQuestion].options[0];

    document.getElementById("option2").innerText =
    questions[currentQuestion].options[1];

    document.getElementById("option3").innerText =
    questions[currentQuestion].options[2];

    document.getElementById("option4").innerText =
    questions[currentQuestion].options[3];


    document.getElementById("option1").onclick =
    function()
    {
        checkAnswer(this.innerText);
    };

    document.getElementById("option2").onclick =
    function()
    {
        checkAnswer(this.innerText);
    };

    document.getElementById("option3").onclick =
    function()
    {
        checkAnswer(this.innerText);
    };

    document.getElementById("option4").onclick =
    function()
    {
        checkAnswer(this.innerText);
    };
}


function checkAnswer(selectedOption)
{
    if(selectedOption === questions[currentQuestion].answer)
    {
        score++;
    }

    clearInterval(timer);

    nextQuestion();
}


function nextQuestion()
{
    currentQuestion++;

    if(currentQuestion < questions.length)
    {
        showQuestion();

        startTimer();
    }

    else
    {
        endQuiz();
    }
}


function startTimer()
{
    timeLeft = 15;

    document.getElementById("timer").innerText = timeLeft;

    timer = setInterval(function()
    {
        timeLeft--;

        document.getElementById("timer").innerText = timeLeft;

        if(timeLeft <= 0)
        {
            clearInterval(timer);

            nextQuestion();
        }

    },1000);
}

function endQuiz()
{
    let totalQuestions = questions.length;

    let correctAnswers = score;

    let wrongAnswers = totalQuestions - correctAnswers;

    let percentage =
    (correctAnswers / totalQuestions) * 100;

    let result;

    if(percentage >= 50)
    {
        result = "PASS";
    }

    else
    {
        result = "FAIL";
    }

    document.getElementById("quiz-screen").innerHTML =

    "<h1>Quiz Finished</h1>" +

    "<h2>Total Questions: " +
    totalQuestions +
    "</h2>" +

    "<h2>Correct Answers: " +
    correctAnswers +
    "</h2>" +

    "<h2>Wrong Answers: " +
    wrongAnswers +
    "</h2>" +

    "<h2>Percentage: " +
    percentage.toFixed(2) +
    "%</h2>" +

    "<h2>Result: " +
    result +
    "</h2>";
}