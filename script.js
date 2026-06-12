const questions = [

    {
        question: "What is JVM?",
        answers: [
            "Java Virtual Machine",
            "Java Variable Method",
            "Joint Virtual Machine",
            "Java Verified Machine"
        ],
        correct: "Java Virtual Machine"
    },

    {
        question: "Which keyword is used to create a class in Java?",
        answers: ["class", "Class", "create", "define"],
        correct: "class"
    },

    {
        question: "Which method is the entry point of Java program?",
        answers: ["start()", "run()", "main()", "init()"],
        correct: "main()"
    },

    {
        question: "Which symbol is used to end a statement in Java?",
        answers: [":", ".", ";", ","],
        correct: ";"
    },

    {
        question: "Which data type stores whole numbers?",
        answers: ["float", "double", "int", "char"],
        correct: "int"
    },

    {
        question: "Which keyword is used for inheritance?",
        answers: ["implement", "extends", "inherits", "super"],
        correct: "extends"
    },

    {
        question: "Which loop executes at least once?",
        answers: ["for", "while", "do-while", "foreach"],
        correct: "do-while"
    },

    {
        question: "Which package is automatically imported in Java?",
        answers: ["java.io", "java.util", "java.lang", "java.net"],
        correct: "java.lang"
    },

    {
        question: "Which operator is used for comparison?",
        answers: ["=", "==", "+", "%"],
        correct: "=="
    },

    {
        question: "Which keyword is used to create an object?",
        answers: ["create", "new", "object", "make"],
        correct: "new"
    },

    {
        question: "Which keyword stops a loop?",
        answers: ["continue", "stop", "break", "return"],
        correct: "break"
    },

    {
        question: "Which keyword skips an iteration?",
        answers: ["break", "continue", "skip", "pass"],
        correct: "continue"
    },

    {
        question: "Which data type stores decimal values?",
        answers: ["int", "boolean", "float", "char"],
        correct: "float"
    },

    {
        question: "Which keyword is used for constants?",
        answers: ["fixed", "const", "final", "static"],
        correct: "final"
    },

    {
        question: "Which concept allows many forms?",
        answers: [
            "Encapsulation",
            "Inheritance",
            "Polymorphism",
            "Abstraction"
        ],
        correct: "Polymorphism"
    },

    {
        question: "Which keyword refers to current object?",
        answers: ["super", "self", "this", "current"],
        correct: "this"
    },

    {
        question: "Which keyword accesses parent constructor?",
        answers: ["parent", "base", "super", "this"],
        correct: "super"
    },

    {
        question: "Which exception occurs when dividing by zero?",
        answers: [
            "IOException",
            "ArithmeticException",
            "NullPointerException",
            "ArrayException"
        ],
        correct: "ArithmeticException"
    },

    {
        question: "Which collection stores unique values?",
        answers: ["List", "Set", "Map", "Queue"],
        correct: "Set"
    },

    {
        question: "Which collection stores key-value pairs?",
        answers: ["List", "Queue", "Map", "Set"],
        correct: "Map"
    },

    {
        question: "Which keyword creates a package?",
        answers: ["import", "package", "library", "include"],
        correct: "package"
    },

    {
        question: "Which access modifier is accessible everywhere?",
        answers: ["private", "protected", "default", "public"],
        correct: "public"
    },

    {
        question: "Which access modifier is class-only?",
        answers: ["private", "protected", "public", "default"],
        correct: "private"
    },

    {
        question: "Which keyword handles exceptions?",
        answers: ["throw", "error", "try", "catch"],
        correct: "try"
    },

    {
        question: "Which keyword throws exception manually?",
        answers: ["throws", "throw", "try", "error"],
        correct: "throw"
    },

    {
        question: "Which keyword declares exception in method?",
        answers: ["throw", "throws", "finally", "catch"],
        correct: "throws"
    },

    {
        question: "Which keyword implements interface?",
        answers: ["extends", "inherits", "implements", "interface"],
        correct: "implements"
    },

    {
        question: "Which keyword creates interface?",
        answers: ["Interface", "interface", "abstract", "implements"],
        correct: "interface"
    },

    {
        question: "Which class is parent of all Java classes?",
        answers: ["Main", "Parent", "Class", "Object"],
        correct: "Object"
    },

    {
        question: "Which method converts string to integer?",
        answers: [
            "String.toInt()",
            "Integer.parseInt()",
            "toInteger()",
            "parseInt()"
        ],
        correct: "Integer.parseInt()"
    },

    {
        question: "Which keyword is used for abstraction?",
        answers: ["abstract", "extends", "implements", "inherit"],
        correct: "abstract"
    },

    {
        question: "Which loop is best when iterations are known?",
        answers: ["while", "do-while", "for", "switch"],
        correct: "for"
    },

    {
        question: "Which statement handles multiple conditions?",
        answers: ["if", "switch", "loop", "break"],
        correct: "switch"
    },

    {
        question: "Which method prints with newline?",
        answers: [
            "System.out.print()",
            "System.out.println()",
            "printline()",
            "echo()"
        ],
        correct: "System.out.println()"
    },

    {
        question: "Which keyword is used for decision making?",
        answers: ["if", "for", "break", "while"],
        correct: "if"
    },

    {
        question: "Which operator gives remainder?",
        answers: ["+", "/", "%", "*"],
        correct: "%"
    },

    {
        question: "Which data type stores true/false?",
        answers: ["String", "boolean", "char", "int"],
        correct: "boolean"
    },

    {
        question: "Which class takes user input?",
        answers: ["Scanner", "Reader", "Console", "Input"],
        correct: "Scanner"
    },

    {
        question: "Which package contains Scanner class?",
        answers: ["java.lang", "java.io", "java.util", "java.net"],
        correct: "java.util"
    },

    {
        question: "Which keyword creates static members?",
        answers: ["fixed", "static", "constant", "global"],
        correct: "static"
    },

    {
        question: "Which method compares strings?",
        answers: ["==", "compare()", "equals()", "="],
        correct: "equals()"
    },

    {
        question: "What is first index of array?",
        answers: ["1", "-1", "0", "2"],
        correct: "0"
    },

    {
        question: "Which keyword exits method?",
        answers: ["continue", "break", "return", "stop"],
        correct: "return"
    },

    {
        question: "Java is which type language?",
        answers: [
            "Machine",
            "Procedural",
            "Object-Oriented",
            "Assembly"
        ],
        correct: "Object-Oriented"
    },

    {
        question: "Which company developed Java?",
        answers: [
            "Google",
            "Microsoft",
            "Sun Microsystems",
            "IBM"
        ],
        correct: "Sun Microsystems"
    },

    {
        question: "Which method gives string length?",
        answers: ["size()", "count()", "len()", "length()"],
        correct: "length()"
    },

    {
        question: "Which exception occurs for null object?",
        answers: [
            "IOException",
            "ArithmeticException",
            "NullPointerException",
            "ArrayException"
        ],
        correct: "NullPointerException"
    },

    {
        question: "Java is platform _____ language.",
        answers: [
            "specific",
            "dependent",
            "independent",
            "machine"
        ],
        correct: "independent"
    },

    {
        question: "Which keyword is used for thread creation?",
        answers: ["Runnable", "thread", "run", "process"],
        correct: "Runnable"
    },

    {
        question: "Which keyword is used for inheritance of class?",
        answers: ["extends", "implements", "inherit", "super"],
        correct: "extends"
    },

    {
        question: "Which method starts a thread?",
        answers: ["run()", "main()", "start()", "init()"],
        correct: "start()"
    }

];

/* Variables */

let currentQuestion = 0;

let score = 0;

let username = "";

/* Local Storage */

let allScores =
JSON.parse(localStorage.getItem("allScores"))
|| [];

/* HTML Elements */

const questionElement =
document.getElementById("question");

const answerButtons =
document.getElementById("answer-buttons");

const nextButton =
document.getElementById("next-btn");

const startBtn =
document.getElementById("start-btn");

const usernameInput =
document.getElementById("username");

const quizBox =
document.querySelector(".quiz-box");

const nameBox =
document.querySelector(".name-box");

/* Start Quiz */

startBtn.addEventListener("click", () => {

    username = usernameInput.value.trim();

    if(username === ""){

        alert("Please enter your name");

        return;
    }

    nameBox.style.display = "none";

    quizBox.style.display = "block";

    showQuestion();
});

/* Show Question */

function showQuestion(){

    resetState();

    let currentQ = questions[currentQuestion];

    questionElement.innerHTML =
    `${currentQuestion + 1}. ${currentQ.question}`;

    currentQ.answers.forEach(answer => {

        const button =
        document.createElement("button");

        button.innerText = answer;

        button.classList.add("btn");

        answerButtons.appendChild(button);

        button.addEventListener("click", () => {

            checkAnswer(
                answer,
                currentQ.correct,
                button
            );
        });

    });

}

/* Check Answer */

function checkAnswer(
    selectedAnswer,
    correctAnswer,
    button
){

    if(selectedAnswer === correctAnswer){

        button.style.backgroundColor = "green";

        score++;

    } else {

        button.style.backgroundColor = "red";
    }

    Array.from(answerButtons.children)
    .forEach(btn => {

        if(btn.innerText === correctAnswer){

            btn.style.backgroundColor = "green";
        }

        btn.disabled = true;
    });

    nextButton.style.display = "block";
}

/* Reset State */

function resetState(){

    nextButton.style.display = "none";

    answerButtons.innerHTML = "";
}

/* Next Button */

nextButton.addEventListener("click", () => {

    currentQuestion++;

    if(currentQuestion < questions.length){

        showQuestion();

    } else {

        showScore();
    }

});

/* Show Final Score */

function showScore(){

    resetState();

    questionElement.innerHTML = `
        Quiz Finished 🎉 <br><br>
        ${username}, Your Score:
        ${score}/${questions.length}
    `;

    /* Save Result */

    const finalResult = {

        username: username,

        score: score,

        totalQuestions: questions.length
    };

    allScores.push(finalResult);

    localStorage.setItem(
        "allScores",
        JSON.stringify(allScores)
    );

    /* Console */

    console.log("CURRENT USER RESULT");

    console.log(finalResult);

    console.log("ALL USER SCORES");

    console.log(
        JSON.parse(
            localStorage.getItem("allScores")
        )
    );

    /* Performance Message */

    if(score >= 40){

        questionElement.innerHTML +=
        "<br><br>Excellent Work 🔥";

    } else if(score >= 25){

        questionElement.innerHTML +=
        "<br><br>Good Job 👍";

    } else {

        questionElement.innerHTML +=
        "<br><br>Keep Practicing 📚";
    }

    nextButton.innerText = "Play Again";

    nextButton.style.display = "block";

    nextButton.onclick = () => {

        currentQuestion = 0;

        score = 0;

        nextButton.innerText = "Next";

        showQuestion();
    };
}