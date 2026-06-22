const container = document.getElementById("container");
const registerbtn = document.getElementById("register");
const loginbtn = document.getElementById("login");
const signUpButton = document.getElementById("signUpButton");
const signInButton = document.getElementById("signInButton");

registerbtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginbtn.addEventListener("click", () => {
  container.classList.remove("active");
});


signUpButton.addEventListener("click", (e) => {
  e.preventDefault();
  localStorage.setItem("isLoggedIn", "true"); 
  window.location.href = "movie.html"; 
});

signInButton.addEventListener("click", (e) => {
  e.preventDefault();
  localStorage.setItem("isLoggedIn", "true"); 
  window.location.href = "movie.html"; 
});
