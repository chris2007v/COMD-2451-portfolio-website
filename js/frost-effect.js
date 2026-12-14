body.site-body,
body.site-body *:not(.fa) {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-weight: bold;
}

.fa {
    font-family: "FontAwesome", FontAwesome !important;
    font-weight: normal !important;
    font-style: normal !important;
}

body.site-body {
    background-color: #faf5f8;
    background-image:
        radial-gradient(circle at 12% 14%, rgba(255, 0, 108, 0.24), transparent 36%),
        radial-gradient(circle at 86% 24%, rgba(255, 0, 108, 0.18), transparent 40%),
        radial-gradient(circle at 48% 78%, rgba(255, 0, 108, 0.14), transparent 45%);
    color: #141113;
    margin: 0;
    line-height: 1.65;
    overflow-x: hidden;
}

.site-header {
    position: relative;
    z-index: 300;
    overflow: visible !important;
    background: rgba(255, 255, 255, 0.72);
    backdrop-filter: blur(18px) saturate(160%);
    -webkit-backdrop-filter: blur(18px) saturate(160%);
    border: none;
    box-shadow: 0 8px 24px rgba(255, 0, 108, 0.12);
    padding: 24px 32px;
}

.site-header h1 {
    margin: 0 0 12px 0;
    text-transform: none;
    letter-spacing: 0.5px;
    color: #141113;
}

.nav-toggle {
    display: none;
}

.site-nav {
    position: relative;
    z-index: 300;
    overflow: visible !important;
}

.site-nav ul,
.site-nav ul li {
    list-style: none !important;
    margin: 0;
    padding: 0;
}

.site-nav > ul {
    display: flex !important;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    overflow: visible !important;
}

.site-nav li {
    display: inline-block;
}

.site-nav li.dropdown {
    position: relative;
    display: inline-block;
}

.site-nav li.dropdown .dropdown-content {
    display: none !important;
    position: absolute;
    top: calc(100% + 6px);
    left: 0;
    min-width: 190px;
    padding: 8px;
    border-radius: 12px;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.78), rgba(255, 255, 255, 0.52));
    backdrop-filter: blur(22px) saturate(165%);
    -webkit-backdrop-filter: blur(22px) saturate(165%);
    border: 1.5px solid rgba(255, 0, 108, 0.35);
    box-shadow: 0 14px 30px rgba(20, 17, 19, 0.16);
    flex-direction: column;
    gap: 6px;
    z-index: 9999;
}

.site-nav li.dropdown:hover .dropdown-content,
.site-nav li.dropdown:focus-within .dropdown-content {
    display: flex !important;
}

.site-nav li.dropdown .dropdown-content a {
    display: block;
    width: 100%;
    box-sizing: border-box;
    text-align: left;
}

.site-nav a,
.site-main a.hero-cta,
.hero-cta,
.gallery-filter-btn,
.nav-toggle {
    display: inline-block;
    padding: 8px 16px;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.76), rgba(255, 255, 255, 0.44));
    backdrop-filter: blur(18px) saturate(160%);
    -webkit-backdrop-filter: blur(18px) saturate(160%);
    border: 1.5px solid rgba(255, 0, 108, 0.45);
    border-radius: 10px;
    box-shadow:
        inset 0 1px 1px rgba(255, 255, 255, 0.9),
        0 8px 20px rgba(255, 0, 108, 0.14);
    color: #ff006c !important;
    text-decoration: none;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.nav-toggle {
    display: none;
}

.site-nav a:hover,
.site-main a.hero-cta:hover,
.hero-cta:hover,
.gallery-filter-btn:hover,
.gallery-filter-btn.is-active,
.site-nav li.dropdown:hover .dropbtn,
.nav-toggle:hover {
    background: #ff006c !important;
    color: #ffffff !important;
    text-decoration: none;
    transform: translateY(-2px);
}

.site-nav li.dropdown .dropdown-content a:hover {
    transform: none;
}

@media (max-width: 600px) {
    .nav-toggle {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-bottom: 10px;
    }

    .site-nav ul#primary-nav-list {
        display: none !important;
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
    }

    .site-nav ul#primary-nav-list.is-open {
        display: flex !important;
    }

    .site-nav li.dropdown .dropdown-content {
        position: static;
        margin-top: 6px;
        min-width: 170px;
    }
}

.site-main {
    max-width: 100% !important;
    padding: 0 24px;
}

.site-main a.hero-cta,
.hero-cta {
    margin-top: 8px;
}

.hero-banner,
.gallery-card,
.resume-panel,
.focus-band {
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.74), rgba(255, 255, 255, 0.42));
    backdrop-filter: blur(18px) saturate(160%);
    -webkit-backdrop-filter: blur(18px) saturate(160%);
    border: 1.5px solid rgba(255, 255, 255, 0.85);
    border-radius: 12px;
    box-shadow:
        inset 0 1px 1px rgba(255, 255, 255, 0.9),
        0 12px 30px rgba(20, 17, 19, 0.10);
    color: #141113;
    overflow: hidden;
}

.hero-banner h2,
.hero-banner p,
.gallery-card p,
.focus-band p {
    color: #141113;
}

.site-main a:not(.hero-cta) {
    color: #ff006c;
    text-decoration: none;
}

.site-main a:not(.hero-cta):hover {
    color: #141113;
    text-decoration: underline;
}

a:focus-visible,
button:focus-visible {
    outline: 3px solid #ff006c;
    outline-offset: 3px;
}

.gallery-subbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-top: 10px;
    padding: 10px 14px;
    border-radius: 12px;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.74), rgba(255, 255, 255, 0.42));
    backdrop-filter: blur(18px) saturate(160%);
    -webkit-backdrop-filter: blur(18px) saturate(160%);
    border: 1.5px solid rgba(255, 255, 255, 0.85);
    box-shadow: 0 8px 22px rgba(20, 17, 19, 0.08);
}

.frosted-glass {
    position: relative;
    --frost-x: 50%;
    --frost-y: 50%;
    --frost-blur: 18px;
    background:
        radial-gradient(
            circle at var(--frost-x) var(--frost-y),
            rgba(255, 255, 255, 0.76),
            rgba(255, 255, 255, 0.38) 48%,
            rgba(255, 0, 108, 0.10) 100%
        );
    backdrop-filter: blur(var(--frost-blur)) saturate(160%) contrast(105%);
    -webkit-backdrop-filter: blur(var(--frost-blur)) saturate(160%) contrast(105%);
    border: 1.5px solid rgba(255, 255, 255, 0.85);
    box-shadow:
        inset 0 1px 1px rgba(255, 255, 255, 0.9),
        0 12px 32px rgba(20, 17, 19, 0.12);
    transition: backdrop-filter 0.25s ease, -webkit-backdrop-filter 0.25s ease;
}

.frosted-glass.is-frosted-heavy {
    --frost-blur: 24px;
}

.hero-banner.frosted-glass {
    --frost-blur: 12px;
}

.focus-band .w3-row-padding {
    display: flex;
    flex-wrap: wrap;
    width: auto;
    margin-left: 0;
    min-height: 0;
    overflow: visible;
    padding: 0;
}

.focus-band .w3-row-padding > .w3-col {
    flex: initial;
    width: auto;
    max-width: none;
    transform: none;
}

.focus-band .w3-row-padding > .w3-col + .w3-col {
    margin-left: 0;
}

.site-main > section.w3-row-padding {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: stretch;
    width: 100vw;
    margin-left: calc(50% - 50vw);
    min-height: 72vh;
    overflow-x: auto;
    overflow-y: visible;
    padding: 20px 40px 36px 24px;
    scroll-snap-type: x proximity;
}

.site-main > section.w3-row-padding > .w3-col {
    flex: 0 0 78vw;
    width: 78vw;
    max-width: 78vw;
    display: flex;
    scroll-snap-align: start;
    position: relative;
    transition: transform 0.25s ease, z-index 0s;
}

@media (min-width: 601px) {
    .site-main > section.w3-row-padding > .w3-col {
        flex: 0 0 560px;
        width: 560px;
        max-width: 560px;
    }
}

.site-main > section.w3-row-padding > .w3-col + .w3-col {
    margin-left: -72px;
}

.site-main > section.w3-row-padding > .w3-col:hover,
.site-main > section.w3-row-padding > .w3-col:focus-within {
    z-index: 20;
    transform: translateY(-6px);
}

.gallery-card {
    position: relative;
    overflow: hidden;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
}

.gallery-card > a,
.gallery-card > .gallery-trigger {
    display: block;
    width: 100%;
    aspect-ratio: 1 / 1;
    overflow: hidden;
    flex: 0 0 auto;
    background-color: rgba(255, 0, 108, 0.06);
}

.gallery-card > .w3-container {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    padding: 16px 22px 24px;
}

.gallery-card h3,
.resume-panel h2,
.focus-band h3 {
    color: #ff006c;
    letter-spacing: 0.5px;
    margin-top: 4px;
    font-size: 1.5rem;
}

.gallery-card p,
.focus-band p {
    color: #141113;
    font-size: 1.05rem;
}

.gallery-img {
    width: 100%;
    height: 100%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
    display: block;
    filter: blur(12px);
    transform: scale(1.08);
    transition: filter 0.25s ease, transform 0.25s ease;
}

.gallery-card:hover .gallery-img,
.gallery-card a:focus-visible .gallery-img,
.gallery-card .gallery-trigger:focus-visible .gallery-img {
    filter: blur(0);
    transform: scale(1.04);
}

.lightbox-modal,
#inline-lightbox {
    position: fixed;
    inset: 0;
    z-index: 99999;
    display: none;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background:
        radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.42), rgba(255, 0, 108, 0.14) 55%, rgba(20, 17, 19, 0.35) 100%);
    backdrop-filter: blur(22px) saturate(165%) brightness(1.06);
    -webkit-backdrop-filter: blur(22px) saturate(165%) brightness(1.06);
}

.lightbox-modal.is-open,
#inline-lightbox.is-open {
    display: flex;
}

.lightbox-dialog,
#inline-lightbox-box {
    position: relative;
    width: 94vw;
    max-width: 1180px;
    max-height: 94vh;
    overflow-y: auto;
    padding: 22px 28px 28px;
    border-radius: 18px;
    background:
        linear-gradient(145deg, rgba(255, 255, 255, 0.78), rgba(255, 255, 255, 0.46));
    backdrop-filter: blur(26px) saturate(170%);
    -webkit-backdrop-filter: blur(26px) saturate(170%);
    border: 1.5px solid rgba(255, 255, 255, 0.85);
    box-shadow:
        inset 0 1px 2px rgba(255, 255, 255, 0.95),
        0 20px 55px rgba(20, 17, 19, 0.18);
    box-sizing: border-box;
    text-align: center;
}

.lightbox-close,
#inline-lightbox-close {
    position: sticky;
    top: 0;
    float: right;
    padding: 8px 16px;
    border-radius: 12px;
    border: 1.5px solid rgba(255, 0, 108, 0.45);
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.76), rgba(255, 255, 255, 0.44));
    backdrop-filter: blur(18px) saturate(160%);
    -webkit-backdrop-filter: blur(18px) saturate(160%);
    box-shadow:
        inset 0 1px 1px rgba(255, 255, 255, 0.9),
        0 8px 20px rgba(255, 0, 108, 0.14);
    color: #ff006c;
    font-weight: bold;
    font-size: 1rem;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.lightbox-close:hover,
#inline-lightbox-close:hover {
    background: #ff006c;
    color: #ffffff;
    transform: translateY(-1px);
}

.lightbox-img,
#inline-lightbox-img {
    display: block;
    width: auto;
    max-width: 100%;
    max-height: 76vh;
    margin: 12px auto 18px;
    border-radius: 12px;
    object-fit: contain;
    box-shadow: 0 14px 36px rgba(20, 17, 19, 0.16);
}

.lightbox-caption,
.lightbox-caption h3,
.lightbox-caption p,
#inline-lightbox-title,
#inline-lightbox-desc {
    text-align: center;
}

.lightbox-caption h3,
#inline-lightbox-title {
    margin: 0 0 6px;
    color: #ff006c;
    font-size: 1.5rem;
}

.lightbox-caption p,
#inline-lightbox-desc {
    margin: 0 auto;
    max-width: 70ch;
    color: #141113;
    font-size: 1.05rem;
}

.accent-text {
    color: #ff006c;
}

.accent-tag {
    background-color: #ff006c;
    color: #ffffff;
}

.divider-line {
    border-color: rgba(255, 0, 108, 0.22);
}

.site-footer {
    background-color: rgba(255, 255, 255, 0.86);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-top: none;
    color: #3a3237;
    font-size: 0.95rem;
}
