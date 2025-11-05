  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDttg8SVr-83PR1k9UeJNOgakM3BFVbF4Q",
    authDomain: "pfdc-59a83.firebaseapp.com",
    projectId: "pfdc-59a83",
    storageBucket: "pfdc-59a83.firebasestorage.app",
    messagingSenderId: "173380518832",
    appId: "1:173380518832:web:439f060240dcfc1f37cc75",
    measurementId: "G-SB928SXN8V"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  
  
  
  
  
  
  
  
  
  function validateLogin() {
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value.trim();

      if (email === "" || password === "") {
        alert("Please fill in all fields!");
        return false;
      }

      if (!email.includes("@")) {
        alert("Please enter a valid email address!");
        return false;
      }

      // ✅ Login successful — redirect to index.html
      alert("Login successful! Redirecting...");
      window.location.href = "index.html"; // redirect to your main site

      return false; // prevent default form submission
    }



    document.getElementById("loginForm").addEventListener("submit", function(event) {
      event.preventDefault(); // prevent page refresh
      // (Optional: you can add validation here)
      
      // Redirect to index page
      window.location.href = "index.html";
    });





      function validateSignup() {
      const name = document.getElementById("signupName").value.trim();
      const email = document.getElementById("signupEmail").value.trim();
      const password = document.getElementById("signupPassword").value.trim();
      const confirm = document.getElementById("signupConfirm").value.trim();

      if (!name || !email || !password || !confirm) {
        alert("Please fill in all fields!");
        return false;
      }

      if (!email.includes("@")) {
        alert("Please enter a valid email address!");
        return false;
      }

      if (password.length < 6) {
        alert("Password must be at least 6 characters long!");
        return false;
      }

      if (password !== confirm) {
        alert("Passwords do not match!");
        return false;
      }

      alert("Account created successfully!");
      return true;
    }