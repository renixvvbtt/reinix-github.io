const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");
const year = document.getElementById("year");

const messages = [
  "Welcome to my personal website!",
  "Thank you for visiting my profile!",
  "I am excited to keep learning and building!",
  "This page was made with HTML, CSS, and JavaScript!"
];

welcomeButton.addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * messages.length);
  welcomeMessage.textContent = messages[randomIndex];
});

year.textContent = new Date().getFullYear();
