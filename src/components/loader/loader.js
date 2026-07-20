import { Utils } from '../../utils/utilities.js';

export async function initLoader() {
    const html = await Utils.fetchComponentHTML('./src/components/loader/loader.html');
    const container = document.getElementById('loader-container');
    if (container) {
        container.innerHTML = html;
    }
}