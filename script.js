// Verification: 22010176

const questions = [
  {
    question: "What was the first satellite India launched called?",
    options: ["Aryabhata", "Bhaskara", "Rohini", "INSAT", "Kalpana"],
    answer: 0
  },
  {
    question: "What process do plants use to make food?",
    options: ["Photosynthesis", "Respiration", "Transpiration", "Germination", "Fermentation"],
    answer: 0
  },
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Rome", "Berlin"],
    answer: 0
  },
  {
    question: "Which gas do humans need to breathe to survive?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    answer: 0
  },
  {
    question: "Who invented the light bulb?",
    options: ["Thomas Edison", "Nikola Tesla", "Albert Einstein", "Alexander Graham Bell"],
    answer: 0
  }
];

const quizContainer = document.getElementById('quiz-container');
const nextBtn = document.getElementById('next-btn');

let currentQuestion = 0;
let answered = false;

function showQuestion() {
  answered = false;
  nextBtn.style.display = 'none';
  quizContainer.innerHTML = '';

  if (currentQuestion >= questions.length) {
    quizContainer.innerHTML = '<h2>Quiz Finished!</h2>';
    nextBtn.style.display = 'none';
    return;
  }

  const q = questions[currentQuestion];

  const questionElem = document.createElement('div');
  questionElem.className = 'question';
  questionElem.textContent = q.question;
  quizContainer.appendChild(questionElem);

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.onclick = () => selectOption(idx, btn);
    quizContainer.appendChild(btn);
  });

  const feedbackElem = document.createElement('div');
  feedbackElem.id = 'feedback';
  quizContainer.appendChild(feedbackElem);
}

function selectOption(idx, btn) {
  if (answered) return;
  answered = true;

  const q = questions[currentQuestion];
  const feedbackElem = document.getElementById('feedback');
  const optionButtons = document.querySelectorAll('.option-btn');

  optionButtons.forEach(b => b.disabled = true);

  if (idx === q.answer) {
    feedbackElem.textContent = 'Correct!';
    feedbackElem.style.color = 'green';
    btn.style.backgroundColor = '#c8e6c9';
  } else {
    feedbackElem.textContent = 'Wrong!';
    feedbackElem.style.color = 'red';
    btn.style.backgroundColor = '#ffcdd2';
    // Highlight correct answer
    optionButtons[q.answer].style.backgroundColor = '#c8e6c9';
  }

  nextBtn.style.display = 'inline-block';
}

nextBtn.onclick = function() {
  currentQuestion++;
  showQuestion();
};

showQuestion();