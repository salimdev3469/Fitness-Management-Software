// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA3ob4GnbzAKMvRM6mRn1uOpfIa2KjsJLo",
    authDomain: "iron-squad-gym-software.firebaseapp.com",
    projectId: "iron-squad-gym-software",
    storageBucket: "iron-squad-gym-software.firebasestorage.app",
    messagingSenderId: "553653925498",
    appId: "1:553653925498:web:06eca8d974fade41196dc3"
};



const app = initializeApp(firebaseConfig);

// Auth export et
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;