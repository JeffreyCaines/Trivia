import { libLoadStatus } from "./lib_trivia.js";

function getElement(selector) {
    return document.querySelector(selector);
}

function getElements(selector) {
    return document.querySelectorAll(selector);
}

const populateQuestion = (currentQuestion, progressLable, questionCounter, nextBtn) => {
    console.log("Current Question: ");
    console.log(currentQuestion);
    
    if (questionNumber + 1 === 10){
        nextBtn.firstChild.textContent = "Check Results"
    } else if (questionNumber + 1 === 11){
        nextBtn.disabled = true
        nextBtn.firstChild.textContent = `${correctGuesses} / 10`
    }
    const answers = getElement("#answers").children
    const questionText = getElement("#question-text")
    questionText.textContent = currentQuestion.question
    for (let j = 0; j < currentQuestion.answers.length; j++){
        answers[j].textContent = currentQuestion.answers[j]
        answers[j].value = j
    }
    currentQuestionCorrectAnswer = currentQuestion.correct
    progressLable.textContent = `${questionNumber + 1} / 10`
    questionCounter.textContent = `Question ${questionNumber + 1} of 10`
    updateAnswerListeners(questionNumber)

}

const updateAnswerListeners = () => {
    console.log(`Question Number: ${questionNumber + 1}`);
    console.log(`Correct answer: ${currentQuestionCorrectAnswer}`);
    
    
    const answerBtns = getElements(".answer-btn")
    answerBtns.forEach(element => {
        element.disabled = false;
        element.addEventListener("click", () => {
            if (element.value == currentQuestionCorrectAnswer){
                element.classList.add('is-correct')
                correctGuesses += 1
            } else {
                element.classList.add('is-wrong')
            } 
            answerBtns.forEach(element => {
                element.disabled = true;
            });
        })
    });
}

const beginTrivia = (startBtn, progressLable, questionCounter, nextBtn) => {
    populateQuestion(pool[questionNumber], progressLable, questionCounter, nextBtn)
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
    pool.sort(() => Math.random()-0.5);
    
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
            
            beginTrivia(startBtn, progressLable, questionCounter, nextBtn)
            nextBtn.disabled = false;

    startBtn.addEventListener("click", () => {
        beginTrivia(startBtn, progressLable, questionCounter, nextBtn)
        nextBtn.disabled = false;
    })

    nextBtn.addEventListener("click", () => {
        answerBtns.forEach(element => { element.classList.remove('is-correct', 'is-wrong') })
        questionNumber = parseInt(getElement("#progress-label").textContent[0])
        populateQuestion(pool[questionNumber - 1], progressLable, questionCounter, nextBtn)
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
let currentQuestionCorrectAnswer = 0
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
  },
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
  },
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
  },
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
  },  {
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

