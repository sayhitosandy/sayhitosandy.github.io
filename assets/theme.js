(function () {
    var STORAGE_KEY = 'theme';
    var root = document.documentElement;
    var toggle = document.getElementById('theme-toggle');
    var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function getSavedTheme() {
        try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
    }

    function saveTheme(theme) {
        try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) {}
    }

    function applyTheme(theme) {
        var isDark = theme === 'dark';
        root.setAttribute('data-theme', theme);
        if (toggle) {
            toggle.setAttribute('aria-checked', String(isDark));
            toggle.title = isDark ? 'Switch to light theme' : 'Switch to dark theme';
        }
    }

    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

    if (toggle) {
        toggle.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            saveTheme(next);
        });
    }

    darkQuery.addEventListener('change', function (event) {
        if (!getSavedTheme()) {
            applyTheme(event.matches ? 'dark' : 'light');
        }
    });
})();
