// src/firebase.js
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDFo8hcoCKOvbxnu7fUA3O_O8GDLwyY9YA",
  authDomain: "aniwave-2026.firebaseapp.com",
  databaseURL: "https://aniwave-2026-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "aniwave-2026",
  storageBucket: "aniwave-2026.firebasestorage.app",
  messagingSenderId: "239171057133",
  appId: "1:239171057133:web:af75603b2008c06b0c23e4",
  measurementId: "G-TKKZJFYNYM"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export const auth = firebase.auth();
export const db = firebase.firestore();
export default firebase;


