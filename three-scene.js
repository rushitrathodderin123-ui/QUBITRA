
/* ==========================================
   QUBITRA — DIGITAL UNIVERSE
   PHASE 5 - STEP 03
   PERFORMANCE OPTIMIZED 3D ENGINE
   CLOCK INITIALIZATION FIXED
========================================== */

(() => {
    "use strict";

    /* ======================================
       1. INITIAL SETUP
    ====================================== */

    const stage = document.getElementById("three-stage");
    const loading = document.getElementById("three-loading");

    if (!stage || typeof THREE === "undefined") {
        console.error("QUBITRA: Three.js could not be initialized.");

        if (loading) {
            loading.textContent = "3D LIBRARY NOT AVAILABLE";
        }

        return;
    }

    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    const hasFinePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const isLowPower = isMobile || reducedMotion;

    const particleCount = isMobile ? 1000 : 2400;
    const starCount = isMobile ? 180 : 500;
    const pixelRatioLimit = isMobile ? 1.15 : 1.5;

    let running = false;
    let animationFrame = null;
    let destroyed = false;

    /* ======================================
       2. SCENE AND CAMERA
    ====================================== */

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        45,
        1,
        0.1,
        1000
    );

    const baseCameraZ = isMobile ? 8 : 7;

    camera.position.set(0, 0, baseCameraZ);

    const universe = new THREE.Group();

    scene.add(universe);

    /* ======================================
       3. RENDERER
    ====================================== */

    const renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance"
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, pixelRatioLimit)
    );

    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.setClearColor(0x000000, 0);

    stage.appendChild(renderer.domElement);

    /* ======================================
       4. PARTICLE SPHERE
    ====================================== */

    const positions = new Float32Array(particleCount * 3);
    const basePositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const baseColors = new Float32Array(particleCount * 3);
    const burstVelocities = new Float32Array(particleCount * 3);

    const colorBlue = new THREE.Color(0x38bdf8);
    const colorPurple = new THREE.Color(0xa78bfa);
    const colorWhite = new THREE.Color(0xffffff);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < particleCount; i++) {

        const y = 1 - (i / (particleCount - 1)) * 2;
        const radius = Math.sqrt(1 - y * y);
        const theta = goldenAngle * i;

        const x = Math.cos(theta) * radius;
        const z = Math.sin(theta) * radius;

        const sphereRadius = 1.65;

        const px = x * sphereRadius;
        const py = y * sphereRadius;
        const pz = z * sphereRadius;

        const index = i * 3;

        positions[index] = px;
        positions[index + 1] = py;
        positions[index + 2] = pz;

        basePositions[index] = px;
        basePositions[index + 1] = py;
        basePositions[index + 2] = pz;

        const mix = (y + 1) / 2;

        const particleColor = colorBlue.clone();

        if (mix > 0.5) {
            particleColor.lerp(
                colorPurple,
                (mix - 0.5) * 1.5
            );
        } else {
            particleColor.lerp(
                colorWhite,
                (0.5 - mix) * 0.35
            );
        }

        colors[index] = particleColor.r;
        colors[index + 1] = particleColor.g;
        colors[index + 2] = particleColor.b;

        baseColors[index] = particleColor.r;
        baseColors[index + 1] = particleColor.g;
        baseColors[index + 2] = particleColor.b;
    }

    const geometry = new THREE.BufferGeometry();

    const positionAttribute = new THREE.BufferAttribute(
        positions,
        3
    );

    const colorAttribute = new THREE.BufferAttribute(
        colors,
        3
    );

    positionAttribute.setUsage(THREE.DynamicDrawUsage);
    colorAttribute.setUsage(THREE.DynamicDrawUsage);

    geometry.setAttribute("position", positionAttribute);
    geometry.setAttribute("color", colorAttribute);

    const material = new THREE.PointsMaterial({
        size: isMobile ? 0.034 : 0.025,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true
    });

    const particleSphere = new THREE.Points(
        geometry,
        material
    );

    universe.add(particleSphere);

    /* ======================================
       5. INNER ENERGY CORE
    ====================================== */

    const coreGeometry = new THREE.SphereGeometry(
        0.85,
        isLowPower ? 32 : 48,
        isLowPower ? 32 : 48
    );

    const coreMaterial = new THREE.MeshBasicMaterial({
        color: 0x123c78,
        transparent: true,
        opacity: 0.10,
        wireframe: true
    });

    const core = new THREE.Mesh(
        coreGeometry,
        coreMaterial
    );

    universe.add(core);

    /* ======================================
       6. ORBIT RINGS
    ====================================== */

    const rings = [];

    const ringSettings = [
        {
            radius: 2.05,
            color: 0x38bdf8,
            rotationX: 1.1,
            rotationY: 0.3
        },
        {
            radius: 2.2,
            color: 0xa78bfa,
            rotationX: 0.3,
            rotationY: 1.1
        }
    ];

    ringSettings.forEach(settings => {

        const ringGeometry = new THREE.TorusGeometry(
            settings.radius,
            0.006,
            8,
            isLowPower ? 100 : 160
        );

        const ringMaterial = new THREE.MeshBasicMaterial({
            color: settings.color,
            transparent: true,
            opacity: 0.45
        });

        const ring = new THREE.Mesh(
            ringGeometry,
            ringMaterial
        );

        ring.rotation.x = settings.rotationX;
        ring.rotation.y = settings.rotationY;

        universe.add(ring);

        rings.push(ring);
    });

    /* ======================================
       7. BACKGROUND STARS
    ====================================== */

    const starPositions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {

        const index = i * 3;

        starPositions[index] =
            (Math.random() - 0.5) * 15;

        starPositions[index + 1] =
            (Math.random() - 0.5) * 15;

        starPositions[index + 2] =
            (Math.random() - 0.5) * 10 - 2;
    }

    const starGeometry = new THREE.BufferGeometry();

    starGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(starPositions, 3)
    );

    const starMaterial = new THREE.PointsMaterial({
        color: 0x8abfff,
        size: 0.012,
        transparent: true,
        opacity: 0.6
    });

    const stars = new THREE.Points(
        starGeometry,
        starMaterial
    );

    scene.add(stars);

    /* ======================================
       8. MOUSE INTERACTION
    ====================================== */

    let mouseX = 0;
    let mouseY = 0;

    let targetX = 0;
    let targetY = 0;

    let colorUpdateNeeded = false;

    function handlePointerMove(event) {

        const rect = stage.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        targetX =
            ((event.clientX - rect.left) / rect.width - 0.5) * 2;

        targetY =
            ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    }

    function handlePointerLeave() {
        targetX = 0;
        targetY = 0;
    }

    if (hasFinePointer && !reducedMotion) {

        stage.addEventListener(
            "pointermove",
            handlePointerMove,
            { passive: true }
        );

        stage.addEventListener(
            "pointerleave",
            handlePointerLeave
        );
    }

    /* ======================================
       9. PARTICLE BURST
    ====================================== */

    let burstTime = 0;

    const burstDuration = 1.3;

    let burstActive = false;

    function triggerParticleBurst() {

        if (reducedMotion || destroyed) return;

        burstTime = 0;
        burstActive = true;

        for (let i = 0; i < particleCount; i++) {

            const index = i * 3;

            const x = basePositions[index];
            const y = basePositions[index + 1];
            const z = basePositions[index + 2];

            const length = Math.sqrt(
                x * x + y * y + z * z
            ) || 1;

            const force = 0.7 + Math.random() * 1.2;

            burstVelocities[index] =
                (x / length) * force;

            burstVelocities[index + 1] =
                (y / length) * force;

            burstVelocities[index + 2] =
                (z / length) * force;
        }

        if (!running) startAnimation();
    }

    function handleStageClick(event) {

        if (event.target.closest("a, button")) return;

        triggerParticleBurst();
    }

    stage.addEventListener("click", handleStageClick);

    function updateParticleBurst(delta) {

        if (!burstActive) return;

        burstTime += delta;

        const progress = Math.min(
            burstTime / burstDuration,
            1
        );

        const burstStrength =
            Math.sin(progress * Math.PI) * 0.8;

        for (let i = 0; i < particleCount; i++) {

            const index = i * 3;

            positions[index] =
                basePositions[index] +
                burstVelocities[index] * burstStrength;

            positions[index + 1] =
                basePositions[index + 1] +
                burstVelocities[index + 1] * burstStrength;

            positions[index + 2] =
                basePositions[index + 2] +
                burstVelocities[index + 2] * burstStrength;
        }

        positionAttribute.needsUpdate = true;

        if (progress >= 1) {

            burstActive = false;

            positions.set(basePositions);

            positionAttribute.needsUpdate = true;
        }
    }

    /* ======================================
       10. OPTIMIZED PARTICLE COLORS
    ====================================== */

    function updateParticleColors() {

        if (!colorUpdateNeeded) return;

        const redShift = mouseX * 0.035;
        const blueShift = mouseY * 0.035;

        for (let i = 0; i < particleCount; i++) {

            const index = i * 3;

            colors[index] = THREE.MathUtils.clamp(
                baseColors[index] + redShift,
                0,
                1
            );

            colors[index + 1] =
                baseColors[index + 1];

            colors[index + 2] = THREE.MathUtils.clamp(
                baseColors[index + 2] + blueShift,
                0,
                1
            );
        }

        colorAttribute.needsUpdate = true;

        colorUpdateNeeded = false;
    }

    /* ======================================
       11. SCROLL INTERACTION
    ====================================== */

    let scrollTarget = 0;
    let scrollProgress = 0;

    function handleScroll() {

        const maxScroll = Math.max(
            window.innerHeight * 1.5,
            1
        );

        scrollTarget = THREE.MathUtils.clamp(
            window.scrollY / maxScroll,
            0,
            1
        );

        if (!running && !reducedMotion) {
            startAnimation();
        }
    }

    window.addEventListener(
        "scroll",
        handleScroll,
        { passive: true }
    );

    // Initial handleScroll() call moved below.
    // This prevents clock from being accessed too early.

    /* ======================================
       12. RESPONSIVE RESIZE
    ====================================== */

    function resizeScene() {

        if (destroyed) return;

        const width = stage.clientWidth;
        const height = stage.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setPixelRatio(
            Math.min(
                window.devicePixelRatio || 1,
                pixelRatioLimit
            )
        );

        renderer.setSize(width, height, false);

        if (reducedMotion || !running) {
            renderer.render(scene, camera);
        }
    }

    const resizeObserver = new ResizeObserver(resizeScene);

    resizeObserver.observe(stage);

    window.addEventListener("resize", resizeScene, {
        passive: true
    });

    // Important: Set the renderer dimensions immediately.
    resizeScene();

    /* ======================================
       13. ANIMATION ENGINE
    ====================================== */

    const clock = new THREE.Clock();

    function animate() {

        if (!running || destroyed || document.hidden) return;

        animationFrame = requestAnimationFrame(animate);

        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;

        // Smooth mouse movement.
        const previousMouseX = mouseX;
        const previousMouseY = mouseY;

        mouseX += (targetX - mouseX) * 0.035;
        mouseY += (targetY - mouseY) * 0.035;

        if (
            Math.abs(mouseX - previousMouseX) > 0.0005 ||
            Math.abs(mouseY - previousMouseY) > 0.0005
        ) {
            colorUpdateNeeded = true;
        }

        // Smooth scroll transition.
        scrollProgress +=
            (scrollTarget - scrollProgress) * 0.045;

        // Particle sphere rotation.
        particleSphere.rotation.y =
            elapsed * 0.12 + mouseX * 0.25;

        particleSphere.rotation.x =
            Math.sin(elapsed * 0.25) * 0.08 +
            mouseY * 0.15;

        // Inner core rotation.
        core.rotation.y = -elapsed * 0.08;
        core.rotation.x = elapsed * 0.05;

        // Orbit ring movement.
        rings.forEach((ring, index) => {

            ring.rotation.z =
                elapsed * (index === 0 ? 0.08 : -0.06);
        });

        // Background star movement.
        stars.rotation.y = elapsed * 0.008;

        // Scroll-driven universe movement.
        universe.rotation.y = scrollProgress * 0.45;
        universe.rotation.x = scrollProgress * 0.12;

        const scrollScale = 1 - scrollProgress * 0.18;

        const pulse =
            1 + Math.sin(elapsed * 1.5) * 0.015;

        universe.scale.setScalar(scrollScale * pulse);

        // Smooth camera depth movement.
        const targetCameraZ =
            baseCameraZ + scrollProgress * 1.2;

        camera.position.z +=
            (targetCameraZ - camera.position.z) * 0.04;

        // Subtle camera movement.
        camera.position.x +=
            (mouseX * 0.12 - camera.position.x) * 0.025;

        camera.position.y +=
            (-mouseY * 0.12 - camera.position.y) * 0.025;

        updateParticleBurst(delta);
        updateParticleColors();

        renderer.render(scene, camera);
    }

    function startAnimation() {

        if (destroyed || document.hidden || reducedMotion || running) {
            return;
        }

        running = true;

        clock.start();

        animate();
    }

    function stopAnimation() {

        running = false;

        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }
    }

    // Clock and animation functions are now initialized.
    // It is safe to call handleScroll here.
    handleScroll();

    /* ======================================
       14. TAB VISIBILITY OPTIMIZATION
    ====================================== */

    function handleVisibilityChange() {

        if (document.hidden) {

            stopAnimation();

        } else if (!reducedMotion) {

            startAnimation();
        }
    }

    document.addEventListener(
        "visibilitychange",
        handleVisibilityChange
    );

    /* ======================================
       15. REDUCED MOTION SUPPORT
    ====================================== */

    if (reducedMotion) {

        universe.scale.setScalar(1);

        renderer.render(scene, camera);

    } else {

        startAnimation();
    }

    /* ======================================
       16. CLEANUP
    ====================================== */

    function cleanup() {

        if (destroyed) return;

        destroyed = true;

        stopAnimation();

        resizeObserver.disconnect();

        window.removeEventListener("resize", resizeScene);
        window.removeEventListener("scroll", handleScroll);

        document.removeEventListener(
            "visibilitychange",
            handleVisibilityChange
        );

        stage.removeEventListener("click", handleStageClick);
        stage.removeEventListener("pointermove", handlePointerMove);
        stage.removeEventListener("pointerleave", handlePointerLeave);

        geometry.dispose();
        material.dispose();

        coreGeometry.dispose();
        coreMaterial.dispose();

        rings.forEach(ring => {
            ring.geometry.dispose();
            ring.material.dispose();
        });

        starGeometry.dispose();
        starMaterial.dispose();

        renderer.dispose();

        if (renderer.domElement.parentNode === stage) {
            stage.removeChild(renderer.domElement);
        }

        console.log("QUBITRA 3D resources cleaned up.");
    }

    window.addEventListener("pagehide", cleanup, {
        once: true
    });

    /* ======================================
       17. INITIALIZATION
    ====================================== */

    if (loading) {
        loading.remove();
    }

    console.log(
        "%c QUBITRA DIGITAL UNIVERSE ",
        "background:#05070d;color:#38bdf8;font-size:17px;padding:12px;"
    );

    console.log("3D Particle Sphere: ONLINE");
    console.log("Particle Burst: ONLINE");
    console.log("Dynamic Colors: OPTIMIZED");
    console.log("Scroll Interaction: ONLINE");
    console.log("Camera Movement: ONLINE");
    console.log("Background Stars: ONLINE");
    console.log("Performance Mode:", isMobile ? "MOBILE" : "DESKTOP");
    console.log("Reduced Motion:", reducedMotion ? "ON" : "OFF");
    console.log("Particles:", particleCount);

})();
