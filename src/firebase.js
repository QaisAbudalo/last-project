import { initializeApp } from "firebase/app";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
} from "firebase/auth";
const firebaseConfig = {
    apiKey: "AIzaSyBNiFGDkbosTRiuravPuVQ-fccUIZtBgE8",
    authDomain: "first-project-1313e.firebaseapp.com",
    projectId: "first-project-1313e",
    storageBucket: "first-project-1313e.firebasestorage.app",
    messagingSenderId: "427120496938",
    appId: "1:427120496938:web:27d1c1ca9fa104f24c0e53"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const loginWithGoogle = () => signInWithPopup(auth, provider);
export const logout = () => signOut(auth);