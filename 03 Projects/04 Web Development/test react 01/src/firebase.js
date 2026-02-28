// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBNRCNT-yzX1r0p_7T2HkAj8_wRVfbcFFE",
  authDomain: "the-depths-d8142.firebaseapp.com",
  projectId: "the-depths-d8142",
  storageBucket: "the-depths-d8142.firebasestorage.app",
  messagingSenderId: "40028339478",
  appId: "1:40028339478:web:4fd30dc85bddc107c46437",
  measurementId: "G-QL6SWKVCJT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);