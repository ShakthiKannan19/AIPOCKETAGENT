// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCeCsuWpn6IBB3MQTOoxdMLDJL8xnja8Ec",
  authDomain: "aipocketapp.firebaseapp.com",
  projectId: "aipocketapp",
  storageBucket: "aipocketapp.firebasestorage.app",
  messagingSenderId: "116944740185",
  appId: "1:116944740185:web:c1eb8f0a733ff7a536b648",
  measurementId: "G-1RLT62XW0M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const firestoreDB = getFirestore(app);