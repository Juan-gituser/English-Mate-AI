import { Storage } from './storage.js';
import { CONFIG } from './config.js';

const THEME_KEY = 'app_theme';

export function initTheme() {
    const savedTheme = Storage.get(THEME_KEY) || CONFIG.DEFAULT_THEME;
    applyTheme(savedTheme);
}

export function toggleTheme() {
    const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
}

function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
    Storage.set(THEME_KEY, theme);
}