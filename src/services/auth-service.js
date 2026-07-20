/**
 * @file auth-service.js
 * @description Layanan manajemen Authentication menggunakan Firebase Modular SDK.
 * Proyek: English Mate AI
 */

import { app } from '../firebase/index.js';
import { 
    getAuth,
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    signOut, 
    sendPasswordResetEmail, 
    GoogleAuthProvider, 
    signInWithPopup 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// Inisialisasi instance Auth menggunakan app dari pusat ekspor
const auth = getAuth(app);

export class AuthService {
    /**
     * Melakukan login pengguna dengan email dan password.
     * @param {string} email - Alamat email pengguna
     * @param {string} password - Kata sandi pengguna
     * @returns {Promise<Object>} Objek user Firebase yang berhasil login
     */
    static async login(email, password) {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            return userCredential.user;
        } catch (error) {
            console.error("Gagal melakukan login:", error.message);
            throw error;
        }
    }

    /**
     * Mendaftarkan pengguna baru dengan email dan password.
     * @param {string} email - Alamat email pengguna baru
     * @param {string} password - Kata sandi minimal 8 karakter
     * @returns {Promise<Object>} Objek user Firebase yang baru terdaftar
     */
    static async register(email, password) {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            return userCredential.user;
        } catch (error) {
            console.error("Gagal melakukan registrasi:", error.message);
            throw error;
        }
    }

    /**
     * Melakukan logout (keluar) untuk pengguna yang sedang aktif.
     * @returns {Promise<void>}
     */
    static async logout() {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Gagal melakukan logout:", error.message);
            throw error;
        }
    }

    /**
     * Mengirimkan email instruksi reset password.
     * @param {string} email - Alamat email tujuan reset password
     * @returns {Promise<void>}
     */
    static async forgotPassword(email) {
        try {
            await sendPasswordResetEmail(auth, email);
        } catch (error) {
            console.error("Gagal mengirim email reset password:", error.message);
            throw error;
        }
    }

    /**
     * Melakukan login menggunakan akun Google via Pop-up.
     * @returns {Promise<Object>} Objek user Firebase dari Google
     */
    static async loginWithGoogle() {
        try {
            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);
            return result.user;
        } catch (error) {
            console.error("Gagal login dengan Google:", error.message);
            throw error;
        }
    }

    /**
     * Mendapatkan data user yang sedang aktif saat ini.
     * @returns {Object|null} Objek user aktif atau null jika belum login
     */
    static getCurrentUser() {
        return auth.currentUser;
    }

    /**
     * Memeriksa status autentikasi pengguna saat ini.
     * @returns {boolean} True jika terautentikasi, false jika tidak
     */
    static isAuthenticated() {
        return auth.currentUser !== null;
    }
}