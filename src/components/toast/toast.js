import { Utils } from '../../utils/utilities.js';

export async function initToast() {
    const html = await Utils.fetchComponentHTML('./src/components/toast/toast.html');
    const container = document.getElementById('toast-container');
    if (container) {
        container.innerHTML = html;
    }
}