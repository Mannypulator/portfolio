import { browser } from '$app/environment';

function createTheme() {
    // Initialise from localStorage or system preference
    const stored = browser ? localStorage.getItem('theme') : null;
    const prefersDark = browser ? window.matchMedia('(prefers-color-scheme: dark)').matches : false;
    const initial = stored ? stored === 'dark' : prefersDark;

    let dark = $state(initial);

    function apply(isDark: boolean) {
        if (!browser) return;
        document.documentElement.classList.toggle('dark', isDark);
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    }

    // Apply on first run
    if (browser) apply(initial);

    return {
        get dark() { return dark; },
        toggle() {
            dark = !dark;
            apply(dark);
        }
    };
}

export const theme = createTheme();
