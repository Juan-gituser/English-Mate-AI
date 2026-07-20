export const Utils = {
    // Fungsi fetch file HTML untuk komponen agar modular
    fetchComponentHTML: async (path) => {
        try {
            const response = await fetch(path);
            if (!response.ok) throw new Error('Failed to load component');
            return await response.text();
        } catch (error) {
            console.error(error);
            return '';
        }
    },
    
    // Debounce helper
    debounce: (func, delay) => {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                func.apply(null, args);
            }, delay);
        };
    }
};