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

        function setDropdownState(open) {
            clearTimeout(closeTimer);
            dropdown.classList.toggle("is-open", open);
            menu.classList.toggle("is-open", open);
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
        }

        dropdown.addEventListener("pointerenter", function () {
            setDropdownState(true);
        });

        dropdown.addEventListener("pointerleave", function () {
            closeTimer = setTimeout(function () {
                setDropdownState(false);
            }, 140);
        });

        dropdown.addEventListener("focusin", function () {
            setDropdownState(true);
        });

        dropdown.addEventListener("focusout", function (event) {
            if (!dropdown.contains(event.relatedTarget)) {
                setDropdownState(false);
            }
        });

        toggle.addEventListener("click", function (event) {
            const isTouchDevice = window.matchMedia("(hover: none)").matches;
            if (isTouchDevice && !dropdown.classList.contains("is-open")) {
                event.preventDefault();
                setDropdownState(true);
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
