import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBdKDGjysZdcw_t4Nht-oF8YfKqhxPr9_k",
  authDomain: "yana-rides.firebaseapp.com",
  projectId: "yana-rides",
  storageBucket: "yana-rides.firebasestorage.app",
  messagingSenderId: "333546713894",
  appId: "1:333546713894:web:2889cce2f867fd5f9cc7e7",
  measurementId: "G-CXDPF2PHPZ",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);