/* ================================================================
   ✨ MOUSE PAGE GLOW
================================================================ */

let mouseMoved = false;

document.addEventListener("mousemove", e => {

    document.body.style.setProperty(
        "--page-glow-x",
        `${e.clientX}px`
    );

    document.body.style.setProperty(
        "--page-glow-y",
        `${e.clientY}px`
    );

    if (!mouseMoved) {

        mouseMoved = true;

        document.body.classList.add(
            "mouse-active"
        );

    }

});


/* ================================================================
   👁️ SCROLL REVEAL
================================================================ */

const revealElements =
    document.querySelectorAll(
        ".avatar, .card, .chip, .chips, .content, .cover, .lead, .masthead, .me, .muted, .name, .nav, .proj, .projects, .role, .section, .skills, .social"
    );


const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "in-view"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* ================================================================
   🪢 SOFT GLOWING CURSOR
================================================================ */

const canvas =
    document.getElementById("cursorRope");


if (canvas) {

    const ctx =
        canvas.getContext("2d");


    let mouse = {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2
    };


    let cursor = {
        x: mouse.x,
        y: mouse.y
    };


    /* ============================================================
       CANVAS
    ============================================================ */

    function resizeCanvas() {

        canvas.width =
            window.innerWidth;

        canvas.height =
            window.innerHeight;

    }


    resizeCanvas();


    window.addEventListener(
        "resize",
        resizeCanvas
    );


    /* ============================================================
       MOUSE
    ============================================================ */

    document.addEventListener(
        "mousemove",
        e => {

            mouse.x =
                e.clientX;

            mouse.y =
                e.clientY;

        }
    );


    /* ============================================================
       DRAW
    ============================================================ */

    function drawCursorGlow() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        cursor.x +=
            (mouse.x - cursor.x) * 0.4;

        cursor.y +=
            (mouse.y - cursor.y) * 0.4;


        /* ========================================================
           GLOW
        ======================================================== */

        ctx.filter =
            "blur(2px)";


        const gradient =
            ctx.createRadialGradient(
                cursor.x,
                cursor.y,
                0,
                cursor.x,
                cursor.y,
                32
            );


        gradient.addColorStop(
            0,
            "rgba(130, 255, 170, 0.95)"
        );

        gradient.addColorStop(
            0.12,
            "rgba(90, 230, 130, 0.75)"
        );

        gradient.addColorStop(
            0.30,
            "rgba(80, 200, 120, 0.40)"
        );

        gradient.addColorStop(
            0.55,
            "rgba(80, 200, 120, 0.16)"
        );

        gradient.addColorStop(
            1,
            "rgba(80, 200, 120, 0)"
        );


        ctx.beginPath();

        ctx.arc(
            cursor.x,
            cursor.y,
            32,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            gradient;

        ctx.fill();


        /* ========================================================
           SMALL BRIGHT CENTER
        ======================================================== */

        const core =
            ctx.createRadialGradient(
                cursor.x,
                cursor.y,
                0,
                cursor.x,
                cursor.y,
                7
            );


        core.addColorStop(
            0,
            "rgba(220, 255, 230, 1)"
        );

        core.addColorStop(
            0.25,
            "rgba(130, 255, 170, 0.9)"
        );

        core.addColorStop(
            0.60,
            "rgba(80, 220, 130, 0.35)"
        );

        core.addColorStop(
            1,
            "rgba(80, 200, 120, 0)"
        );


        ctx.beginPath();

        ctx.arc(
            cursor.x,
            cursor.y,
            7,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            core;

        ctx.fill();


        ctx.filter =
            "none";


        requestAnimationFrame(
            drawCursorGlow
        );

    }


    drawCursorGlow();

}


/* ================================================================
   ⬇️ AUTO SCROLL
================================================================ */

const prefersReducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


if (!prefersReducedMotion) {

    const SCROLL_SPEED =
        1.5;

    const START_DELAY_MS =
        2000;

    const PAUSE_AT_BOTTOM_MS =
        1000;


    let isScrolling =
        true;

    let direction =
        1;

    let animationFrameId =
        null;


    function autoScroll() {

        if (isScrolling) {

            window.scrollBy(
                0,
                SCROLL_SPEED * direction
            );


            const isAtBottom =
                window.innerHeight +
                window.scrollY >=
                document.documentElement.scrollHeight - 2;


            const isAtTop =
                window.scrollY <= 0;


            /* ====================================================
               BOTTOM
            ==================================================== */

            if (
                isAtBottom &&
                direction === 1
            ) {

                isScrolling =
                    false;


                setTimeout(() => {

                    direction =
                        -1;

                    isScrolling =
                        true;

                    animationFrameId =
                        requestAnimationFrame(
                            autoScroll
                        );

                }, PAUSE_AT_BOTTOM_MS);


                return;

            }


            /* ====================================================
               TOP
            ==================================================== */

            if (
                isAtTop &&
                direction === -1
            ) {

                isScrolling =
                    false;

                cancelAnimationFrame(
                    animationFrameId
                );

                return;

            }

        }


        animationFrameId =
            requestAnimationFrame(
                autoScroll
            );

    }


    window.addEventListener(
        "load",
        () => {

            setTimeout(() => {

                animationFrameId =
                    requestAnimationFrame(
                        autoScroll
                    );

            }, START_DELAY_MS);

        }
    );


    /* ============================================================
       STOP WHEN USER SCROLLS
    ============================================================ */

    const stopAutoScroll =
        () => {

            isScrolling =
                false;

        };


    window.addEventListener(
        "wheel",
        stopAutoScroll,
        {
            passive: true
        }
    );


    window.addEventListener(
        "touchstart",
        stopAutoScroll,
        {
            passive: true
        }
    );

}


/* ================================================================
   ✨ PARTICLE NETWORK
================================================================ */

const particleCanvas =
    document.getElementById(
        "particleNetwork"
    );


if (particleCanvas) {

    const particleCtx =
        particleCanvas.getContext("2d");


    let particles = [];


    const PARTICLE_COUNT =
        90;

    const CONNECTION_DISTANCE =
        200;

    const MOUSE_DISTANCE =
        120;


    const mouse = {
        x: null,
        y: null
    };


    /* ============================================================
       CANVAS
    ============================================================ */

    function resizeParticleCanvas() {

        particleCanvas.width =
            window.innerWidth;

        particleCanvas.height =
            window.innerHeight;

    }


    resizeParticleCanvas();


    window.addEventListener(
        "resize",
        resizeParticleCanvas
    );


    /* ============================================================
       MOUSE
    ============================================================ */

    document.addEventListener(
        "mousemove",
        e => {

            mouse.x =
                e.clientX;

            mouse.y =
                e.clientY;

        }
    );


    document.addEventListener(
        "mouseleave",
        () => {

            mouse.x =
                null;

            mouse.y =
                null;

        }
    );


    /* ============================================================
       CREATE PARTICLES
    ============================================================ */

    function createParticles() {

        particles = [];


        for (
            let i = 0;
            i < PARTICLE_COUNT;
            i++
        ) {

            particles.push({

                x:
                    Math.random() *
                    particleCanvas.width,

                y:
                    Math.random() *
                    particleCanvas.height,

                vx:
                    (Math.random() - 0.5) *
                    0.35,

                vy:
                    (Math.random() - 0.5) *
                    0.35,

                size:
                    Math.random() *
                    1.2 +
                    0.7

            });

        }

    }


    createParticles();


    /* ============================================================
       GET ACCENT
    ============================================================ */

    function getAccent() {

        return getComputedStyle(
            document.documentElement
        )
        .getPropertyValue(
            "--particle"
        )
        .trim();

    }


    /* ============================================================
       DRAW
    ============================================================ */

    function drawParticles() {

        particleCtx.clearRect(
            0,
            0,
            particleCanvas.width,
            particleCanvas.height
        );


        const accent =
            getAccent();


        /* ========================================================
           MOVE
        ======================================================== */

        particles.forEach(
            particle => {

                particle.x +=
                    particle.vx;

                particle.y +=
                    particle.vy;


                if (
                    particle.x < 0 ||
                    particle.x >
                    particleCanvas.width
                ) {

                    particle.vx *=
                        -1;

                }


                if (
                    particle.y < 0 ||
                    particle.y >
                    particleCanvas.height
                ) {

                    particle.vy *=
                        -1;

                }


                /* ====================================================
                   MOUSE REPULSION
                ==================================================== */

                if (
                    mouse.x !== null &&
                    mouse.y !== null
                ) {

                    const dx =
                        particle.x -
                        mouse.x;

                    const dy =
                        particle.y -
                        mouse.y;

                    const distance =
                        Math.sqrt(
                            dx * dx +
                            dy * dy
                        );


                    if (
                        distance <
                        MOUSE_DISTANCE &&
                        distance > 0
                    ) {

                        const force =
                            (
                                MOUSE_DISTANCE -
                                distance
                            ) /
                            MOUSE_DISTANCE;


                        particle.vx +=
                            (dx / distance) *
                            force *
                            0.08;


                        particle.vy +=
                            (dy / distance) *
                            force *
                            0.08;

                    }

                }


                particle.vx =
                    Math.max(
                        -1.2,
                        Math.min(
                            1.2,
                            particle.vx
                        )
                    );


                particle.vy =
                    Math.max(
                        -1.2,
                        Math.min(
                            1.2,
                            particle.vy
                        )
                    );

            }
        );


        /* ========================================================
           CONNECTIONS
        ======================================================== */

        for (
            let i = 0;
            i < particles.length;
            i++
        ) {

            for (
                let j = i + 1;
                j < particles.length;
                j++
            ) {

                const a =
                    particles[i];

                const b =
                    particles[j];


                const dx =
                    a.x - b.x;

                const dy =
                    a.y - b.y;


                const distance =
                    Math.sqrt(
                        dx * dx +
                        dy * dy
                    );


                if (
                    distance <
                    CONNECTION_DISTANCE
                ) {

                    const opacity =
                        (
                            1 -
                            distance /
                            CONNECTION_DISTANCE
                        ) *
                        0.35;


                    particleCtx.beginPath();


                    particleCtx.moveTo(
                        a.x,
                        a.y
                    );


                    particleCtx.lineTo(
                        b.x,
                        b.y
                    );


                    particleCtx.strokeStyle =
                        accent;


                    particleCtx.globalAlpha =
                        opacity;


                    particleCtx.lineWidth =
                        0.7;


                    particleCtx.stroke();

                }

            }

        }


        /* ========================================================
           PARTICLES
        ======================================================== */

        particleCtx.globalAlpha =
            1;


        particles.forEach(
            particle => {

                particleCtx.beginPath();


                particleCtx.arc(
                    particle.x,
                    particle.y,
                    particle.size,
                    0,
                    Math.PI * 2
                );


                particleCtx.fillStyle =
                    accent;


                particleCtx.shadowBlur =
                    10;

                particleCtx.shadowColor =
                    accent;


                particleCtx.fill();

            }
        );


        particleCtx.shadowBlur =
            0;


        requestAnimationFrame(
            drawParticles
        );

    }


    drawParticles();

}


/* ================================================================
   🌈 AMBIENT GLOW
================================================================ */

const ambientGlow =
    document.getElementById(
        "ambientGlow"
    );


if (ambientGlow) {

    const GLOW_COUNT =
        20;

    const glows = [];


    for (
        let i = 0;
        i < GLOW_COUNT;
        i++
    ) {

        const glow =
            document.createElement(
                "div"
            );


        glow.className =
            "ambient-light";


        const size =
            Math.random() *
            70 +
            30;


        const blur =
            Math.random() *
            25 +
            15;


        const opacity =
            Math.random() *
            0.35 +
            0.15;


        glow.style.setProperty(
            "--size",
            `${size}px`
        );


        glow.style.setProperty(
            "--blur",
            `${blur}px`
        );


        glow.style.setProperty(
            "--opacity",
            opacity
        );


        ambientGlow.appendChild(
            glow
        );


        glows.push({

            element:
                glow,

            x:
                Math.random() *
                window.innerWidth,

            y:
                Math.random() *
                window.innerHeight,

            vx:
                (Math.random() - 0.5) *
                0.8,

            vy:
                (Math.random() - 0.5) *
                0.8,

            angle:
                Math.random() *
                Math.PI *
                2,

            angleSpeed:
                (Math.random() - 0.5) *
                0.01,

            drift:
                Math.random() *
                0.8 +
                0.2

        });

    }


    function animateAmbientGlows() {

        for (
            const glow of glows
        ) {

            glow.angle +=
                glow.angleSpeed;


            glow.x +=
                glow.vx +
                Math.cos(
                    glow.angle
                ) *
                glow.drift;


            glow.y +=
                glow.vy +
                Math.sin(
                    glow.angle
                ) *
                glow.drift;


            const padding =
                150;


            if (
                glow.x <
                -padding
            ) {

                glow.x =
                    window.innerWidth +
                    padding;

            }


            if (
                glow.x >
                window.innerWidth +
                padding
            ) {

                glow.x =
                    -padding;

            }


            if (
                glow.y <
                -padding
            ) {

                glow.y =
                    window.innerHeight +
                    padding;

            }


            if (
                glow.y >
                window.innerHeight +
                padding
            ) {

                glow.y =
                    -padding;

            }


            glow.element.style.transform =
                `translate3d(
                    ${glow.x}px,
                    ${glow.y}px,
                    0
                )`;

        }


        requestAnimationFrame(
            animateAmbientGlows
        );

    }


    animateAmbientGlows();

}


/* ================================================================
   🌗 DARK / LIGHT MODE
================================================================ */

(function () {

    const STORAGE_KEY =
        "theme";


    const root =
        document.documentElement;


    const button =
        document.getElementById(
            "themeToggle"
        );


    if (!button) {
        return;
    }


    /* ============================================================
       LOAD SAVED THEME
    ============================================================ */

    const savedTheme =
        localStorage.getItem(
            STORAGE_KEY
        );


    if (
        savedTheme === "dark" ||
        savedTheme === "light"
    ) {

        root.setAttribute(
            "data-theme",
            savedTheme
        );

    } else {

        const systemDark =
            window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches;


        root.setAttribute(
            "data-theme",
            systemDark
                ? "dark"
                : "light"
        );

    }


    /* ============================================================
       UPDATE BUTTON
    ============================================================ */

    function updateButton() {

        const isDark =
            root.getAttribute(
                "data-theme"
            ) === "dark";


        button.setAttribute(
            "aria-pressed",
            String(isDark)
        );


        button.setAttribute(
            "aria-label",
            isDark
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

    }


    updateButton();


    /* ============================================================
       CLICK
    ============================================================ */

    button.addEventListener(
        "click",
        () => {

            const isDark =
                root.getAttribute(
                    "data-theme"
                ) === "dark";


            const newTheme =
                isDark
                    ? "light"
                    : "dark";


            root.setAttribute(
                "data-theme",
                newTheme
            );


            localStorage.setItem(
                STORAGE_KEY,
                newTheme
            );


            updateButton();

        }
    );

})();