// Read before CSS paints to prevent a theme flash.
try { document.documentElement.dataset.theme = localStorage.getItem('nt-theme') === 'light' ? 'light' : 'dark'; } catch (_) { document.documentElement.dataset.theme = 'dark'; }
// Go to page top on browser reload
const navEntry = performance.getEntriesByType("navigation")[0];

if (navEntry?.type === "reload") {
    history.scrollRestoration = "manual";

    if (location.hash) {
        history.replaceState(
            history.state,
            "",
            location.pathname + location.search
        );
    }

    window.addEventListener("pageshow", () => {
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                window.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: "instant"
                });

                history.scrollRestoration = "auto";
            });
        });
    }, { once: true });
}