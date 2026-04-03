// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyARQCmW4vt6bs9CinkfHFZPAhRfEcgM18o",
  authDomain: "restaurants-14611.firebaseapp.com",
  projectId: "restaurants-14611",
  storageBucket: "restaurants-14611.firebasestorage.app",
  messagingSenderId: "425003235347",
  appId: "1:425003235347:web:aef5fcf69f2a6c5b0d27e6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);