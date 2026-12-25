
/* =========================================
   PHASE 4 - STEP 04
   QUBITRA BRAND INTERACTION SYSTEM
========================================= */

(() => {
    "use strict";

    const initPremiumPolish = () => {
        const body = document.body;

        if (!body) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const supportsFinePointer = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        );

        const navbar = document.querySelector(".navbar");
        const brandLogos = document.querySelectorAll(".brand-logo");

        // Smooth page entrance
        requestAnimationFrame(() => {
            body.classList.add("premium-ready");
        });

        // =====================================
        // QUBITRA LOGO INTERACTIONS
        // =====================================

        brandLogos.forEach((logo) => {
            const mark = logo.querySelector(".brand-logo__mark");

            if (!mark) return;

            if (reducedMotion.matches) return;

            // Mouse hover energy effect
            logo.addEventListener("pointerenter", () => {
                logo.classList.add("is-hovered");
            });

            logo.addEventListener("pointerleave", () => {
                logo.classList.remove("is-hovered");

                mark.style.transform =
                    "rotateX(0deg) rotateY(0deg)";
            });

            // Desktop 3D mouse tilt
            if (supportsFinePointer.matches) {
                logo.addEventListener("pointermove", (event) => {
                    const rect = logo.getBoundingClientRect();

                    const x = event.clientX - rect.left;
                    const y = event.clientY - rect.top;

                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;

                    const rotateY =
                        ((x - centerX) / centerX) * 13;

                    const rotateX =
                        ((centerY - y) / centerY) * 13;

                    mark.style.transform =
                        `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
                });
            }

            // Keyboard focus effect
            logo.addEventListener("focus", () => {
                logo.classList.add("is-hovered");
            });

            logo.addEventListener("blur", () => {
                logo.classList.remove("is-hovered");
                mark.style.transform =
                    "rotateX(0deg) rotateY(0deg)";
            });
        });

        // =====================================
        // HEADER SCROLL REFINEMENT
        // =====================================

        if (navbar) {
            let scrollFrame = null;

            const updateHeader = () => {
                const shouldCompact = window.scrollY > 35;

                navbar.classList.toggle(
                    "brand-scrolled",
                    shouldCompact
                );

                scrollFrame = null;
            };

            window.addEventListener("scroll", () => {
                if (scrollFrame !== null) return;

                scrollFrame = requestAnimationFrame(updateHeader);
            }, { passive: true });

            updateHeader();
        }

        // =====================================
        // AMBIENT MOUSE LIGHTING
        // =====================================

        if (!supportsFinePointer.matches || reducedMotion.matches) {
            return;
        }

        let animationFrame = null;

        document.addEventListener("pointermove", (event) => {
            if (animationFrame !== null) {
                cancelAnimationFrame(animationFrame);
            }

            animationFrame = requestAnimationFrame(() => {
                document.documentElement.style.setProperty(
                    "--premium-pointer-x",
                    `${event.clientX}px`
                );

                document.documentElement.style.setProperty(
                    "--premium-pointer-y",
                    `${event.clientY}px`
                );

                animationFrame = null;
            });
        }, { passive: true });

        // Stop unnecessary animation work when hidden
        document.addEventListener("visibilitychange", () => {
            if (document.hidden && animationFrame !== null) {
                cancelAnimationFrame(animationFrame);
                animationFrame = null;
            }
        });
    };

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initPremiumPolish,
            { once: true }
        );
    } else {
        initPremiumPolish();
    }

})();
