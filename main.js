
/* =========================
   1. NAVBAR SCROLL EFFECT
========================= */
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.background = "rgba(1, 4, 22, 0.85)";
        header.style.backdropFilter = "blur(15px)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
    } else {
        header.style.background = "transparent";
        header.style.backdropFilter = "none";
        header.style.boxShadow = "none";
    }
});



const toggleBtn = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav ul");

toggleBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    // icon change animation
    const icon = toggleBtn.querySelector("i");

    if (navMenu.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});



/* =========================
   3. SCROLL REVEAL SYSTEM
========================= */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".service-card, .stat-card, .cta-box, .bottom-card"
).forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});


/* =========================
   4. COUNTER ANIMATION
========================= */
const counters = document.querySelectorAll(".stat-card h2");

const animateCounter = (counter) => {
    let target = +counter.innerText.replace("+", "");
    let count = 0;

    const speed = target / 80;

    const update = () => {
        if (count < target) {
            count += speed;
            counter.innerText = Math.ceil(count) + "+";
            requestAnimationFrame(update);
        } else {
            counter.innerText = target + "+";
        }
    };

    update();
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target.querySelector("h2"));
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll(".stat-card").forEach(card => {
    counterObserver.observe(card);
});


/* =========================
   5. BUTTON RIPPLE EFFECT
========================= */
document.querySelectorAll("button, .btn-consult, .btn-view").forEach(btn => {
    btn.addEventListener("click", function (e) {
        let ripple = document.createElement("span");
        ripple.classList.add("ripple");

        let rect = this.getBoundingClientRect();
        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top = `${e.clientY - rect.top}px`;

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});


/* =========================
   6. SMOOTH SCROLL NAV LINKS
========================= */
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        let targetId = this.getAttribute("href");
        if (targetId && targetId !== "#") {
            document.querySelector(targetId)?.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


/* =========================
   7. ACTIVE NAV LINK SCROLL
========================= */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("nav-active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("nav-active");
        }
    });
});


/* =========================
   8. PAGE LOAD ANIMATION
========================= */
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});


gsap.registerPlugin(ScrollTrigger);

/* =========================
   1. HERO ANIMATION (ENTRY)
========================= */
gsap.from(".hero-content", {
    y: 80,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
});

gsap.from(".badge", {
    scale: 0.8,
    opacity: 0,
    duration: 1,
    delay: 0.2
});

gsap.from(".hero h1", {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: 0.3,
    stagger: 0.1
});

gsap.from(".hero-btns a", {
    y: 30,
    opacity: 0,
    duration: 1,
    delay: 0.6,
    stagger: 0.2
});


/* =========================
   2. STAT CARDS ANIMATION
========================= */
gsap.from(".stat-card", {
    scrollTrigger: {
        trigger: ".stats-grid",
        start: "top 80%"
    },
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2
});


/* =========================
   3. SERVICES CARDS ANIMATION
========================= */
gsap.from(".service-card", {
    scrollTrigger: {
        trigger: ".services-grid",
        start: "top 80%"
    },
    y: 80,
    opacity: 0,
    duration: 0.9,
    stagger: 0.15,
    ease: "power2.out"
});


/* =========================
   4. CTA SECTION FLOAT EFFECT
========================= */
gsap.from(".cta-box", {
    scrollTrigger: {
        trigger: ".cta-box",
        start: "top 85%"
    },
    scale: 0.9,
    opacity: 0,
    duration: 1
});

/* floating rocket */
gsap.to(".cta-rocket", {
    y: -20,
    repeat: -1,
    yoyo: true,
    duration: 2,
    ease: "sine.inOut"
});


/* =========================
   5. NAVBAR LOGO ANIMATION
========================= */
gsap.from(".logo", {
    x: -50,
    opacity: 0,
    duration: 1
});

gsap.from("nav ul li", {
    y: -20,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    delay: 0.3
});


/* =========================
   6. FOOTER ANIMATION
========================= */
gsap.from("footer .footer-col", {
    scrollTrigger: {
        trigger: "footer",
        start: "top 90%"
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2
});


/* =========================
   7. PARALLAX SCROLL EFFECT
========================= */
gsap.to(".hero", {
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        scrub: true
    },
    backgroundPosition: "50% 30%",
    ease: "none"
});


// MOBILE TOGGLE
const toggleBtn = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav ul");

toggleBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const icon = toggleBtn.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

// NAVBAR SCROLL EFFECT
const navbar = document.querySelector("#navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// ACTIVE LINK ON SCROLL
const links = document.querySelectorAll("nav ul li a");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const top = section.offsetTop - 120;
        const height = section.offsetHeight;

        if (scrollY >= top && scrollY < top + height) {
            current = section.getAttribute("id");
        }
    });

    links.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});




// slow down animation on hover (premium feel)
const track = document.querySelector(".tech-track");

track.addEventListener("mouseenter", () => {
    track.style.animationPlayState = "paused";
});

track.addEventListener("mouseleave", () => {
    track.style.animationPlayState = "running";
});

// subtle click pulse effect
document.querySelectorAll(".flag").forEach(flag => {
    flag.addEventListener("click", () => {
        flag.style.transform = "scale(1.3)";
        setTimeout(() => {
            flag.style.transform = "";
        }, 200);
    });
});

        // footer


const footer = document.querySelector(".footer");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
});

footer.style.opacity = "0";
footer.style.transform = "translateY(50px)";
footer.style.transition = "1s ease";

observer.observe(footer);

// newsletter effect
document.querySelector(".newsletter button").addEventListener("click", () => {
    alert("Subscribed Successfully 🚀");
});



let lastScroll = 0;
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
    let currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 80) {
        // scrolling down → hide navbar
        navbar.classList.add("hide");
    } else {
        // scrolling up → show navbar
        navbar.classList.remove("hide");
    }

    lastScroll = currentScroll;
});



    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const icon = btn.querySelector('i');

    btn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevents immediate closing
        menu.classList.toggle('hidden');
        
        // Icon toggle logic
        if (menu.classList.contains('hidden')) {
            icon.classList.replace('fa-times', 'fa-bars');
        } else {
            icon.classList.replace('fa-bars', 'fa-times');
        }
    });

    // Close menu when clicking anywhere else on the screen
    window.addEventListener('click', (e) => {
        if (!btn.contains(e.target) && !menu.contains(e.target)) {
            menu.classList.add('hidden');
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });


        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');
        const icon = btn.querySelector('i');

        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
            
            // Icon change effect (Hamburger to X)
            if (menu.classList.contains('hidden')) {
                icon.classList.replace('fa-times', 'fa-bars');
            } else {
                icon.classList.replace('fa-bars', 'fa-times');
            }
        });

        // Close menu when clicking outside
        window.addEventListener('click', (e) => {
            if (!btn.contains(e.target) && !menu.contains(e.target)) {
                menu.classList.add('hidden');
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
 