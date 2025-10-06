const questions = [
    {
        question: "Qual tipo de linguagem é o CSS?",
        answers: [
            { id: 1, text: "Marcação", correct: true },
            { id: 2, text: "Programação", correct: false },
            { id: 3, text: "Digitação", correct: false },
            { id: 4, text: "Organização", correct: false },
        ]
    },
    {
        question: "FlexBox é usado para?",
        answers: [
            { id: 1, text: "Melhorar o layout", correct: false },
            { id: 2, text: "Criar uma caixa", correct: false },
            { id: 3, text: "Alinhar os objetos", correct: true },
            { id: 4, text: "Aumentar uma div", correct: false },
        ]
    },
    {
        question: "O que a propriedade letter-spacing faz?",
        answers: [
            { id: 1, text: "Incorporação da fonte ao arquivo HTML", correct: false },
            { id: 2, text: "Tipo de filtro aplicado ao elemento", correct: false },
            { id: 3, text: "Marcador de item de lista alternativo", correct: false },
            { id: 4, text: "Distância entre as letras", correct: true },
        ]
    },
    {
        question: "Qual das propriedades pode colocar o mesmo espaçamento entre os elementos?",
        answers: [
            { id: 1, text: "gap", correct: true },
            { id: 2, text: "float", correct: false },
            { id: 3, text: "space", correct: false },
            { id: 4, text: "width", correct: false },
        ]
    },
    {
        question: "No JavaScript quais são as variáveis?",
        answers: [
            { id: 1, text: "String, var, let", correct: false },
            { id: 2, text: "let e var", correct: false },
            { id: 3, text: "var, let e const", correct: true },
            { id: 4, text: "var const", correct: false },
        ]
    },
    {
        question: "Qual propriedade é usada para fazer sombra?",
        answers: [
            { id: 1, text: "background", correct: false },
            { id: 2, text: "align-items", correct: false },
            { id: 3, text: "border", correct: false },
            { id: 4, text: "box-shadow", correct: true },
        ]
    },
    {
        question: "O JavaScript serve para?",
        answers: [
            { id: 1, text: "Complicar a vida do desenvolvedor", correct: false },
            { id: 2, text: "Deixar a página mais responsiva", correct: false },
            { id: 3, text: "Deixar a página mais dinâmica", correct: true },
            { id: 4, text: "Deixar a página mais estilosa", correct: false },
        ]
    },
    {
        question: "Qual é o código dos direitos reservados no HTML?",
        answers: [
            { id: 1, text: "&copy;", correct: true },
            { id: 2, text: "@C*", correct: false },
            { id: 3, text: "**@10", correct: false },
            { id: 4, text: "$#168#", correct: false },
        ]
    },
    {
        question: "Qual propriedade CSS é usada para alterar o tamanho da fonte de um elemento?",
        answers: [
            { id: 1, text: "font-style", correct: false },
            { id: 2, text: "font-size", correct: true },
            { id: 3, text: "text-size", correct: false },
            { id: 4, text: "text-style", correct: false },
        ]
    },
    {
        question: "Qual operador é usado para atribuição de valor?",
        answers: [
            { id: 1, text: "==", correct: false },
            { id: 2, text: "->", correct: false },
            { id: 3, text: "*", correct: false },
            { id: 4, text: "=", correct: true },
        ]
    },
    {
        question: "Qual elemento HTML é usado para definir uma célula de uma tabela?",
        answers: [
            { id: 1, text: "td", correct: true },
            { id: 2, text: "tr", correct: false },
            { id: 3, text: "table", correct: false },
            { id: 4, text: "th", correct: false },
        ]
    },
    {
        question: "Qual é a diferença entre os elementos <div> e <span>?",
        answers: [
            { id: 1, text: "div é um elemento em linha e <span> é um elemento de bloco", correct: false },
            { id: 2, text: "Ambos são elementos em linha", correct: false },
            { id: 3, text: "div é um elemento de bloco e <span> é um elemento em linha", correct: true },
            { id: 4, text: "Ambos são elementos de bloco", correct: false },
        ]
    },
    {
        question: "Como você torna o texto em negrito usando CSS?",
        answers: [
            { id: 1, text: "text-weight: bold;", correct: false },
            { id: 2, text: "text-style: bold;", correct: false },
            { id: 3, text: "font-weight: bold;", correct: true },
            { id: 4, text: "font-style: bold;", correct: false },
        ]
    },
    {
        question: "Qual método JavaScript é usado para transformar uma string em um número inteiro?",
        answers: [
            { id: 1, text: "parseInt()", correct: true },
            { id: 2, text: "Number()", correct: false },
            { id: 3, text: "parseFloat()", correct: false },
            { id: 4, text: "toInteger()", correct: false },
        ]
    },
    {
        question: "Como você define uma variável global em JavaScript?",
        answers: [
            { id: 1, text: "Usando a palavra-chave 'var' dentro de uma função", correct: false },
            { id: 2, text: "Definindo-a dentro de uma função", correct: false },
            { id: 3, text: "Usando a palavra-chave global", correct: false },
            { id: 4, text: "Definindo-a fora de qualquer função", correct: true },
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Próxima";
  showQuestion();
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.dataset.id = answer.id;
    button.classList.add("btn");
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

function selectAnswer(e) {
  const answers = questions[currentQuestionIndex].answers;
  const correctAnswer = answers.filter((a) => a.correct === true)[0];

  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.id == correctAnswer.id;

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }

  Array.from(answerButtons.children).forEach((button) => {
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `Você acertou ${score} de ${questions.length}!`;
  nextButton.innerHTML = "Play novamente";
  nextButton.style.display = "block";

  updateCharts();
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();

const doughnutCtx = document.getElementById("doughnutChart").getContext("2d");
const barCtx = document.getElementById("barChart").getContext("2d");

let doughnutChart, barChart;

function updateCharts() {
  const total = questions.length;
  const correct = score;
  const incorrect = total - correct;

  document.getElementById("totalQuestions").textContent = total;
  document.getElementById("correctAnswers").textContent = correct;
  document.getElementById("incorrectAnswers").textContent = incorrect;

  const percent = Math.round((correct / total) * 100);
  document.getElementById("percentBadge").textContent = percent + "%";
  document.getElementById("summaryText").textContent = `Você acertou ${percent}% das questões`;

  if (doughnutChart) doughnutChart.destroy();
  if (barChart) barChart.destroy();

  doughnutChart = new Chart(doughnutCtx, {
    type: "doughnut",
    data: {
      labels: ["Corretas", "Erradas"],
      datasets: [
        {
          data: [correct, incorrect],
          backgroundColor: ["#28a745", "#dc3545"],
          borderWidth: 0,
        },
      ],
    },
    options: {
      cutout: "70%",
      plugins: { legend: { display: false } },
      animation: {
        animateScale: true,
        animateRotate: true,
        duration: 1000,
      },
    },
  });

  barChart = new Chart(barCtx, {
    type: "bar",
    data: {
      labels: ["Corretas", "Erradas"],
      datasets: [
        {
          label: "Respostas",
          data: [correct, incorrect],
          backgroundColor: ["#28a745", "#dc3545"],
        },
      ],
    },
    options: {
      scales: {
        y: { beginAtZero: true, precision: 0 },
      },
      animation: {
        duration: 1000,
      },
    },
  });
}

document.getElementById("exportBtn").addEventListener("click", () => {
  if (doughnutChart) {
    const link = document.createElement("a");
    link.download = "resultado_quiz.png";
    link.href = doughnutChart.toBase64Image();
    link.click();
  }
});

document.getElementById("updateDemoBtn").addEventListener("click", () => {
  score = Math.floor(Math.random() * questions.length);
  updateCharts();
}); 