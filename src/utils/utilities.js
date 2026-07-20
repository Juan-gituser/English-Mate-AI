export const Utils = {
    fetchComponentHTML: async (path) => {
        try {
            const response = await fetch(path);
            if (!response.ok) throw new Error('Gagal memuat komponen');
            return await response.text();
        } catch (error) {
            console.error(error);
            return '';
        }
    }
};