import { libLoadStatus } from "./lib_trivia.js";

function getElement(selector) {
    return document.querySelector(selector);
}

function getElements(selector) {
    return document.querySelectorAll(selector);
}

const populateQuestion = (currentQuestion, questionNumber, progressLable) => {
    const answers = getElement("#answers").children
    const questionText = getElement("#question-text")
    questionText.textContent = currentQuestion.question
    for (let j = 0; j < currentQuestion.answers.length; j++){
        answers[j].textContent = currentQuestion.answers[j]
    }
    progressLable.textContent = `${parseInt(questionNumber) + 1} / ${questions.length}`
}

const beginTrivia = (startBtn, questionNumber, progressLable) => {
    populateQuestion(questions[questionNumber], questionNumber, progressLable)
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
    console.log(form.preventDefault);

    startBtn.addEventListener("click", () => {
        const questionNumber = getElement("#progress-label").textContent[0]
        beginTrivia(startBtn, questionNumber, progressLable)
        nextBtn.disabled = false;
    })

    nextBtn.addEventListener("click", () => {
        const questionNumber = getElement("#progress-label").textContent[0]
        populateQuestion(questions[questionNumber], questionNumber, progressLable)
    })

    playAgain.addEventListener("click", () =>{
        progressLable.textContent = `0 / ${questions.length}`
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

        questions.push(userSubmittedQuestion);
        console.log(questions);
        localStorage.setItem("questions", JSON.stringify(userSubmittedQuestion));

    })
});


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
]
