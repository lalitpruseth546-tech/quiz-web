function register() {

  const username =
  document.getElementById("username").value;

  const email =
  document.getElementById("email").value;

  const password =
  document.getElementById("password").value;

  if (
    username === "" ||
    email === "" ||
    password === ""
  ) {

    alert("Fill all fields");
    return;
  }

  const userData = {

    username,
    email,
    password,

    quizPlayed: 0,
    highestScore: 0
  };

  localStorage.setItem(
    email,
    JSON.stringify(userData)
  );

  alert("Register Successful");

  window.location.href =
  "login.html";
}

function login() {

  const email =
  document.getElementById("email").value;

  const password =
  document.getElementById("password").value;

  const user =
  JSON.parse(
    localStorage.getItem(email)
  );

  if (
    user &&
    user.password === password
  ) {

    localStorage.setItem(
      "loggedInUser",
      email
    );

    alert("Login Successful");

    window.location.href =
    "index.html";

  } else {

    alert(
      "Invalid Email or Password"
    );
  }
}

function logout() {
  localStorage.removeItem("loggedInUser");

  alert("Logout Successful");

  window.location.href = "login.html";
}