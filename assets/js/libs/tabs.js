import 'bootstrap/js/dist/tab';

// On paper every panel shows, below the name of its tab (assets/css/modules/_print.scss)
window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.tab-content > [role="tabpanel"][aria-labelledby]').forEach((panel) => {
        const tab = document.getElementById(panel.getAttribute('aria-labelledby'));
        if (tab) {
            panel.dataset.printTitle = tab.textContent.trim();
        }
    });
});
