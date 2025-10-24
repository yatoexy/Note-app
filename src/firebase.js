
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  setPersistence,
  browserLocalPersistence
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyC_kFq-tdM4TilwMwLRW226De5b2z8wQHE",
  authDomain: "notes-app-ebed3.firebaseapp.com",
  projectId: "notes-app-ebed3",
  storageBucket: "notes-app-ebed3.appspot.com",
  messagingSenderId: "229243094175",
  appId: "1:229243094175:web:48405df8382664f5078eaa",
  measurementId: "G-4LR3Q0D8MD",
};

const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence);


export const provider = new GoogleAuthProvider();


export const db = getFirestore(app);
