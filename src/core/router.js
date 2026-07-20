export function initRouter() {
    window.addEventListener('hashchange', handleRoute);
    handleRoute(); 
}

function handleRoute() {
    const hash = window.location.hash || '#/';
    const routerView = document.getElementById('router-view');
    
    if (routerView) {
        if (hash === '#/') {
            routerView.innerHTML = '<h1>Welcome to English Mate AI</h1><p>Foundation is ready.</p>';
        } else {
            routerView.innerHTML = '<h1>404 Not Found</h1>';
        }
    }
}