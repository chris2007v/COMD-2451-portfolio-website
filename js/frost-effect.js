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

    const dropdowns = document.querySelectorAll(".nav-dropdown");
    dropdowns.forEach(function (dropdown) {
        const toggle = dropdown.querySelector(".nav-dropdown-toggle, > a");
        const menu = dropdown.querySelector(".nav-dropdown-menu");
        if (!toggle || !menu) return;

        let closeTimer = null;

        function setOpen(isOpen) {
            clearTimeout(closeTimer);
            if (isOpen) {
                dropdowns.forEach(function (other) {
                    if (other !== dropdown) {
                        const otherToggle = other.querySelector(".nav-dropdown-toggle, > a");
                        const otherMenu = other.querySelector(".nav-dropdown-menu");
                        other.classList.remove("is-open");
                        if (otherMenu) otherMenu.classList.remove("is-open");
                        if (otherToggle) otherToggle.setAttribute("aria-expanded", "false");
                    }
                });
                dropdown.classList.add("is-open");
                menu.classList.add("is-open");
                toggle.setAttribute("aria-expanded", "true");
            } else {
                dropdown.classList.remove("is-open");
                menu.classList.remove("is-open");
                toggle.setAttribute("aria-expanded", "false");
            }
        }

        dropdown.addEventListener("mouseenter", function () {
            setOpen(true);
        });

        dropdown.addEventListener("mouseleave", function () {
            closeTimer = setTimeout(function () {
                setOpen(false);
            }, 140);
        });

        dropdown.addEventListener("focusin", function () {
            setOpen(true);
        });

        dropdown.addEventListener("focusout", function (event) {
            if (!dropdown.contains(event.relatedTarget)) {
                setOpen(false);
            }
        });

        toggle.addEventListener("click", function (event) {
            const isTouchOrNarrow = window.matchMedia("(hover: none)").matches || window.innerWidth <= 600;
            if (isTouchOrNarrow && !dropdown.classList.contains("is-open")) {
                event.preventDefault();
                setOpen(true);
            }
        });
    });

    document.addEventListener("click", function (event) {
        if (!event.target.closest(".nav-dropdown")) {
            dropdowns.forEach(function (dropdown) {
                const toggle = dropdown.querySelector(".nav-dropdown-toggle, > a");
                const menu = dropdown.querySelector(".nav-dropdown-menu");
                dropdown.classList.remove("is-open");
                if (menu) menu.classList.remove("is-open");
                if (toggle) toggle.setAttribute("aria-expanded", "false");
            });
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            dropdowns.forEach(function (dropdown) {
                const toggle = dropdown.querySelector(".nav-dropdown-toggle, > a");
                const menu = dropdown.querySelector(".nav-dropdown-menu");
                dropdown.classList.remove("is-open");
                if (menu) menu.classList.remove("is-open");
                if (toggle) toggle.setAttribute("aria-expanded", "false");
            });
        }
    });
})();
