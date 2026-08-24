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
   🧲 MAGNETIC / 3D EFFECT
================================================================ */

const magneticItems = document.querySelectorAll(
    ".avatar, .card, .proj, details"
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
            `translate(${x * 0.08}px, ${y * 0.08}px)`;

    });


    item.addEventListener("mouseleave", () => {

        item.style.transform = "";

    });

});


/* ================================================================
   👁️ SCROLL REVEAL
================================================================ */

const revealElements = document.querySelectorAll(
    ".hero, .section, .card, details, .proj"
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
   🪢 GLOWING CURSOR ROPE
================================================================ */

const canvas =
    document.getElementById("cursorRope");


if (canvas) {

    const ctx =
        canvas.getContext("2d");


    let mouse = {

        // "Until I know where the mouse actually is, assume it's in the center of the screen."
        x: window.innerWidth / 2,
        y: window.innerHeight / 2

    };

    // Empty array to store the rope's points. Used later to draw the line 
    const points = [];


    /*
        Lower number = shorter rope.

        18 was your old value.
        14 makes it shorter and cleaner.
    */

    const POINT_COUNT = 14;


    /* ============================================================
       CANVAS SIZE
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

            mouse.x = e.clientX;
            mouse.y = e.clientY;

        }
    );


    /* ============================================================
       CREATE ROPE Points
    ============================================================ */

    // Creates 14 points, initially all sitting on top of the mouse.
    // Mouse
    // ●●●●●●●●●●●●●●
    // ↑
    // 14 points stacked together

    for (
        let i = 0;
        i < POINT_COUNT;
        i++
    ) {

        points.push({

            x: mouse.x,
            y: mouse.y

        });

    }


    /* ============================================================
       DRAW ROPE
    ============================================================ */

    function drawRope() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        // Move point 0 35% of the distance toward the mouse.

        // Same for Y.
        // The 0.35 controls the smoothness.
        // 0.1  → very slow
        // 0.35 → smooth
        // 0.8  → very fast
        // 1    → instantly reaches mouse

        /* First point follows mouse */

        points[0].x +=
            (mouse.x - points[0].x) *
            0.35;


        points[0].y +=
            (mouse.y - points[0].y) *
            0.35;


        /* Remaining points follow */

        for (
            let i = 1;
            i < points.length;
            i++
        ) {

            points[i].x +=
                (
                    points[i - 1].x -
                    points[i].x
                ) * 0.35;


            points[i].y +=
                (
                    points[i - 1].y -
                    points[i].y
                ) * 0.35;

        }


        /* ========================================================
           CREATE PATH
        ======================================================== */

        function createPath() {

            ctx.beginPath();


            ctx.moveTo(
                points[0].x,
                points[0].y
            );


            for (
                let i = 1;
                i < points.length;
                i++
            ) {

                const previous =
                    points[i - 1];


                const current =
                    points[i];


                const centerX =
                    (
                        previous.x +
                        current.x
                    ) / 2;


                const centerY =
                    (
                        previous.y +
                        current.y
                    ) / 2;

                // connects the points using curves instead of straight lines.
                ctx.quadraticCurveTo(

                    previous.x,
                    previous.y,

                    centerX,
                    centerY

                );

            }

        }


        const accent =
            getComputedStyle(
                document.documentElement
            )
            .getPropertyValue(
                "--accentA"
            );


        /* ========================================================
           OUTER GLOW
        ======================================================== */

        createPath();


        ctx.strokeStyle =
            accent;


        ctx.lineWidth = 10;

        ctx.lineCap = "round";

        ctx.lineJoin = "round";

        ctx.shadowBlur = 25;

        ctx.shadowColor =
            accent;

        ctx.globalAlpha = 0.22;

        ctx.stroke();


        /* ========================================================
           BRIGHT CORE
        ======================================================== */

        createPath();


        ctx.lineWidth = 2.5;

        ctx.shadowBlur = 10;

        ctx.globalAlpha = 0.9;

        ctx.stroke();


        ctx.globalAlpha = 1;

        // "Run drawRope() again on the next screen frame."
        requestAnimationFrame(
            drawRope
        );

    }


    drawRope();

}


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

    const SCROLL_SPEED = 1.5;
    const START_DELAY_MS = 2000;
    const PAUSE_AT_BOTTOM_MS = 1000;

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

    const CONNECTION_DISTANCE = 200;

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
        .getPropertyValue("--accentA")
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

/* ================================================================
   ✨ ANIMATE DONUT SKILLS ON PAGE LOAD
================================================================ */

const donuts = document.querySelectorAll(".donut");

donuts.forEach(donut => {

    /* Start completely empty */
    donut.style.background =
        `conic-gradient(
            color-mix(in srgb, var(--accentA) 60%, var(--accentB) 40%)
            0deg,
            var(--track) 0deg
        )`;

    /* Let the browser render the empty state first */
    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            donut.classList.add("filled");

        });

    });

});

