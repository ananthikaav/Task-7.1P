// src/config/firebase.js

// Import the functions you need from the Firebase SDKs
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration — replace this with your own config values
const firebaseConfig = {
  apiKey: "AIzaSyDDTcRkOwBTnJOeFWudiloXSKfQQRfeyXI",
  authDomain: "login-2dc1e.firebaseapp.com",
  projectId: "login-2dc1e",
  storageBucket: "login-2dc1e.firebasestorage.app",
  messagingSenderId: "576140140967",
  appId: "1:576140140967:web:c7897d845619e9c6531682",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore services
export const auth = getAuth(app);
export const db = getFirestore(app);
