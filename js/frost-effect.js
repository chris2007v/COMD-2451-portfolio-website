(function () {
    const glassPanels = document.querySelectorAll(".gallery-card, .hero-banner, .resume-panel, .contact-wrap, .focus-band");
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
})();
