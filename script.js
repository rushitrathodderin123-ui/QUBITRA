/* ==========================================
   QUBITRA DIGITAL EXPERIENCE
   PHASE 5 - STEP 02
   PROFESSIONAL CONTACT SYSTEM
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const desktop = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    const $$ = (selector, parent = document) =>
        [...parent.querySelectorAll(selector)];

    /* ======================================
       1. SCROLL PROGRESS
    ====================================== */

    const progress = document.createElement("div");
    progress.id = "scroll-progress";
    progress.setAttribute("aria-hidden", "true");

    progress.style.cssText = `
        position:fixed;
        top:0;
        left:0;
        width:0%;
        height:3px;
        background:linear-gradient(90deg,#38bdf8,#a78bfa);
        z-index:99999;
        box-shadow:0 0 12px #38bdf8;
        pointer-events:none;
    `;

    document.body.appendChild(progress);

    function updateProgress() {
        const total =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const value = total > 0
            ? (window.scrollY / total) * 100
            : 0;

        progress.style.width = `${value}%`;
    }

    /* ======================================
       2. CURSOR SPOTLIGHT
    ====================================== */

    if (desktop && !reducedMotion) {
        const spotlight = document.createElement("div");

        spotlight.setAttribute("aria-hidden", "true");

        spotlight.style.cssText = `
            position:fixed;
            width:300px;
            height:300px;
            border-radius:50%;
            pointer-events:none;
            z-index:0;
            transform:translate(-50%,-50%);
            background:radial-gradient(
                circle,
                rgba(56,189,248,0.10),
                transparent 70%
            );
            left:-500px;
            top:-500px;
        `;

        document.body.appendChild(spotlight);

        window.addEventListener("mousemove", event => {
            spotlight.style.left = `${event.clientX}px`;
            spotlight.style.top = `${event.clientY}px`;
        }, { passive: true });
    }

    /* ======================================
       3. SCROLL REVEAL
    ====================================== */

    const revealElements = $$([
        ".section-heading",
        ".about-grid",
        ".section-description",
        ".skill-card",
        ".projects-heading",
        ".project-card",
        ".contact-content"
    ].join(","));

    if (!reducedMotion && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach((element, index) => {
            element.style.opacity = "0";
            element.style.transform = "translateY(35px)";
            element.style.transition =
                `opacity .7s ease ${(index % 3) * .12}s,
                 transform .7s ease ${(index % 3) * .12}s`;

            revealObserver.observe(element);
        });

        const revealCSS = document.createElement("style");
        revealCSS.textContent = `
            .revealed {
                opacity:1 !important;
                transform:translateY(0) !important;
            }
        `;
        document.head.appendChild(revealCSS);
    } else {
        revealElements.forEach(element => {
            element.style.opacity = "1";
            element.style.transform = "none";
        });
    }

    /* ======================================
       4. INTERACTIVE ORB
    ====================================== */

    const heroVisual = $(".hero-visual");
    const orb = $(".orb-container");

    if (heroVisual && orb && desktop && !reducedMotion) {
        heroVisual.addEventListener("mousemove", event => {
            const rect = heroVisual.getBoundingClientRect();

            if (!rect.width || !rect.height) return;

            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            orb.style.marginLeft = `${(x - .5) * 22}px`;
            orb.style.marginTop = `${(y - .5) * 22}px`;
        });

        heroVisual.addEventListener("mouseleave", () => {
            orb.style.marginLeft = "0";
            orb.style.marginTop = "0";
        });
    }

    /* ======================================
       5. ACTIVE NAVIGATION
    ====================================== */

    const navLinks = $$(".nav-links a");
    const sections = $$("main section[id]");

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;

                    navLinks.forEach(link => {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            `#${entry.target.id}`
                        );
                    });
                });
            },
            { rootMargin: "-35% 0px -55% 0px" }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

    /* ======================================
       6. BACK TO TOP
    ====================================== */

    const topButton = document.createElement("button");
    topButton.type = "button";
    topButton.innerHTML = "↑";
    topButton.setAttribute("aria-label", "Back to top");

    topButton.style.cssText = `
        position:fixed;
        right:25px;
        bottom:25px;
        width:45px;
        height:45px;
        border-radius:50%;
        border:1px solid rgba(56,189,248,.5);
        background:#0b101a;
        color:#38bdf8;
        font-size:24px;
        cursor:pointer;
        z-index:1000;
        opacity:0;
        visibility:hidden;
        transition:.3s;
    `;

    document.body.appendChild(topButton);

    function updateTopButton() {
        const visible = window.scrollY > 400;
        topButton.style.opacity = visible ? "1" : "0";
        topButton.style.visibility = visible ? "visible" : "hidden";
    }

    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth"
        });
    });

    /* ======================================
       7. SHARED COMPONENT STYLES
    ====================================== */

    const advancedCSS = document.createElement("style");

    advancedCSS.textContent = `
        .menu-toggle {
            display:none;
            background:transparent;
            color:white;
            border:1px solid rgba(255,255,255,.2);
            border-radius:8px;
            padding:9px 13px;
            font-size:21px;
            cursor:pointer;
        }

        .project-details-btn {
            margin-top:20px;
            padding:10px 16px;
            border:1px solid rgba(56,189,248,.4);
            border-radius:25px;
            background:transparent;
            color:#38bdf8;
            cursor:pointer;
            font-size:11px;
            letter-spacing:.5px;
            transition:.3s;
        }

        .project-details-btn:hover {
            background:#38bdf8;
            color:#05070d;
            box-shadow:0 0 22px rgba(56,189,248,.25);
        }

        .project-details-btn:focus-visible,
        .menu-toggle:focus-visible,
        .modal-close:focus-visible,
        .case-nav-btn:focus-visible {
            outline:2px solid #38bdf8;
            outline-offset:4px;
        }

        .contact-form {
            max-width:650px;
            margin:0 auto 35px;
            display:grid;
            gap:18px;
            text-align:left;
        }

        .contact-form input,
        .contact-form textarea {
            width:100%;
            padding:15px 17px;
            background:#101827;
            color:white;
            border:1px solid rgba(255,255,255,.12);
            border-radius:10px;
            outline:none;
            font-family:inherit;
            font-size:14px;
            transition:.3s;
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
            border-color:#38bdf8;
            box-shadow:0 0 15px rgba(56,189,248,.12);
        }

        .contact-form input:disabled,
        .contact-form textarea:disabled {
            opacity:.65;
            cursor:not-allowed;
        }

        .contact-form textarea {
            min-height:130px;
            resize:vertical;
        }

        .contact-form button {
            border:0;
            cursor:pointer;
            font-family:inherit;
        }

        .contact-form button:disabled {
            opacity:.65;
            cursor:wait;
        }

        .form-status {
            font-size:12px;
            color:#38bdf8;
            text-align:center;
            min-height:20px;
            line-height:1.6;
        }

        .form-status.error {
            color:#fb7185;
        }

        .form-status.success {
            color:#4ade80;
        }

        .form-status.sending {
            color:#38bdf8;
        }

        .toast-message {
            position:fixed;
            bottom:25px;
            left:50%;
            transform:translate(-50%,20px);
            background:#101827;
            color:white;
            border:1px solid rgba(56,189,248,.4);
            border-radius:12px;
            padding:14px 22px;
            font-size:13px;
            z-index:20000;
            opacity:0;
            visibility:hidden;
            transition:.3s;
            text-align:center;
            width:max-content;
            max-width:90%;
        }

        .toast-message.show {
            opacity:1;
            visibility:visible;
            transform:translate(-50%,0);
        }

        @media(max-width:700px) {
            .navbar {
                position:absolute;
            }

            .menu-toggle {
                display:block;
                order:2;
                margin-left:auto;
            }

            .nav-links {
                display:none !important;
                position:absolute;
                top:100%;
                left:5%;
                width:90%;
                padding:22px;
                background:#0d1523;
                border:1px solid rgba(56,189,248,.2);
                border-radius:12px;
                flex-direction:column;
                align-items:center;
                gap:25px;
            }

            .nav-links.menu-open {
                display:flex !important;
            }

            .nav-contact {
                order:3;
            }
        }

        @media(prefers-reduced-motion:reduce) {
            .toast-message {
                transition:none !important;
            }
        }
    `;

    document.head.appendChild(advancedCSS);

    /* ======================================
       8. MOBILE NAVIGATION
    ====================================== */

    const navbar = $(".navbar");
    const nav = $(".nav-links");

    if (navbar && nav) {
        const menuButton = document.createElement("button");

        menuButton.type = "button";
        menuButton.className = "menu-toggle";
        menuButton.innerHTML = "☰";
        menuButton.setAttribute("aria-label", "Open navigation");
        menuButton.setAttribute("aria-expanded", "false");

        navbar.insertBefore(menuButton, nav);

        function closeMenu() {
            nav.classList.remove("menu-open");
            menuButton.innerHTML = "☰";
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation");
        }

        menuButton.addEventListener("click", () => {
            const opened = nav.classList.toggle("menu-open");

            menuButton.innerHTML = opened ? "✕" : "☰";
            menuButton.setAttribute("aria-expanded", String(opened));
            menuButton.setAttribute(
                "aria-label",
                opened ? "Close navigation" : "Open navigation"
            );
        });

        navLinks.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {
            if (!navbar.contains(event.target)) closeMenu();
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMenu();
        });
    }

    /* ======================================
       9. TOAST NOTIFICATIONS
    ====================================== */

    const toast = document.createElement("div");
    toast.className = "toast-message";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);

    let toastTimer;

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3500);
    }

    /* ======================================
       10. PROJECT CASE STUDY DATA
    ====================================== */

    const projectData = {
        aura: {
            number: "01",
            title: "PROJECT AURA",
            category: "ARTIFICIAL INTELLIGENCE",
            subtitle: "An AI-powered desktop and web experience.",
            overview:
                "PROJECT AURA is an experimental AI application focused on bringing an intelligent chat experience into a modern desktop and web interface. The development build explores AI integration, responsive interface design and more reliable request handling.",
            features: [
                "AI-powered chat interaction",
                "Desktop and browser-based interface concept",
                "Request retry and fallback handling",
                "Modern interface with a dedicated local development server"
            ],
            technologies: ["Python", "Gemini API", "HTML", "CSS", "JavaScript"],
            status: "ACTIVE DEVELOPMENT",
            accent: "#38bdf8",
            note: "This is a developing project. Features and integrations may change as development continues."
        },

        nuron: {
            number: "02",
            title: "NURON AI",
            category: "VOICE TECHNOLOGY",
            subtitle: "A personal voice assistant in development.",
            overview:
                "NURON AI is a Python-based voice assistant project exploring spoken interaction, speech responses and a modern desktop interface. Its planned direction includes a more capable desktop assistant experience.",
            features: [
                "Voice-based interaction experiments",
                "Speech output using text-to-speech services",
                "English and Hindi response modes",
                "Modern assistant interface concept"
            ],
            technologies: ["Python", "Speech Recognition", "Text-to-Speech", "AI APIs"],
            status: "ACTIVE DEVELOPMENT",
            accent: "#c084fc",
            note: "Some advanced desktop automation capabilities remain planned and should not be considered completed features."
        },

        "air-canvas": {
            number: "03",
            title: "AIR CANVAS",
            category: "COMPUTER VISION",
            subtitle: "Exploring gesture-based digital interaction.",
            overview:
                "AIR CANVAS is a computer-vision experiment that explores hand tracking and gesture-based drawing. It uses a camera-based interaction approach to make a digital canvas respond to hand movements.",
            features: [
                "Hand tracking experiments",
                "Gesture-based drawing interaction",
                "Interactive digital canvas",
                "Ongoing exploration of additional hand gestures"
            ],
            technologies: ["Python", "OpenCV", "MediaPipe", "NumPy"],
            status: "EXPERIMENTAL DEVELOPMENT",
            accent: "#2dd4bf",
            note: "The project is experimental. Additional gestures and interaction features are being explored."
        }
    };

    const projectCards = $$(".project-card");

    /* ======================================
       11. CREATE ADVANCED PROJECT MODAL
    ====================================== */

    const modal = document.createElement("div");

    modal.className = "modal-overlay";
    modal.id = "project-case-study";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-hidden", "true");
    modal.setAttribute("aria-labelledby", "case-title");

    modal.innerHTML = `
        <div class="modal-box case-study-box" tabindex="-1">

            <div class="case-topbar">
                <span class="case-brand">QUBITRA / PROJECT ARCHIVE</span>
                <button class="modal-close" type="button"
                    aria-label="Close project details">×</button>
            </div>

            <div class="case-hero">
                <span class="modal-category"></span>
                <span class="case-number"></span>
                <h2 class="modal-title" id="case-title"></h2>
                <p class="case-subtitle"></p>
            </div>

            <div class="case-divider"></div>

            <section class="case-section">
                <span class="case-eyebrow">01 / PROJECT OVERVIEW</span>
                <p class="modal-description"></p>
            </section>

            <section class="case-section">
                <span class="case-eyebrow">02 / KEY FEATURES</span>
                <ul class="case-feature-list"></ul>
            </section>

            <section class="case-section">
                <span class="case-eyebrow">03 / TECHNOLOGY STACK</span>
                <div class="case-tech-list"></div>
            </section>

            <div class="case-status-row">
                <span class="case-eyebrow">DEVELOPMENT STATUS</span>
                <span class="case-status"></span>
            </div>

            <p class="case-note"></p>

            <div class="case-navigation">
                <button class="case-nav-btn case-prev" type="button">
                    ← Previous
                </button>
                <span class="case-counter"></span>
                <button class="case-nav-btn case-next" type="button">
                    Next →
                </button>
            </div>

        </div>
    `;

    document.body.appendChild(modal);

    const modalClose = $(".modal-close", modal);
    const modalCategory = $(".modal-category", modal);
    const modalTitle = $(".modal-title", modal);
    const modalSubtitle = $(".case-subtitle", modal);
    const modalDescription = $(".modal-description", modal);
    const featureList = $(".case-feature-list", modal);
    const techList = $(".case-tech-list", modal);
    const caseNumber = $(".case-number", modal);
    const caseStatus = $(".case-status", modal);
    const caseNote = $(".case-note", modal);
    const caseCounter = $(".case-counter", modal);
    const previousButton = $(".case-prev", modal);
    const nextButton = $(".case-next", modal);

    const projectIds = projectCards
        .map(card => card.dataset.project)
        .filter(id => projectData[id]);

    let activeProjectIndex = 0;
    let previousFocus = null;

    function renderProject(projectId) {
        const data = projectData[projectId];
        if (!data) return;

        const index = projectIds.indexOf(projectId);
        activeProjectIndex = index >= 0 ? index : 0;

        modal.style.setProperty("--case-accent", data.accent);

        modalCategory.textContent = data.category;
        modalTitle.textContent = data.title;
        modalSubtitle.textContent = data.subtitle;
        modalDescription.textContent = data.overview;
        caseNumber.textContent = `PROJECT ${data.number}`;
        caseStatus.textContent = data.status;
        caseNote.textContent = data.note;
        caseCounter.textContent =
            `${String(activeProjectIndex + 1).padStart(2, "0")} / ${String(projectIds.length).padStart(2, "0")}`;

        featureList.replaceChildren();

        data.features.forEach(feature => {
            const item = document.createElement("li");
            item.textContent = feature;
            featureList.appendChild(item);
        });

        techList.replaceChildren();

        data.technologies.forEach(technology => {
            const tag = document.createElement("span");
            tag.className = "case-tech-tag";
            tag.textContent = technology;
            techList.appendChild(tag);
        });

        previousButton.disabled = projectIds.length < 2;
        nextButton.disabled = projectIds.length < 2;

        previousButton.style.opacity =
            projectIds.length < 2 ? ".4" : "1";

        nextButton.style.opacity =
            projectIds.length < 2 ? ".4" : "1";
    }

    function openModal(projectId, trigger) {
        if (!projectData[projectId]) return;

        previousFocus = trigger || document.activeElement;
        renderProject(projectId);

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-active");

        modalClose.focus();
    }

    function closeModal() {
        if (!modal.classList.contains("open")) return;

        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-active");

        if (previousFocus && typeof previousFocus.focus === "function") {
            previousFocus.focus();
        }
    }

    function changeProject(direction) {
        if (projectIds.length < 2) return;

        const nextIndex =
            (activeProjectIndex + direction + projectIds.length) %
            projectIds.length;

        renderProject(projectIds[nextIndex]);
        modalClose.focus();
    }

    modalClose.addEventListener("click", closeModal);

    modal.addEventListener("click", event => {
        if (event.target === modal) closeModal();
    });

    previousButton.addEventListener("click", () => {
        changeProject(-1);
    });

    nextButton.addEventListener("click", () => {
        changeProject(1);
    });

    document.addEventListener("keydown", event => {
        if (!modal.classList.contains("open")) return;

        if (event.key === "Escape") {
            event.preventDefault();
            closeModal();
            return;
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            changeProject(-1);
            return;
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            changeProject(1);
            return;
        }

        if (event.key === "Tab") {
            const focusable = $$(
                'button:not([disabled]), [tabindex="0"]',
                modal
            ).filter(element => element.offsetParent !== null);

            if (!focusable.length) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (
                !event.shiftKey &&
                document.activeElement === last
            ) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    /* ======================================
       12. CONNECT PROJECT CARDS
    ====================================== */

    projectCards.forEach(card => {
        const projectId = card.dataset.project;
        if (!projectData[projectId]) return;

        const info = $(".project-info", card);
        if (!info) return;

        let detailsButton = $(".project-details-btn", info);

        if (!detailsButton) {
            detailsButton = document.createElement("button");
            detailsButton.className = "project-details-btn";
            detailsButton.type = "button";
            detailsButton.textContent = "Explore Project ↗";
            info.appendChild(detailsButton);
        }

        detailsButton.type = "button";
        detailsButton.setAttribute(
            "aria-label",
            `Explore ${projectData[projectId].title} case study`
        );

        detailsButton.addEventListener("click", () => {
            openModal(projectId, detailsButton);
        });
    });

    /* ======================================
       13. PROFESSIONAL CONTACT FORM
    ====================================== */

    const contactContent = $(".contact-content");

    if (contactContent && !$(".contact-form", contactContent)) {
        const oldButton = $('a[href^="mailto:"]', contactContent);

        if (oldButton) oldButton.style.display = "none";

        const form = document.createElement("form");

        form.className = "contact-form";
        form.method = "POST";
        form.action = "https://formspree.io/f/xdezyzow";

        form.innerHTML = `
            <input
                type="text"
                name="name"
                placeholder="Your Name"
                autocomplete="name"
                required
                minlength="2"
                maxlength="100"
            >

            <input
                type="email"
                name="email"
                placeholder="Your Email Address"
                autocomplete="email"
                required
                maxlength="150"
            >

            <textarea
                name="message"
                placeholder="Tell me about your idea..."
                required
                minlength="10"
                maxlength="5000"
            ></textarea>

            <button type="submit" class="primary-btn">
                <span class="submit-button-text">Send Message ↗</span>
            </button>

            <p class="form-status" role="status" aria-live="polite"></p>
        `;

        contactContent.appendChild(form);

        const submitButton = $('button[type="submit"]', form);
        const buttonText = $(".submit-button-text", submitButton);
        const status = $(".form-status", form);

        function setFormStatus(message, type = "") {
            status.textContent = message;
            status.className = `form-status ${type}`.trim();
        }

        function setSubmitting(isSubmitting) {
            submitButton.disabled = isSubmitting;

            form.querySelectorAll("input, textarea").forEach(field => {
                field.disabled = isSubmitting;
            });

            buttonText.textContent = isSubmitting
                ? "Sending..."
                : "Send Message ↗";

            submitButton.setAttribute(
                "aria-busy",
                String(isSubmitting)
            );
        }

        form.addEventListener("submit", async event => {
            event.preventDefault();

            if (!form.reportValidity()) return;

            if (submitButton.disabled) return;

            const formData = new FormData(form);

            const name = String(
                formData.get("name") || ""
            ).trim();

            const email = String(
                formData.get("email") || ""
            ).trim();

            const message = String(
                formData.get("message") || ""
            ).trim();

            if (name.length < 2 || message.length < 10) {
                setFormStatus(
                    "Please enter a valid name and a message of at least 10 characters.",
                    "error"
                );
                return;
            }

            if (!email || !email.includes("@")) {
                setFormStatus(
                    "Please enter a valid email address.",
                    "error"
                );
                return;
            }

            formData.set("name", name);
            formData.set("email", email);
            formData.set("message", message);

            formData.set(
                "_subject",
                `New QUBITRA Portfolio Message from ${name}`
            );

            setSubmitting(true);

            setFormStatus(
                "Sending your message securely...",
                "sending"
            );

            try {
                const response = await fetch(form.action, {
                    method: "POST",
                    body: formData,
                    headers: {
                        "Accept": "application/json"
                    }
                });

                let result = {};

                try {
                    result = await response.json();
                } catch {
                    result = {};
                }

                if (response.ok) {
                    form.reset();

                    setFormStatus(
                        "Your message has been submitted successfully. Thank you for contacting QUBITRA!",
                        "success"
                    );

                    showToast("Message submitted successfully!");

                    console.log(
                        "QUBITRA Contact Form: Submission accepted."
                    );
                } else {
                    const serverMessage =
                        result.errors
                            ?.map(error => error.message)
                            .filter(Boolean)
                            .join(" ") ||
                        result.error ||
                        "The form service could not accept your message.";

                    setFormStatus(
                        `${serverMessage} Please try again.`,
                        "error"
                    );

                    showToast("Message could not be sent.");
                    console.error("Formspree response:", result);
                }

            } catch (error) {
                setFormStatus(
                    "Network error. Please check your internet connection and try again.",
                    "error"
                );

                showToast("Connection error. Please try again.");

                console.error(
                    "QUBITRA contact form error:",
                    error
                );

            } finally {
                setSubmitting(false);
            }
        });
    }

    /* ======================================
       14. EVENT LISTENERS & INIT
    ====================================== */

    window.addEventListener("scroll", updateProgress, {
        passive: true
    });

    window.addEventListener("scroll", updateTopButton, {
        passive: true
    });

    updateProgress();
    updateTopButton();

    console.log(
        "%c QUBITRA / PROFESSIONAL CONTACT SYSTEM ",
        "background:#0b101a;color:#38bdf8;font-size:15px;padding:10px;"
    );

    console.log("Project case studies: ONLINE");
    console.log("Project navigation: ONLINE");
    console.log("Keyboard accessibility: ONLINE");
    console.log("Formspree endpoint: CONFIGURED");
    console.log("Contact system: READY FOR TESTING");
});