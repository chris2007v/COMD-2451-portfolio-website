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

    const modal = document.createElement("div");
    modal.className = "lightbox-modal";
    modal.id = "gallery-lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML =
        '<div class="lightbox-dialog frosted-glass">' +
            '<button type="button" class="lightbox-close" id="lightbox-close-btn" aria-label="Close image preview">&times; Close</button>' +
            '<img src="" alt="" class="lightbox-img" id="lightbox-img">' +
            '<div class="lightbox-caption">' +
                '<h3 id="lightbox-title"></h3>' +
                '<p id="lightbox-desc"></p>' +
            '</div>' +
        '</div>';
    document.body.appendChild(modal);

    const dialog = modal.querySelector(".lightbox-dialog");
    const closeBtn = document.getElementById("lightbox-close-btn");
    const modalImg = document.getElementById("lightbox-img");
    const modalTitle = document.getElementById("lightbox-title");
    const modalDesc = document.getElementById("lightbox-desc");
    let lastFocused = null;

    if (dialog) {
        dialog.addEventListener("pointermove", function (event) {
            const rect = dialog.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width) * 100;
            const y = ((event.clientY - rect.top) / rect.height) * 100;
            dialog.style.setProperty("--frost-x", x.toFixed(1) + "%");
            dialog.style.setProperty("--frost-y", y.toFixed(1) + "%");
        });
    }

    function openLightboxFromLink(link) {
        const card = link.closest(".gallery-card");
        const thumb = link.querySelector("img") || (card ? card.querySelector("img") : null);
        const titleEl = card ? card.querySelector("h3") : null;
        const descEl = card ? card.querySelector("p") : null;
        const fullSrc = link.getAttribute("href") || (thumb ? thumb.getAttribute("src") : "");
        const fallbackSrc = thumb ? thumb.getAttribute("src") : "";

        lastFocused = link;
        modalImg.onerror = function () {
            if (fallbackSrc && modalImg.src !== new URL(fallbackSrc, window.location.href).href) {
                modalImg.src = fallbackSrc;
            }
        };
        modalImg.src = fullSrc;
        modalImg.alt = thumb ? thumb.alt : (titleEl ? titleEl.textContent : "Artwork preview");
        modalTitle.textContent = titleEl ? titleEl.textContent : "";
        modalDesc.textContent = descEl ? descEl.textContent : "";

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        closeBtn.focus();
    }

    function closeLightbox() {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        modalImg.src = "";
        if (lastFocused) {
            lastFocused.focus();
            lastFocused = null;
        }
    }

    document.addEventListener("click", function (event) {
        const link = event.target.closest(".gallery-card a");
        if (!link) return;
        event.preventDefault();
        openLightboxFromLink(link);
    }, true);

    closeBtn.addEventListener("click", closeLightbox);

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modal.classList.contains("is-open")) {
            closeLightbox();
        }
    });
})();
