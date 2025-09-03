// 1. Import all the Firebase functions you'll need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, updateProfile } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// 2. Your web app's Firebase configuration (already included)
const firebaseConfig = {
  apiKey: "AIzaSyDYlHMIuGnJ5Dn_JUUyYosynaAD-DJDlY0",
  authDomain: "edulearn-1117c.firebaseapp.com",
  projectId: "edulearn-1117c",
  storageBucket: "edulearn-1117c.appspot.com",
  messagingSenderId: "733611532910",
  appId: "1:733611532910:web:1ea2bf876bd63c3c4f3c7f",
  measurementId: "G-PKJ1ZR356C"
};

// 3. Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 4. Get your HTML form and input elements
// ⚠️ IMPORTANT: Make sure the IDs here match the IDs in your signup.html file!
const signupForm = document.getElementById('signup-form');
const nameInput = document.getElementById('signup-name');
const emailInput = document.getElementById('signup-email');
const passwordInput = document.getElementById('signup-password');

// 5. Add a submit event listener to the form
signupForm.addEventListener('submit', (e) => {
    // Prevent the form from reloading the page
    e.preventDefault();

    // Get the values the user entered
    const name = nameInput.value;
    const email = emailInput.value;
    const password = passwordInput.value;

    // --- Main Firebase Logic ---

    // Step A: Create the new user with email and password
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // If user is created successfully, we get a 'user' object
        const user = userCredential.user;
        console.log('User account created:', user.uid);
        
        // Step B: Update the user's profile to add their name
        // This saves the name to the Firebase user profile
        return updateProfile(user, {
          displayName: name
        });
      })
      .then(() => {
        // Step C: If the profile update is successful, redirect to the dashboard
        console.log('Profile updated with displayName. Redirecting...');
        window.location.href = 'dashboard.html';
      })
      .catch((error) => {
        // If any errors happen, show them in the console and as an alert
        console.error('Error during signup:', error.code, error.message);
        alert(error.message);
      });
});