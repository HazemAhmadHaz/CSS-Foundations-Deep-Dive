const revealElements = document.querySelectorAll(
    ".hero, .cardy, .timeline, .side-card, .clean, .tl-list"
);

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
                observer.unobserve(entry.target);
            }

        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(element => {
    observer.observe(element);
});

/* ── Permanent Page Glow ─────────────────────────────────── */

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
        document.body.classList.add("mouse-active");
    }

});

// 3D Card Tilt 🎴

const magneticItems = document.querySelectorAll(
    ".avatar, .sidebar, .switch, .side-card, .cardy, .timeline, .badge, .hero, .tl-item"
);

magneticItems.forEach(item => {

    item.addEventListener("mousemove", e => {

        const rect = item.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        item.style.transform =
            `translate(${x * 0.05}px, ${y * 0.05}px)`;

    });

    item.addEventListener("mouseleave", () => {

        item.style.transform = "";

    });

});

/* ================================================================
   ✨ GLOWING CURSOR ROPE
================================================================ */

const canvas = document.getElementById("cursorRope");
const ctx = canvas.getContext("2d");

let mouse = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2
};

const points = [];

const POINT_COUNT = 18;

/* ================================================================
   CANVAS SIZE
================================================================ */

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


/* ================================================================
   MOUSE
================================================================ */

document.addEventListener("mousemove", (e) => {

    mouse.x = e.clientX;
    mouse.y = e.clientY;

});


/* ================================================================
   CREATE ROPE POINTS
================================================================ */

for (let i = 0; i < POINT_COUNT; i++) {

    points.push({
        x: mouse.x,
        y: mouse.y
    });

}


/* ================================================================
   DRAW ROPE
================================================================ */

function drawRope() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    /* First point follows mouse */

    points[0].x += (mouse.x - points[0].x) * 0.35;
    points[0].y += (mouse.y - points[0].y) * 0.35;


    /* Remaining points follow previous point */

    for (let i = 1; i < points.length; i++) {

        points[i].x +=
            (points[i - 1].x - points[i].x) * 0.35;

        points[i].y +=
            (points[i - 1].y - points[i].y) * 0.35;

    }


    /* ============================================================
       GLOW
    ============================================================ */

    ctx.beginPath();

    ctx.moveTo(
        points[0].x,
        points[0].y
    );


    for (let i = 1; i < points.length; i++) {

        const previous = points[i - 1];
        const current = points[i];

        const centerX =
            (previous.x + current.x) / 2;

        const centerY =
            (previous.y + current.y) / 2;

        ctx.quadraticCurveTo(
            previous.x,
            previous.y,
            centerX,
            centerY
        );

    }


    ctx.strokeStyle = getComputedStyle(
        document.documentElement
    ).getPropertyValue("--accent");

    ctx.lineWidth = 12;

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.shadowBlur = 25;

    ctx.shadowColor = getComputedStyle(
        document.documentElement
    ).getPropertyValue("--accent");

    ctx.globalAlpha = 0.25;

    ctx.stroke();


    /* ============================================================
       BRIGHT CORE
    ============================================================ */

    ctx.beginPath();

    ctx.moveTo(
        points[0].x,
        points[0].y
    );


    for (let i = 1; i < points.length; i++) {

        const previous = points[i - 1];
        const current = points[i];

        const centerX =
            (previous.x + current.x) / 2;

        const centerY =
            (previous.y + current.y) / 2;

        ctx.quadraticCurveTo(
            previous.x,
            previous.y,
            centerX,
            centerY
        );

    }


    ctx.lineWidth = 3;

    ctx.shadowBlur = 12;

    ctx.globalAlpha = 0.9;

    ctx.stroke();


    ctx.globalAlpha = 1;

    requestAnimationFrame(drawRope);
}

drawRope();

//Auto Scroll

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {

    const SCROLL_SPEED = 1.5;
    const START_DELAY_MS = 2000;
    const PAUSE_AT_BOTTOM_MS = 1000;

    let isScrolling = true;
    let direction = 1;
    let animationFrameId = null;

    function autoScroll() {

        if (isScrolling) {

            window.scrollBy(0, SCROLL_SPEED * direction);

            const isAtBottom =
                (window.innerHeight + window.scrollY) >=
                (document.body.offsetHeight - 2);

            const isAtTop =
                window.scrollY <= 0;


            /* Pause for 1 second at the bottom */

            if (isAtBottom && direction === 1) {

                isScrolling = false;

                setTimeout(() => {

                    direction = -1;
                    isScrolling = true;

                    animationFrameId =
                        requestAnimationFrame(autoScroll);

                }, PAUSE_AT_BOTTOM_MS);

                return;
            }


            /* Stop when it reaches the top */

            if (isAtTop && direction === -1) {

                isScrolling = false;

                cancelAnimationFrame(animationFrameId);

                return;
            }
        }

        animationFrameId =
            requestAnimationFrame(autoScroll);
    }


    window.addEventListener('load', () => {

        setTimeout(() => {

            animationFrameId =
                requestAnimationFrame(autoScroll);

        }, START_DELAY_MS);

    });


    window.addEventListener('wheel', () => {
        isScrolling = false;
    });

    window.addEventListener('touchstart', () => {
        isScrolling = false;
    });

}