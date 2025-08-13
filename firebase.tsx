// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyARYFeLz-6EwHXVXbhKHXMTWWdGS-2oqRA",
  authDomain: "moviespace-6e392.firebaseapp.com",
  projectId: "moviespace-6e392",
  storageBucket: "moviespace-6e392.firebasestorage.app",
  messagingSenderId: "754485985858",
  appId: "1:754485985858:web:4fffd0506ee4e8b64c23db",
  measurementId: "G-HL63LRGPJH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);