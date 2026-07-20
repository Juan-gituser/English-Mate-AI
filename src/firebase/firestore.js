/**
 * @file firestore.js
 * @description Modul untuk menginisialisasi dan mengekspor instance Cloud Firestore.
 * Proyek: English Mate AI
 */

// 1. Mengimpor instance 'app' yang telah dikonfigurasi dari firebase-config.js
import { app } from './firebase-config.js';

// 2. Mengimpor fungsi getFirestore dari Firebase Firestore SDK melalui CDN resmi
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

/**
 * 3. Membuat instance Cloud Firestore menggunakan instance 'app'
 */
const db = getFirestore(app);

/**
 * 4. Mengekspor instance 'db' (Firestore) agar dapat diimpor oleh modul lain
 */
export { db };