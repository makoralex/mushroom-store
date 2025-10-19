let themeToggleButton = document.querySelector(".theme-toggle");
let body = document.body;

function updateThemeImages(isDark) {
    const logo = document.getElementById('logo-icon');
    const logoFooter = document.getElementById('logo-icon-footer');
    const basket = document.getElementById('basket-icon');
    
    if (isDark) {
        logo.src = 'img/logo-dark.png';
        logoFooter.src = 'img/logo-dark.png';
        basket.src = 'img/basket-dark.png';
    } else {
        logo.src = 'img/logo-light.png';
        logoFooter.src = 'img/logo-light.png';
        basket.src = 'img/basket-light.png';
    }
}

themeToggleButton.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        themeToggleButton.textContent = 'темная тема';
        updateThemeImages(false);
    } else {
        body.classList.add('dark-theme');
        themeToggleButton.textContent = 'светлая тема';
        updateThemeImages(true);
    }
});