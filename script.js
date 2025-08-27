const currentPage = window.location.pathname.split("/").pop();
const links = document.querySelectorAll(".nav-link");

links.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});




  document.getElementById("signinBtn").addEventListener("click", function() {
    window.location.href = "login.html"; 
  });

    function togglePassword() {
      const passwordInput = document.getElementById("password");
      const icon = document.querySelector(".toggle-password");
      if(passwordInput.type === "password") {
        passwordInput.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
      } else {
        passwordInput.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
      }
    }
 


function nextStep(step) {
  document.querySelectorAll(".form-step").forEach(s => s.classList.remove("active"));
  document.querySelector("#step-" + step).classList.add("active");

  document.querySelectorAll(".step").forEach(s => s.classList.remove("active"));
  document.querySelector("#step-" + step + "-tab").classList.add("active");
}

function prevStep(step) {
  nextStep(step);
}




document.getElementById("submitBtn").addEventListener("click", function() {
  // Show status first
  let statusBox = document.getElementById("applicationStatus");
  statusBox.innerText = "✅ Your application has been submitted successfully!";
  statusBox.className = "status-message success";
  statusBox.style.display = "block";

  // Redirect to home after 3 seconds
  setTimeout(function() {
    window.location.href = "index.html"; // replace with your home page file
  }, 3000);
});