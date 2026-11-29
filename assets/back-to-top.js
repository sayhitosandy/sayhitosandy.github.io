(function () {
    var button = document.getElementById('back-to-top');
    if (!button) return;

    var SCROLL_THRESHOLD = 300;

    function updateVisibility() {
        button.classList.toggle('is-visible', window.scrollY > SCROLL_THRESHOLD);
    }

    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();

    button.addEventListener('click', function () {
        var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
})();
