// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "vingo-food-delivery-53a35.firebaseapp.com",
  projectId: "vingo-food-delivery-53a35",
  storageBucket: "vingo-food-delivery-53a35.firebasestorage.app",
  messagingSenderId: "295036723807",
  appId: "1:295036723807:web:7b68ef3cc6f56a06cbf1ea",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export { auth, app };
