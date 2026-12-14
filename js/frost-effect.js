(function () {
    const glassPanels = document.querySelectorAll(".gallery-card, .hero-banner, .resume-panel, .contact-wrap, .focus-band, .lightbox-dialog");
    if (glassPanels.length) {
        glassPanels.forEach(function (panel) {
            panel.classList.add("frosted-glass");

            panel.addEventListener("pointermove", function (event) {
                const rect = panel.getBoundingClientRect();
                const x = ((event.clientX - rect.left) / rect.width) * 100;
                const y = ((event.clientY - rect.top) / rect.height) * 100;
                panel.style.setProperty("--frost-x", x.toFixed(1) + "%");
                panel.style.setProperty("--frost-y", y.toFixed(1) + "%");
            });

            panel.addEventListener("pointerleave", function () {
                panel.style.setProperty("--frost-x", "50%");
                panel.style.setProperty("--frost-y", "50%");
            });
        });

        let scrollTimer;
        window.addEventListener("scroll", function () {
            glassPanels.forEach(function (panel) {
                panel.classList.add("is-frosted-heavy");
            });

            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(function () {
                glassPanels.forEach(function (panel) {
                    panel.classList.remove("is-frosted-heavy");
                });
            }, 180);
        }, { passive: true });
    }

    const toggleBtn = document.getElementById("nav-toggle-btn");
    const navList = document.getElementById("primary-nav-list");
    if (toggleBtn && navList) {
        toggleBtn.addEventListener("click", function () {
            const isOpen = navList.classList.toggle("is-open");
            toggleBtn.setAttribute("aria-expanded", String(isOpen));
        });
    }
})();
