// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBRA1rIAhQUms9auLmZaCmZRT3BYksArgo",
  authDomain: "astroimage-7f57b.firebaseapp.com",
  projectId: "astroimage-7f57b",
  storageBucket: "astroimage-7f57b.firebasestorage.app",
  messagingSenderId: "343372318371",
  appId: "1:343372318371:web:44938806064631db17a116",
  measurementId: "G-KKXSN6DQ0T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);