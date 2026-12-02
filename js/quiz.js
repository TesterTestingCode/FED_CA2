const start = document.getElementById("start");
const quiz1 = document.getElementById("quiz1");
const quiz2 = document.getElementById("quiz2");
const quiz3 = document.getElementById("quiz3");
const quiz4 = document.getElementById("quiz4");
const quiz5 = document.getElementById("quiz5");
const submit = document.getElementById("submit");
const correctArr = [];

start.addEventListener("click", () => {
  // Array containing the questions
  start.style.display = "none";
  submit.style.display = "block";
  let questions = [
    {
      qn: "What does derive from Majapahit?",
      correct: "0",
      A: "Javanese, meaning 'bitter maja'",
      B: "Javanese, meaning 'sweet maja'",
      C: "Indonesian, meaning 'bitter maja'",
      D: "Javanese, meaning 'bitter mochi'",
    },
    {
      qn: "Modern Singapore was officially founded by _____",
      correct: "1",
      A: "Sang Nila Utama",
      B: "Stamford Raffles",
      C: "Parmeswara",
      D: "Lee Kuan Yew",
    },
    {
      qn: "How were the Proto-Malays different from Deutoro Malays?",
      correct: "2",
      A: "Worse at Agriculture",
      B: "More nomadic",
      C: "Less nomadic",
      D: "Worse at Metal Working",
    },
    {
      qn: "How big was Srivijaya at its height?",
      correct: "3",
      A: "stretched from Myanmar to East Timor",
      B: "stretched from Thailand to East Timor",
      C: "stretched from Singapore to East Timor",
      D: "stretched from Vietnam to East Timor",
    },
    {
      qn: "When did the Kingdom of Singapura last until?",
      correct: "0",
      A: "~1397",
      B: "~1393",
      C: "~1401",
      D: "~1390",
    },
    {
      qn: "What was the national anthem of Singapore during the Japanese occupation?",
      correct: "1",
      A: "Kimidayo",
      B: "Kimigayo",
      C: "Mikigayo",
      D: "Mikidayo",
    },
    {
      qn: "KL fell to the Japanese on _____",
      correct: "2",
      A: "12 January 1942",
      B: "10 January 1942",
      C: "11 January 1942",
      D: "13 January 1942",
    },
    {
      qn: "How many Javanese were sent by the Japanese to the labour on the death railway?",
      correct: "3",
      A: "60,000",
      B: "270,000",
      C: "70,000",
      D: "260,000",
    },
    {
      qn: "Who was the first president of Indonesia?",
      correct: "0",
      A: "Sukarno",
      B: "Tunku Abdul Rahman",
      C: "Parmeswara",
      D: "Sang Nila Utama",
    },
    {
      qn: "Indonesia's national animal is the ____",
      correct: "1",
      A: "Malayan Tiger",
      B: "Komodo Dragon",
      C: "Asiatic Lion",
      D: "Monitor Lizard",
    },
    {
      qn: "Singapore's national animal is the ___",
      correct: "2",
      A: "Malayan Tiger",
      B: "Merlion",
      C: "Asiatic Lion",
      D: "Common Rat",
    },
    {
      qn: "Malaysia's national animal is the ____",
      correct: "3",
      A: "Asian Elephant",
      B: "Siberian Tiger",
      C: "Asiatic Lion",
      D: "Malayan Tiger",
    },
  ];

  const quizArr = [quiz1, quiz2, quiz3, quiz4, quiz5];

  // Function to select a random question from the array
  function getRanQn() {
    const randomIndex = Math.floor(Math.random() * questions.length);
    const getQuestion = questions[randomIndex];
    questions.splice(randomIndex, 1); // no duplicates
    return getQuestion;
  }

  const alphabetArr = ["A", "B", "C", "D"];

  for (let i = 0; i < quizArr.length; i++) {
    let question = getRanQn();
    correctArr.push(question.correct);
    let questionP = document.createElement("p");
    questionP.classList.add("pt-3");
    questionP.textContent = question.qn;
    quizArr[i].appendChild(questionP);
    for (let j = 0; j < 4; j++) {
      questionAlphabet = alphabetArr[j];
      questionOption = question[`${questionAlphabet}`];
      questionDiv = document.createElement("div");
      questionDiv.classList.add("form-check", "mb-3");
      questionDiv.innerHTML = `
        <input type="radio" class="form-check-input" id="quiz${
          i + 1
        }_${questionAlphabet}" name="quiz${i + 1}_options"
        value="${j}">
        <label class="form-check-label" for="quiz${
          i + 1
        }_${questionAlphabet}">${questionOption}</label>`;
      quizArr[i].appendChild(questionDiv);
    }
    quizArr[i].style.display = "block";
  }
});

form.addEventListener("submit", (x) => {
  x.preventDefault(); // prevent default form submission

  const quiz1_checkClick = document.querySelector(
    'input[name="quiz1_options"]:checked'
  );
  const quiz2_checkClick = document.querySelector(
    'input[name="quiz2_options"]:checked'
  );
  const quiz3_checkClick = document.querySelector(
    'input[name="quiz3_options"]:checked'
  );
  const quiz4_checkClick = document.querySelector(
    'input[name="quiz4_options"]:checked'
  );
  const quiz5_checkClick = document.querySelector(
    'input[name="quiz5_options"]:checked'
  );

  let selected =
    quiz1_checkClick &&
    quiz2_checkClick &&
    quiz3_checkClick &&
    quiz4_checkClick &&
    quiz5_checkClick;
  // if 0 then false else true

  if (!selected) {
    document.getElementById("NotAll").style.display = "block"; //Check if everything answered, NotAll as in Not all qns answered
  } else {
    const quizArrAns = [
      quiz1_checkClick,
      quiz2_checkClick,
      quiz3_checkClick,
      quiz4_checkClick,
      quiz5_checkClick,
    ];
    let count = 0;

    for (let i = 0; i < quizArrAns.length; i++) {
      if (quizArrAns[i] && quizArrAns[i].value === correctArr[i]) {
        count++;
      }
      document.getElementById(
        "body"
      ).innerHTML = `<h1 class='my-4 d-flex justify-content-center align-items center container text-white'>Congrats, you got ${count}/5 correct!<br><br>Thank you for taking this quiz.</h1>`;
    }

    setInterval(() => {
      window.location.href = "interactive.html";
    }, 5000);
  }
});
