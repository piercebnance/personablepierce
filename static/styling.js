var splashScreen = document.querySelector('.splash');
document.documentElement.classList.add('splash-active');

splashScreen.addEventListener('click', () => {
    splashScreen.style.opacity = 0;
    setTimeout(() => {
        splashScreen.classList.add('hidden');
        document.body.classList.remove('splash-active');
        document.documentElement.classList.remove('splash-active');
    }, 610)
})