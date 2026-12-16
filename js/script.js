// Mobile navigation
function toggleMenu() {
    const nav = document.getElementById('site-nav');
    const button = document.querySelector('.menu-btn');

    if (!nav || !button) return;

    const open = nav.classList.toggle('open');

    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    button.textContent = open ? 'Close' : 'Menu';
}

function closeMenu() {
    const nav = document.getElementById('site-nav');
    const button = document.querySelector('.menu-btn');

    if (!nav || !button) return;

    nav.classList.remove('open');

    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Open navigation');
    button.textContent = 'Menu';
}

// Initialise navigation
document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.menu-btn');
    const nav = document.getElementById('site-nav');

    if (button && nav) {
        button.addEventListener('click', toggleMenu);

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && nav.classList.contains('open')) {
                closeMenu();
                button.focus();
            }
        });
    }
});