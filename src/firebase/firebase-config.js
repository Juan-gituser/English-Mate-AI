/**
 * @file firebase-config.js
 * @description Modul konfigurasi dan inisialisasi inti Firebase App menggunakan Modular SDK.
 * Proyek: English Mate AI
 */

// 1. Mengimpor fungsi initializeApp dari Firebase App SDK (Modular)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";

/**
 * 2. Objek konfigurasi Firebase
 * Nilai placeholder di bawah ini wajib diganti dengan kredensial asli dari Firebase Console.
 */
const firebaseConfig = {
    apiKey: "AIzaSyB1rkhOAW9RQZI0kkJrcieSGN-FLf7MvjY",
    authDomain: "english-mate-ai.firebaseapp.com",
    projectId: "english-mate-ai",
    storageBucket: "english-mate-ai.firebasestorage.app",
    messagingSenderId: "37371573725",
    appId: "1:37371573725:web:ec22e8a57aa0d4d7f87234"
};

/**
 * 3. Menginisialisasi instance Firebase App menggunakan konfigurasi di atas
 */
const app = initializeApp(firebaseConfig);

/**
 * 4. Mengekspor objek app dan firebaseConfig agar dapat diakses oleh modul lain
 */
export { app, firebaseConfig };