// =========================
// FILE: script.js
// =========================

const currentUser =
localStorage.getItem("loggedInUser");

if(!currentUser){

  window.location.href =
  "login.html";
}

// USER DATA

const currentUserData =
JSON.parse(
localStorage.getItem(currentUser)
);

// WELCOME TEXT

document.getElementById("welcome").innerHTML =

`✨ Welcome <span>${currentUserData.username}</span>`;
// =========================
// QUESTIONS
// =========================


// TOTAL 200 QUESTIONS
const allQuestions = [

{
question:"What does HTML stand for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Transfer Markup Language",
"Home Tool Markup Language"
],
answer:"Hyper Text Markup Language"
},

{
question:"Which tag is used for paragraph?",
options:[
"<p>",
"<div>",
"<h1>",
"<span>"
],
answer:"<p>"
},

{
question:"Which HTML tag adds image?",
options:[
"<img>",
"<image>",
"<pic>",
"<src>"
],
answer:"<img>"
},

{
question:"Which HTML tag creates link?",
options:[
"<a>",
"<link>",
"<href>",
"<url>"
],
answer:"<a>"
},

{
question:"Which tag creates line break?",
options:[
"<br>",
"<break>",
"<lb>",
"<hr>"
],
answer:"<br>"
},

{
question:"Which HTML tag creates heading?",
options:[
"<h1>",
"<p>",
"<head>",
"<title>"
],
answer:"<h1>"
},

{
question:"Which attribute gives image path?",
options:[
"src",
"href",
"link",
"path"
],
answer:"src"
},

{
question:"Which tag creates table?",
options:[
"<table>",
"<tr>",
"<td>",
"<th>"
],
answer:"<table>"
},

{
question:"Which HTML element creates button?",
options:[
"<button>",
"<btn>",
"<click>",
"<input>"
],
answer:"<button>"
},

{
question:"Which input type hides password?",
options:[
"password",
"text",
"email",
"hidden"
],
answer:"password"
},

{
question:"CSS stands for?",
options:[
"Cascading Style Sheets",
"Creative Style Sheets",
"Computer Style Sheets",
"Colorful Style Sheets"
],
answer:"Cascading Style Sheets"
},

{
question:"Which CSS property changes text color?",
options:[
"color",
"font-color",
"text-color",
"background"
],
answer:"color"
},

{
question:"Which property changes background color?",
options:[
"background-color",
"bgcolor",
"color",
"background"
],
answer:"background-color"
},

{
question:"Which CSS property adds space inside element?",
options:[
"padding",
"margin",
"spacing",
"border"
],
answer:"padding"
},

{
question:"Which CSS property adds outer space?",
options:[
"margin",
"padding",
"spacing",
"border"
],
answer:"margin"
},

{
question:"Which CSS property changes font size?",
options:[
"font-size",
"text-size",
"size",
"font"
],
answer:"font-size"
},

{
question:"Which CSS property makes text bold?",
options:[
"font-weight",
"font-style",
"bold",
"weight"
],
answer:"font-weight"
},

{
question:"Which value centers text?",
options:[
"center",
"middle",
"left",
"right"
],
answer:"center"
},

{
question:"Which property rounds corners?",
options:[
"border-radius",
"radius",
"corner",
"round"
],
answer:"border-radius"
},

{
question:"Which CSS property adds shadow?",
options:[
"box-shadow",
"shadow",
"text-shadow",
"element-shadow"
],
answer:"box-shadow"
},

{
question:"JavaScript is used for?",
options:[
"Interactivity",
"Styling",
"Database",
"Hosting"
],
answer:"Interactivity"
},

{
question:"Which keyword declares variable?",
options:[
"var",
"int",
"string",
"float"
],
answer:"var"
},

{
question:"Which keyword is modern variable declaration?",
options:[
"let",
"char",
"int",
"float"
],
answer:"let"
},

{
question:"Which keyword creates constant?",
options:[
"const",
"var",
"let",
"static"
],
answer:"const"
},

{
question:"Which symbol comments single line?",
options:[
"//",
"<!-- -->",
"##",
"**"
],
answer:"//"
},

{
question:"Which method prints console output?",
options:[
"console.log()",
"print()",
"echo()",
"write()"
],
answer:"console.log()"
},

{
question:"Which method shows popup?",
options:[
"alert()",
"popup()",
"prompt()",
"confirm()"
],
answer:"alert()"
},

{
question:"Which method takes user input popup?",
options:[
"prompt()",
"alert()",
"input()",
"confirm()"
],
answer:"prompt()"
},

{
question:"Which method confirms true or false?",
options:[
"confirm()",
"alert()",
"prompt()",
"popup()"
],
answer:"confirm()"
},

{
question:"Which operator checks equality?",
options:[
"===",
"=",
"!=",
">="
],
answer:"==="
},

{
question:"Which loop repeats code?",
options:[
"for",
"repeat",
"loop",
"foreach"
],
answer:"for"
},

{
question:"Which array method adds item?",
options:[
"push()",
"pop()",
"shift()",
"slice()"
],
answer:"push()"
},

{
question:"Which array method removes last item?",
options:[
"pop()",
"push()",
"shift()",
"slice()"
],
answer:"pop()"
},

{
question:"Which keyword creates function?",
options:[
"function",
"func",
"method",
"define"
],
answer:"function"
},

{
question:"DOM stands for?",
options:[
"Document Object Model",
"Data Object Model",
"Document Order Model",
"Design Object Model"
],
answer:"Document Object Model"
},

{
question:"Which method selects element by id?",
options:[
"getElementById()",
"querySelector()",
"getId()",
"selectId()"
],
answer:"getElementById()"
},

{
question:"Which event occurs on button click?",
options:[
"click",
"hover",
"load",
"submit"
],
answer:"click"
},

{
question:"JSON stands for?",
options:[
"JavaScript Object Notation",
"Java Source Object Notation",
"Java Standard Object Name",
"JavaScript Online Notation"
],
answer:"JavaScript Object Notation"
},

{
question:"Which method converts object to JSON?",
options:[
"JSON.stringify()",
"JSON.parse()",
"toJSON()",
"parseJSON()"
],
answer:"JSON.stringify()"
},

{
question:"Which method converts JSON to object?",
options:[
"JSON.parse()",
"JSON.stringify()",
"parseObject()",
"toObject()"
],
answer:"JSON.parse()"
},

{
question:"Node.js is used for?",
options:[
"Backend",
"Frontend",
"Styling",
"Database"
],
answer:"Backend"
},

{
question:"Which command initializes Node project?",
options:[
"npm init",
"npm install",
"node init",
"npm start"
],
answer:"npm init"
},

{
question:"Which command installs package?",
options:[
"npm install",
"npm init",
"node install",
"npm package"
],
answer:"npm install"
},

{
question:"Which file stores dependencies?",
options:[
"package.json",
"server.js",
"index.html",
"style.css"
],
answer:"package.json"
},

{
question:"Which framework is used with Node.js?",
options:[
"Express",
"Django",
"Laravel",
"Flutter"
],
answer:"Express"
},

{
question:"Which method starts Express server?",
options:[
"app.listen()",
"app.start()",
"server.listen()",
"run()"
],
answer:"app.listen()"
},

{
question:"Which middleware parses JSON?",
options:[
"express.json()",
"json.parse()",
"bodyParser()",
"middleware.json()"
],
answer:"express.json()"
},

{
question:"Which method handles GET request?",
options:[
"app.get()",
"app.post()",
"app.fetch()",
"app.listen()"
],
answer:"app.get()"
},

{
question:"Which method handles POST request?",
options:[
"app.post()",
"app.get()",
"app.send()",
"app.fetch()"
],
answer:"app.post()"
},

{
question:"Firebase is mainly used for?",
options:[
"Database",
"Gaming",
"Animation",
"Editing"
],
answer:"Database"
},

{
question:"Which Firebase service stores data?",
options:[
"Firestore",
"Hosting",
"Authentication",
"Functions"
],
answer:"Firestore"
},

{
question:"Which Firebase service handles login?",
options:[
"Authentication",
"Firestore",
"Hosting",
"Storage"
],
answer:"Authentication"
}

];

let selectedQuestions = [];

let currentQuestion = 0;

let score = 0;

let timer;

let timeLeft = 30;

const questionEl =
  document.getElementById("question");

const optionsEl =
  document.getElementById("options");

const nextBtn =
  document.getElementById("nextBtn");

// =========================
// SHUFFLE
// =========================

function shuffleArray(array) {

  for (
    let i = array.length - 1;
    i > 0;
    i--
  ) {

    const j =
      Math.floor(Math.random() * (i + 1));

    [array[i], array[j]] =
      [array[j], array[i]];
  }
}

// =========================
// START QUIZ
// =========================

function startQuiz() {

  let count =
    document.getElementById(
      "questionCount"
    ).value;

  if (count < 1 || count > 200) {

    alert("Enter number between 1 and 200");

    return;
  }

  shuffleArray(allQuestions);

  selectedQuestions =
    allQuestions.slice(0, count);

  document
    .getElementById("start-screen")
    .classList.add("hide");

  document
    .getElementById("quiz-box")
    .classList.remove("hide");

  loadQuestion();
}

// =========================
// LOAD QUESTION
// =========================
function loadQuestion(){

  resetState();

  timeLeft = 30;

  startTimer();

  let q =
  selectedQuestions[currentQuestion];

  questionEl.innerText =
  q.question;

  document.getElementById(
    "question-number"
  ).innerText =
  `${currentQuestion + 1}/${selectedQuestions.length}`;

  // PROGRESS BAR

  let progressPercent =

  ((currentQuestion + 1)
  / selectedQuestions.length) * 100;

  document.getElementById(
    "progress"
  ).style.width =
  progressPercent + "%";

  shuffleArray(q.options);

  q.options.forEach(option=>{

    const btn =
    document.createElement("button");

    btn.innerText = option;

    btn.classList.add("option-btn");

    btn.addEventListener(
      "click",
      ()=>selectAnswer(btn,q.answer)
    );

    optionsEl.appendChild(btn);
  });
}

// =========================
// TIMER
// =========================

function startTimer() {

  document.getElementById("timer")
    .innerText =
   `${timeLeft}s`
  timer = setInterval(() => {

    timeLeft--;

    document.getElementById("timer")
      .innerText =
      "Time Left: " + timeLeft + " sec";

    if (timeLeft <= 0) {

      clearInterval(timer);

      autoNext();
    }

  }, 1000);
}

// =========================
// AUTO NEXT
// =========================

function autoNext() {

  currentQuestion++;

  if (
    currentQuestion <
    selectedQuestions.length
  ) {

    loadQuestion();

  } else {

    showResult();
  }
}

// =========================
// RESET
// =========================

function resetState() {

  nextBtn.style.display = "none";

  optionsEl.innerHTML = "";

  clearInterval(timer);
}

// =========================
// ANSWER SELECT
// =========================

function selectAnswer(
  button,
  correctAnswer
) {

  clearInterval(timer);

  const buttons =
    document.querySelectorAll(".option-btn");

  buttons.forEach(btn => {

    btn.disabled = true;

    if (
      btn.innerText === correctAnswer
    ) {

      btn.classList.add("correct");
    }
  });

  if (
    button.innerText === correctAnswer
  ) {

    score++;

  } else {

    button.classList.add("wrong");
  }

  nextBtn.style.display = "block";
}

// =========================
// NEXT BUTTON
// =========================

nextBtn.addEventListener("click", () => {

  currentQuestion++;

  if (
    currentQuestion <
    selectedQuestions.length
  ) {

    loadQuestion();

  } else {

    showResult();
  }
});

// =========================
// RESULT
// =========================
async function showResult(){

  document
  .getElementById("quiz-box")
  .classList.add("hide");

  document
  .getElementById("result-box")
  .classList.remove("hide");

  // PERCENTAGE

  const percentage =

  (
    (score / selectedQuestions.length)
    * 100
  ).toFixed(2);

  // PASS FAIL

  let resultStatus = "";

  if(percentage >= 50){

    resultStatus = "PASS ✅";

  }else{

    resultStatus = "FAIL ❌";
  }

 

  // QUIZ PLAYED

userData.quizPlayed += 1;
  // HIGH SCORE

  if(
    score >
  (userData.highestScore || 0)){

   userData.highestScore = score;
  }
  // SAVE LOCAL STORAGE

  localStorage.setItem(

    currentUser,

    JSON.stringify(userData)
  );

  // SAVE FIREBASE

  try{

    await fetch("/save-score",{

      method:"POST",

      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({

        username: currentUser,

        score: score,

        total: selectedQuestions.length
      })
    });

  }catch(error){

    console.log(error);
  }
}
  