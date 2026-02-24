document.getElementById("login").addEventListener("click", function () {
  const number = document.getElementById("number");
  const password = document.getElementById("password");

  if (number.value == "01865243109" && password.value == "1234") {
    alert("Login Success");
    window.location.assign("./home.html");
  } else {
    alert("Number or Password wrong!");
    return;
  }
});
document.getElementById("password");
