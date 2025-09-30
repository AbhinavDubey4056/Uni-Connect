// --- FIREBASE SETUP ---

// Use a consistent, recent modular SDK version
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

// IMPORTANT: In a live Canvas environment, the config is provided globally.
// Since you provided your config, we will use it, but wrapped in a check.
const firebaseConfig = {
    // You must provide your actual API key and credentials here
    apiKey: "AIzaSyAfKP4BVOJhZufMZ-YP3iDoatd9d-WE64s",
    authDomain: "sandhanam-42c7f.firebaseapp.com",
    projectId: "sandhanam-42c7f",
    storageBucket: "sandhanam-42c7f.firebasestorage.app",
    messagingSenderId: "911845916509",
    appId: "1:911845916509:web:73e0440e5142d31cf272b4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app); // Get the auth instance once

// --- LOGIN HANDLER ---

// Get DOM elements from login.html
const submitButton = document.getElementById('submit');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const errorDisplay = document.getElementById('login-error-message');


submitButton.addEventListener("click", function(event) {
    event.preventDefault(); // Stop the form from submitting normally
    errorDisplay.textContent = ''; // Clear previous error

    const email = emailInput.value;
    const password = passwordInput.value;

    if (!email || !password) {
        errorDisplay.textContent = "Please enter both email and password.";
        return;
    }

    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed in successfully
            console.log("User signed in:", userCredential.user.uid);
            // SUCCESS: Redirect the user to the main page
            window.location.href = "index.html"; 
        })
        .catch((error) => {
            // Login failed
            const errorMessage = error.message;
            console.error("Login failed:", errorMessage);
            
            // Provide user-friendly feedback
            let message = "Login failed. Please check your credentials.";
            if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
                message = "Invalid Email or Password. Please try again.";
            } else if (error.code === 'auth/invalid-email') {
                message = "The email address is not valid.";
            }

            errorDisplay.textContent = message;
        });
});



