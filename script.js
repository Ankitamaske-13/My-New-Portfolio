// Initialize GSAP
window.addEventListener("DOMContentLoaded", () => {
    // 1. Smooth Fade In for Hero
    gsap.from(".hero-container", {
        duration: 1.5,
        y: 60,
        opacity: 0,
        ease: "power4.out",
        delay: 0.2
    });

    // 2. Staggered Entrance for Stats
    gsap.from(".glass-stat", {
        duration: 1,
        y: 30,
        opacity: 0,
        stagger: 0.15,
        ease: "back.out(1.7)",
        delay: 0.8
    });

    // 3. Floating Animation for the Tech Orb Tags
    gsap.to(".floating-tag", {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.3
    });
    
});

// 4. 3D Tilt Effect on Mouse Move
const heroCard = document.getElementById("hero-card");

document.addEventListener("mousemove", (e) => {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    // Calculate rotation strength
    const rotateX = (clientY - centerY) / 50; // Tilt vertically
    const rotateY = (clientX - centerX) / 50; // Tilt horizontally

    gsap.to(heroCard, {
        duration: 0.5,
        rotationX: -rotateX,
        rotationY: rotateY,
        ease: "power2.out",
        transformPerspective: 1000
    });

    // Move background blobs subtly
    gsap.to(".blob-1", { x: rotateY * 5, y: rotateX * 5, duration: 1.5 });
    gsap.to(".blob-2", { x: -rotateY * 10, y: -rotateX * 10, duration: 1.5 });
});


// Add this to your existing script.js
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        gsap.to(card, {
            rotationX: rotateX,
            rotationY: rotateY,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            rotationX: 0,
            rotationY: 0,
            duration: 0.5,
            ease: "elastic.out(1, 0.3)"
        });
    });
});




window.addEventListener('scroll', () => {
    const runner = document.getElementById('path-runner');
    const nodes = document.querySelectorAll('.timeline-node');
    const scrollPosition = window.scrollY + window.innerHeight / 2;

    nodes.forEach((node, index) => {
        const nodeRect = node.getBoundingClientRect();
        const nodeTop = nodeRect.top + window.scrollY;

        // If we have scrolled past a node, move the runner to that node's Y position
        if (scrollPosition > nodeTop) {
            gsap.to(runner, {
                y: nodeTop - nodes[0].getBoundingClientRect().top - window.scrollY,
                duration: 0.8,
                ease: "power2.out"
            });
            
            // Add a "glowing" effect to the active node
            gsap.to(node.querySelector('.glass-path-card'), {
                borderColor: "rgba(34, 211, 238, 0.5)",
                duration: 0.3
            });
        } else {
            gsap.to(node.querySelector('.glass-path-card'), {
                borderColor: "rgba(255, 255, 255, 0.1)",
                duration: 0.3
            });
        }
    });
});



// 4th section

// Add to existing script.js
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            gsap.from(entry.target, {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('footer, .orbit-icon').forEach(el => observer.observe(el));


document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--x', `${x}%`);
        card.style.setProperty('--y', `${y}%`);
    });
});





// 2. Parallax Scroll Effect
gsap.utils.toArray(".vault-card").forEach((card, i) => {
    gsap.to(card, {
        yPercent: i % 2 === 0 ? -15 : 15, // Some move up, some move down
        ease: "none",
        scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });
});




gsap.registerPlugin(ScrollTrigger);

window.addEventListener("DOMContentLoaded", () => {
    // 1. Initial Loading Animation
    gsap.from(".vault-card", {
        duration: 1,
        y: 60,
        opacity: 0,
        scale: 0.9,
        stagger: 0.1,
        ease: "power3.out"
    });

    // 2. The Filter Functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.vault-card');

    filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {

        // Active button UI
        filterBtns.forEach(b => b.classList.remove('active', 'bg-white', 'text-black'));
        btn.classList.add('active', 'bg-white', 'text-black');

        const filterValue = btn.getAttribute('data-filter');

        gsap.to(projectCards, {
            duration: 0.4,
            opacity: 0,
            scale: 0.8,
            y: 20,
            stagger: 0.05,
            onComplete: () => {

                projectCards.forEach(card => {
                    const category = card.getAttribute('data-category');

                    if (filterValue === "All" || category === filterValue) {
                        card.style.display = "block";
                    } else {
                        card.style.display = "none";
                    }
                });

                gsap.to(".vault-card[style*='display: block']", {
                    duration: 0.6,
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    stagger: 0.1,
                    ease: "back.out(1.7)"
                });
            }
        });
    });
});
    
    // 3. Magnetic Hover for Buttons (Keeping your previous interaction)
    const buttons = document.querySelectorAll('.vault-card button');
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        });
    });
});

// resume.html page
window.addEventListener('DOMContentLoaded', () => {
    // 1. Staggered Bento Entrance
    gsap.from(".glass-hero", {
        duration: 1,
        y: 40,
        opacity: 0,
        stagger: 0.1,
        ease: "power4.out"
    });

    // 2. Skill Bar Loading (Only when they come into view)
    const skillBars = document.querySelectorAll('.skill-meter');
    
    skillBars.forEach(meter => {
        const percent = meter.getAttribute('data-percent');
        const bar = meter.querySelector('.bar');
        
        gsap.to(bar, {
            width: percent + "%",
            duration: 2,
            ease: "expo.out",
            delay: 0.5
        });
    });
});

// contact page code
// 1. Live Clock Functionality
const updateClock = () => {
    const now = new Date();
    const options = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
    document.getElementById('live-clock').innerText = now.toLocaleTimeString('en-US', options);
};
setInterval(updateClock, 1000);
updateClock();

window.addEventListener('DOMContentLoaded', () => {
    gsap.from("h1", { duration: 1, x: -50, opacity: 0, ease: "power4.out" });
    gsap.from(".glass-hero", { 
        duration: 1, 
        y: 40, 
        opacity: 0, 
        stagger: 0.1, 
        ease: "power3.out", 
        delay: 0.2 
    });
});
const sendBtn = document.querySelector('button');
sendBtn.addEventListener('mousemove', (e) => {
    const rect = sendBtn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(sendBtn, { x: x * 0.2, y: y * 0.2, duration: 0.3 });
});
sendBtn.addEventListener('mouseleave', () => {
    gsap.to(sendBtn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out" });
});








