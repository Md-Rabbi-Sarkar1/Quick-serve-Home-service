// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDU8FkDIgI3-TQcOJL1-j5FK3A1dOF9i4Q",
  authDomain: "jov-hunter.firebaseapp.com",
  projectId: "jov-hunter",
  storageBucket: "jov-hunter.firebasestorage.app",
  messagingSenderId: "1088120041011",
  appId: "1:1088120041011:web:d7edc9398e900eec557d46"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);