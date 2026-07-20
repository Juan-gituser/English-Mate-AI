export const Storage = {
    set: (key, value) => {
        try {
            const stringValue = JSON.stringify(value);
            localStorage.setItem(key, stringValue);
        } catch (error) {
            console.error('Storage Set Error:', error);
        }
    },
    get: (key) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('Storage Get Error:', error);
            return null;
        }
    },
    remove: (key) => {
        localStorage.removeItem(key);
    }
};