import { libLoadStatus } from "./lib_trivia.js";

function getElement(selector) {
    return document.querySelector(selector);
}

function getElements(selector) {
    return document.querySelectorAll(selector);
}

const populateQuestion = (currentQuestion, progressLable) => {
    const answers = getElement("#answers").children
    const questionText = getElement("#question-text")
    questionText.textContent = currentQuestion.question
    console.log(currentQuestion);
    for (let j = 0; j < currentQuestion.answers.length; j++){
        answers[j].textContent = currentQuestion.answers[j]
    }
    progressLable.textContent = `${parseInt(questionNumber) + 1} / ${pool.length}`
}

const beginTrivia = (startBtn, progressLable) => {
    populateQuestion(pool[questionNumber], progressLable)
    startBtn.disabled = true
    startBtn.classList.remove('hover:bg-[#ffd35e]')
    startBtn.classList.remove('hover:-translate-y-0.5')
    const answerBtns = getElements(".answer-btn")
    answerBtns.forEach(element => {
        element.disabled = false
        element.addEventListener("click", () => {
          console.log(element.textContent);
        })
    });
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
    console.log("Pool:");
    console.log(pool)
}

document.addEventListener("DOMContentLoaded", () => {
    // console.log(libLoadStatus());
    const startBtn = getElement("#start-btn")
    const nextBtn = getElement("#next-btn")
    const progressLable = getElement("#progress-label")
    const answers = getElement("#answers")
    const playAgain = getElement("#play-again-btn");
    const saveQuestion = getElement('button[type="submit"]');
    const form = getElement("#add-question-form")
    form.preventDefault = true;
    loadQuestions();

            questionNumber = getElement("#progress-label").textContent[0]
            beginTrivia(startBtn, progressLable)
            nextBtn.disabled = false;

    startBtn.addEventListener("click", () => {
        questionNumber = getElement("#progress-label").textContent[0]
        beginTrivia(startBtn, progressLable)
        nextBtn.disabled = false;
    })

    nextBtn.addEventListener("click", () => {
        questionNumber = getElement("#progress-label").textContent[0]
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
const newQuestionSet = [];
const pool = [];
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

