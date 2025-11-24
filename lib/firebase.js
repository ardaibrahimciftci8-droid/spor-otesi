// lib/firebase.js
import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "SENİN ANAHTARIN",
  authDomain: "SENİN DOMAIN",
  projectId: "SENİN PROJECT ID",
  storageBucket: "SENİN BUCKET",
  messagingSenderId: "SENDER ID",
  appId: "APP ID",
};

let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

export const db = getFirestore(app);
export const auth = getAuth(app);
