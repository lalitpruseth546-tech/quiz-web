const currentUser =
localStorage.getItem("loggedInUser");

const userData =
JSON.parse(
  localStorage.getItem(currentUser)
);

if(userData){

  // NAME

  document.getElementById(
    "profile-name"
  ).innerText =
  userData.username || "User";

  // EMAIL

  document.getElementById(
    "profile-email"
  ).innerText =
  userData.email || currentUser;

  // QUIZ PLAYED

  document.getElementById(
    "quiz-count"
  ).innerText =
  userData.quizPlayed || 0;

  // HIGHEST SCORE

  document.getElementById(
    "high-score"
  ).innerText =
  userData.highestScore || 0;
}

function goHome(){

  window.location.href =
  "index.html";
}