const splashScreen = document.querySelector('.splash');

if (splashScreen) {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    root.classList.add('splash-active');

    function dismissSplash() {
        if (splashScreen.classList.contains('is-dismissed')) {
            return;
        }

        splashScreen.classList.add('is-dismissed');
        let fallbackTimer;

        function finishDismissal() {
            splashScreen.classList.add('hidden');
            root.classList.remove('splash-active');
            splashScreen.removeEventListener('transitionend', onTransitionEnd);
            window.clearTimeout(fallbackTimer);
        }

        function onTransitionEnd(event) {
            if (event.target === splashScreen && event.propertyName === 'opacity') {
                finishDismissal();
            }
        }

        if (reducedMotion.matches) {
            finishDismissal();
            return;
        }

        splashScreen.addEventListener('transitionend', onTransitionEnd);
        fallbackTimer = window.setTimeout(finishDismissal, 650);
    }

    splashScreen.addEventListener('click', dismissSplash);
    splashScreen.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            dismissSplash();
        }
    });
}
