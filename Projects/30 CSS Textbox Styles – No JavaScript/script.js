/* ================================================================
   ✨ MOUSE PAGE GLOW
================================================================ */

let mouseMoved = false;

// This listener will activate the css glow if he see the mouse moves
// First when the page load the mouseNoved is false, when it starts moving it will activate the listener
// and this will change the mouseMoved to true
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
   🪢 GLOWING CURSOR
================================================================ */


    (function () {
        const prefersReducedMotion =
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const container = document.querySelector('.goo-cursor');
        const blobs = document.querySelectorAll('.blob');

        if (prefersReducedMotion || !container || blobs.length === 0) return;

        let mouseX = 0, mouseY = 0;

        const positions = Array.from(blobs).map(() => ({ x: 0, y: 0 }));
        const lagFactors = [0.28, 0.16, 0.11, 0.08, 0.06];

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animate() {
            let targetX = mouseX;
            let targetY = mouseY;

            blobs.forEach((blob, i) => {
                const pos = positions[i];
                pos.x += (targetX - pos.x) * lagFactors[i];
                pos.y += (targetY - pos.y) * lagFactors[i];
                blob.style.left = `${pos.x}px`;
                blob.style.top = `${pos.y}px`;

                targetX = pos.x;
                targetY = pos.y;
            });

            requestAnimationFrame(animate);
        }
        animate();

        document.querySelectorAll('button').forEach((el) => {
            el.addEventListener('mouseenter', () => container.classList.add('hovering'));
            el.addEventListener('mouseleave', () => container.classList.remove('hovering'));
        });
    })();

   

/* ================================================================
   🧲 MAGNETIC / 3D EFFECT
================================================================ */

const magneticItems = document.querySelectorAll(
    ".label, .tb "
);


magneticItems.forEach(item => {

    item.addEventListener("mousemove", e => {

        const rect =
            item.getBoundingClientRect();


        const x =
            e.clientX -
            rect.left -
            rect.width / 2;


        const y =
            e.clientY -
            rect.top -
            rect.height / 2;


        /*
            0.08 = subtle movement

            Increase to .15 if you want
            stronger magnetic movement.

            Your old value was .2.
        */

        item.style.transform =
            `translate(${x * 0.2}px, ${y * 0.2}px)`;

    });


    item.addEventListener("mouseleave", () => {

        item.style.transform = "";

    });

});

/* ================================================================
   👁️ SCROLL REVEAL
================================================================ */

const revealElements = document.querySelectorAll(
    ".label, .tb "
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
   ⬇️ AUTO SCROLL
   Starts after 2 seconds.
   Stops for 1 second at bottom.
   Returns to the top.
================================================================ */

const prefersReducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


if (!prefersReducedMotion) {

    const SCROLL_SPEED = 0.5;
    const START_DELAY_MS = 4000;
    const PAUSE_AT_BOTTOM_MS = 6000;

    let isScrolling = true;
    let direction = 1;
    let animationFrameId = null;


    function autoScroll() {

        if (isScrolling) {

            /* Scroll the whole page */
            window.scrollBy(
                0,
                SCROLL_SPEED * direction
            );


            /* Check if we reached the bottom */
            const isAtBottom =
                window.innerHeight +
                window.scrollY >=
                document.documentElement.scrollHeight - 2;


            /* Check if we reached the top */
            const isAtTop =
                window.scrollY <= 0;


            /* ====================================================
               BOTTOM
            ==================================================== */

            if (
                isAtBottom &&
                direction === 1
            ) {

                isScrolling = false;


                setTimeout(() => {

                    direction = -1;
                    isScrolling = true;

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

                isScrolling = false;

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


    /* ============================================================
       START AFTER 2 SECONDS
    ============================================================ */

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
       STOP WHEN USER MANUALLY SCROLLS
    ============================================================ */

    const stopAutoScroll = () => {

        isScrolling = false;

    };


    window.addEventListener(
        "wheel",
        stopAutoScroll,
        { passive: true }
    );


    window.addEventListener(
        "touchstart",
        stopAutoScroll,
        { passive: true }
    );

}

/* ================================================================
   ✨ PARTICLE NETWORK
================================================================ */

const particleCanvas =
    document.getElementById("particleNetwork");

if (particleCanvas) {

    const particleCtx =
        particleCanvas.getContext("2d");

    let particles = [];

    const PARTICLE_COUNT = 90;

    const CONNECTION_DISTANCE = 150;

    const MOUSE_DISTANCE = 120;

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

            mouse.x = e.clientX;
            mouse.y = e.clientY;

        }
    );


    document.addEventListener(
        "mouseleave",
        () => {

            mouse.x = null;
            mouse.y = null;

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
                    Math.random() * 1.2 + 0.7

            });

        }

    }

    createParticles();


    /* ============================================================
       GET ACCENT COLOR
    ============================================================ */

    function getAccent() {

        return getComputedStyle(
            document.documentElement
        )
        .getPropertyValue("--brand2")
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
           MOVE PARTICLES
        ======================================================== */

        particles.forEach(particle => {

            particle.x += particle.vx;

            particle.y += particle.vy;


            /* Bounce from edges */

            if (
                particle.x < 0 ||
                particle.x >
                particleCanvas.width
            ) {

                particle.vx *= -1;

            }


            if (
                particle.y < 0 ||
                particle.y >
                particleCanvas.height
            ) {

                particle.vy *= -1;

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


            /* Limit velocity */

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

        });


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
                        ) * 0.35;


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

        particleCtx.globalAlpha = 1;


        particles.forEach(particle => {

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

        });


        particleCtx.shadowBlur = 0;


        requestAnimationFrame(
            drawParticles
        );

    }


    drawParticles();

}

