function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if (name === "" || email === "" || message === "") {
    alert("Please fill in all fields.");
    return false;
  }

  alert("Message sent successfully!");
  return true;
}
// FAQ toggle (تصغير / تكبير)
function toggleAnswer(index) {
  let answers = document.getElementsByClassName("faq-answer");
  let answer = answers[index];

  if (answer.style.display === "block") {
    answer.style.display = "none";
  } else {
    answer.style.display = "block";
  }
}

// Dark / Light mode
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
}
