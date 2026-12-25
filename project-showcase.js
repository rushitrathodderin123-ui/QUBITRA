
/* ==========================================
   QUBITRA DIGITAL PORTFOLIO
   PHASE 5 - STEP 01
   HOLOGRAPHIC PROJECT SHOWCASE
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const cards = document.querySelectorAll(".project-card");

    if (!cards.length) {
        console.warn("[QUBITRA] Project cards not found.");
        return;
    }

    const desktop = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* ======================================
       1. PROJECT THEMES
    ====================================== */

    const projectThemes = {
        aura: {
            glow: "rgba(56, 189, 248, 0.24)",
            accent: "#38bdf8"
        },

        nuron: {
            glow: "rgba(192, 132, 252, 0.25)",
            accent: "#c084fc"
        },

        "air-canvas": {
            glow: "rgba(45, 212, 191, 0.24)",
            accent: "#2dd4bf"
        }
    };

    /* ======================================
       2. INITIALIZE CARDS
    ====================================== */

    cards.forEach((card, index) => {
        const projectId = card.dataset.project;
        const theme = projectThemes[projectId];

        const artwork = card.querySelector(".project-art");

        if (!theme) {
            console.warn(
                `[QUBITRA] Unknown project: ${projectId}`
            );
            return;
        }

        card.style.setProperty(
            "--project-glow",
            theme.glow
        );

        card.style.setProperty(
            "--project-accent",
            theme.accent
        );

        card.dataset.showcaseReady = "true";

        card.setAttribute("tabindex", "0");

        card.setAttribute(
            "aria-label",
            `${projectId} project card. Press Enter to explore.`
        );

        if (artwork) {
            artwork.style.setProperty(
                "--project-accent",
                theme.accent
            );
        }

        console.log(
            `[QUBITRA] ${index + 1}: ${projectId.toUpperCase()} READY`
        );
    });

    /* ======================================
       3. HOLOGRAPHIC POINTER LIGHT
    ====================================== */

    if (desktop && !reducedMotion) {
        cards.forEach(card => {
            const artwork = card.querySelector(".project-art");

            let animationFrame = null;

            card.addEventListener("pointermove", event => {
                const rect = card.getBoundingClientRect();

                if (!rect.width || !rect.height) return;

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const percentX = (x / rect.width) * 100;
                const percentY = (y / rect.height) * 100;

                card.style.setProperty(
                    "--pointer-x",
                    `${percentX}%`
                );

                card.style.setProperty(
                    "--pointer-y",
                    `${percentY}%`
                );

                card.classList.add("is-active");

                if (!artwork) return;

                const normalizedX = (x / rect.width) - 0.5;
                const normalizedY = (y / rect.height) - 0.5;

                const depthX = normalizedX * 9;
                const depthY = normalizedY * 9;

                const rotateX = normalizedY * -5;
                const rotateY = normalizedX * 5;

                if (animationFrame) {
                    cancelAnimationFrame(animationFrame);
                }

                animationFrame = requestAnimationFrame(() => {
                    artwork.style.transform =
                        `translateZ(25px)
                         translate3d(${depthX}px, ${depthY}px, 0)
                         rotateX(${rotateX}deg)
                         rotateY(${rotateY}deg)`;
                });
            });

            card.addEventListener("pointerleave", () => {
                if (animationFrame) {
                    cancelAnimationFrame(animationFrame);
                    animationFrame = null;
                }

                card.style.setProperty("--pointer-x", "50%");
                card.style.setProperty("--pointer-y", "50%");

                card.classList.remove("is-active");

                if (artwork) {
                    artwork.style.transform = "";
                }
            });
        });
    }

    /* ======================================
       4. KEYBOARD ACCESSIBILITY
    ====================================== */

    cards.forEach(card => {
        card.addEventListener("keydown", event => {
            if (event.target !== card) return;

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();

                const detailsButton = card.querySelector(
                    ".project-details-btn"
                );

                if (detailsButton) {
                    detailsButton.click();
                }
            }
        });
    });

    /* ======================================
       5. INITIALIZATION
    ====================================== */

    console.log(
        "%c QUBITRA PROJECT SHOWCASE ",
        "background:#0b101a;color:#38bdf8;font-size:15px;padding:10px;"
    );

    console.log("Holographic lighting: ONLINE");
    console.log("Project depth effect: ONLINE");
    console.log("AURA theme: BLUE");
    console.log("NURON AI theme: PURPLE");
    console.log("AIR CANVAS theme: TEAL");
    console.log("Keyboard accessibility: ONLINE");
});
