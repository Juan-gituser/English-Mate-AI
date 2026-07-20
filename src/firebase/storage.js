/**
 * @file storage.js
 * @description Modul untuk menginisialisasi dan mengekspor instance Firebase Storage.
 * Proyek: English Mate AI
 */

// 1. Mengimpor instance 'app' yang telah dikonfigurasi dari firebase-config.js
import { app } from './firebase-config.js';

// 2. Mengimpor fungsi getStorage dari Firebase Storage SDK melalui CDN resmi
import { getStorage } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";

/**
 * 3. Membuat instance Firebase Storage menggunakan instance 'app'
 */
const storage = getStorage(app);

/**
 * 4. Mengekspor instance 'storage' agar dapat diimpor oleh modul lain
 */
export { storage };