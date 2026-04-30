// fire base configuration
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCDZ9ZrmxfIUWyGCkbcPOvFJvlSX0mG4Ys",
  authDomain: "fir-6242b.firebaseapp.com",
  projectId: "fir-6242b",
  storageBucket: "fir-6242b.firebasestorage.app",
  messagingSenderId: "354743608945",
  appId: "1:354743608945:web:272dfaea47b543987a5dd0",
  measurementId: "G-VDCC8ZEKP3"
};



// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const  db = getFirestore(app);

export const auth = getAuth(app);
// const analytics = getAnalytics(app);