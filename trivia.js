import { libLoadStatus } from "./lib_trivia.js";

function getElement(selector) {
    return document.querySelector(selector);
}

function getElements(selector) {
    return document.querySelectorAll(selector);
}

const populateQuestion = (currentQuestion, progressLable, questionCounter) => {
    const answers = getElement("#answers").children
    const questionText = getElement("#question-text")
    questionText.textContent = currentQuestion.question
    console.log(currentQuestion);
    for (let j = 0; j < currentQuestion.answers.length; j++){
        answers[j].textContent = currentQuestion.answers[j]
        answers[j].value = j
    }
    progressLable.textContent = `${questionNumber + 1} / ${pool.length}`
    questionCounter.textContent = `Question ${questionNumber + 1} of ${pool.length}`
    updateAnswerListeners(questionNumber)
}

const checkGuess = (element, questionNumber) => {
    if (element.value == pool[questionNumber].correct){
        element.classList.add('is-correct')
        correctGuesses += 1
    } else {
        element.classList.add('is-wrong')
    } 
}

const updateAnswerListeners = () => {
    console.log(`Question Number: ${questionNumber}`);
    console.log(`Correct answer: ${pool[questionNumber].correct}`);
    
    
    const answerBtns = getElements(".answer-btn")
    answerBtns.forEach(element => {
        // element.removeEventListener("click", checkGuess(element, questionNumber))
        element.addEventListener("click", checkGuess(element, questionNumber))
    });
}

const beginTrivia = (startBtn, progressLable, questionCounter) => {
    populateQuestion(pool[questionNumber], progressLable, questionCounter)
    startBtn.disabled = true
    startBtn.classList.remove('hover:bg-[#ffd35e]')
    startBtn.classList.remove('hover:-translate-y-0.5')
    getElements(".answer-btn").forEach(element => {
        element.disabled = false
    });

    // Prior approach
    // const answerBtns = getElements(".answer-btn")
    // answerBtns.forEach(element => {
    //     element.disabled = false
    //     element.addEventListener("click", () => {
    //       console.log(element.textContent);
    //     })
    // });
}


const loadQuestions = () =>{
    const storedQuestions = localStorage.getItem("newQuestionSet");
    if (storedQuestions){
        const newStoredQuestions = JSON.parse(storedQuestions);
        if (newStoredQuestions.constructor === Array){
            newStoredQuestions.forEach(element => {
            newQuestionSet.push(element);
            });
        }
        else{
            newQuestionSet.push(newStoredQuestions);
        }
        newQuestionSet.forEach(element => {
            pool.push(element);
        });
    }
    else { 
        console.log("No new question")
    }
    questions.forEach(element => {
        pool.push(element);
    });
    pool = pool.sort(() => Math.random()-0.5);
    
}

document.addEventListener("DOMContentLoaded", () => {
    // console.log(libLoadStatus());
    const startBtn = getElement("#start-btn")
    const nextBtn = getElement("#next-btn")
    const progressLable = getElement("#progress-label")
    const questionCounter = getElement("#question-counter")
    const answers = getElement("#answers")
    const answerBtns = getElements(".answer-btn")
    const playAgain = getElement("#play-again-btn");
    const saveQuestion = getElement('button[type="submit"]');
    const form = getElement("#add-question-form")
    form.preventDefault = true;
    loadQuestions();

            beginTrivia(startBtn, progressLable, questionCounter)
            nextBtn.disabled = false;

    startBtn.addEventListener("click", () => {
        beginTrivia(startBtn, progressLable, questionCounter)
        nextBtn.disabled = false;
    })

    nextBtn.addEventListener("click", () => {
        answerBtns.forEach(element => { element.classList.remove('is-correct', 'is-wrong') })
        questionNumber = parseInt(getElement("#progress-label").textContent[0])
        populateQuestion(pool[questionNumber], progressLable)
    })

    playAgain.addEventListener("click", () =>{
        progressLable.textContent = `0 / ${pool.length}`
    })

    saveQuestion.addEventListener("click", () => {
        const userSubmittedQuestion =   {
            "question": getElement("#q-text").value,
            "answers": [
                getElement("#q-a").value,
                getElement("#q-b").value,
                getElement("#q-c").value,
                getElement("#q-d").value  
            ],
            "correct": getElement('input[type="radio"]:checked').value
        }

        newQuestionSet.push(userSubmittedQuestion);
        console.log(pool);
        localStorage.setItem("newQuestionSet", JSON.stringify(newQuestionSet));

    })
});

let questionNumber = 0
let correctGuesses = 0;
const newQuestionSet = [];
let pool = [];
const questions = [
  {
    "question":"Sample Question?",
    "answers": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correct": 2
  },
  {
    "question":"Sample Question?",
    "answers": [
      "E", 
      "F", 
      "G", 
      "H"
    ],
    "correct": 0
  }
];

