// Light or dark: the player's choice if they made one; otherwise dark, the game's look.
// Runs in <head> before the page paints, so there's no flash of the wrong theme.
(function () {
    var KEY = 'thisclose.theme';
    var COLORS = { dark: '#120e2e', light: '#fbf7f0' };
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* storage blocked */ }

    function apply(theme) {
        document.documentElement.dataset.theme = theme;
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', COLORS[theme]);
    }

    apply(saved === 'light' ? 'light' : 'dark');

    window.ThisCloseTheme = {
        get: function () { return document.documentElement.dataset.theme; },
        set: function (theme) {
            try { localStorage.setItem(KEY, theme); } catch (e) { /* storage blocked */ }
            apply(theme);
            document.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
        },
    };

})();
