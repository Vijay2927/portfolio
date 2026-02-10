import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

/* 🔴 REPLACE WITH YOUR FIREBASE CONFIG */
export const firebaseConfig = {
  apiKey: "AIzaSyAsELAzGJlj7PhUgqmfNo2YBefuc5hRZ30",
  authDomain: "sanjana-uniyal.firebaseapp.com",
  projectId: "sanjana-uniyal",
  storageBucket: "sanjana-uniyal.firebasestorage.app",
  messagingSenderId: "342950787978",
  appId: "1:342950787978:web:282a7852073a5db4fd2673",
  measurementId: "G-SM8439MKWP"
};

export const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.login = () => {
  signInWithEmailAndPassword(auth, email.value, password.value)
    .then(() => location.href = "admin.html")
    .catch(() => alert("Login failed"));
};

window.logout = () => {
  signOut(auth).then(() => location.href = "index.html");
};

window.protectAdmin = () => {
  onAuthStateChanged(auth, user => {
    if (!user) location.href = "login.html";
  });
};
