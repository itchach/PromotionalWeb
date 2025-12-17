const title = document.getElementById('title');
const parallaxSection = document.querySelector('.parallax');
const cloud4 = document.getElementById('cloud4');
const cloud5 = document.getElementById('cloud5');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const sectionTop = parallaxSection.offsetTop;
    const sectionHeight = parallaxSection.offsetHeight;
    

    // Only move title while scrolling within the section
    if (scrollY >= sectionTop && scrollY <= sectionTop + sectionHeight) {
        let relativeScroll = scrollY - sectionTop;

        // Limit the movement so it stops when scrolling past the section
        const maxMovement = sectionHeight; 
        if (relativeScroll > maxMovement) relativeScroll = maxMovement;

        title.style.top = 3 + relativeScroll * 0.1 + 'rem'; // adjust speed
    }
});



window.addEventListener('scroll', () => {
    let value = window.scrollY;
    cloud4.style.left = value * 1.5 + 'px'; 
});

window.addEventListener('scroll', () => {
    let value = window.scrollY;
    cloud5.style.right = value * 0.5 + 'px'; 
});


const zoom = document.getElementById('zoom');
const zoomx = document.getElementById('zoomx');
const zoomy = document.getElementById('zoomy');
const section = document.querySelector('.symbiote');


const elementsx = [
    { el: zoom,  start: 0.03 },
    { el: zoomx, start: 0.15 },
    {el: zoomy, start: 0.1}
];

window.addEventListener('scroll', () => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const scrollPos = window.scrollY - sectionTop;

    let progress = Math.max(0, Math.min(1, scrollPos / sectionHeight));

    elementsx.forEach(item => {
        const element = item.el;
        const start = item.start;

        if (progress > start) {

            // FAST movement
            let normTransform = (progress - start) / 0.2;
            normTransform = Math.min(normTransform, 1);
            element.style.transform =
                `scale(${1.2 - (0.2 * normTransform)}) translateY(${80 - (normTransform * 80)}px)`;

            // SUPER FAST fade-in (no fade-out)
            let normOpacity = (progress - start) / 0.1;
            element.style.opacity = Math.max(0, Math.min(normOpacity, 1));

        } else {
            element.style.opacity = 0;
            element.style.transform = 'scale(1.2) translateY(80px)';
        }
    });
});




function applyTilt(section) {
    const elements = section.querySelectorAll('h1, p, img'); // elements to tilt

    section.addEventListener('mousemove', (e) => {
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            // Calculate angle to mouse
            const angleX = (e.clientY - centerY) / 100; // vertical tilt
            const angleY = (e.clientX - centerX) / 100; // horizontal tilt

            // Apply subtle rotation
            el.style.transform = `rotateX(${-angleX}deg) rotateY(${angleY}deg)`;
        });
    });

    // Optional: reset tilt when mouse leaves section
    section.addEventListener('mouseleave', () => {
        elements.forEach(el => {
            el.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });
    });
}

// Apply to multiple sections
const sections = document.querySelectorAll('.symbiote, .section3, .section4'); // add your section classes
sections.forEach(sec => applyTilt(sec));





const intro = document.getElementById("introduction");

window.addEventListener("scroll", () => {
    const sectionTop = section.offsetTop;
    const scrollPos = window.scrollY - sectionTop;

    // Speed of the downward parallax motion
    const speed = 2;

    // Max distance it can move down
    const maxMove = 500; // px (change for more or less movement)

    // Calculate the new Y movement
    let y = scrollPos * speed;

    // Limit movement so it stops
    if (y > maxMove) y = maxMove;
    if (y < 0) y = 0;

    // Apply movement + keep wave animation
    intro.style.marginTop = `${y}px`;
});



let scrollPos = 0;

window.addEventListener('scroll', () => {
    const target = window.scrollY;
    scrollPos += (target - scrollPos) * 0.8; // smaller number = slower
    window.scrollTo(0, scrollPos);
});     


const section3 = document.querySelector('.section3');
const panel2 = document.getElementById('panel2');
const panel2text = document.getElementById('panel2text');

window.addEventListener('scroll', () => {
    const sectionTop = section3.offsetTop;
    const sectionHeight = section3.offsetHeight;
    const scrollPos = window.scrollY - sectionTop;

    let progress = Math.max(0, Math.min(1, scrollPos / sectionHeight));

    // smooth range
    const fadeStart = 0.01; 
    const fadeEnd   = 0.30; // smoother, longer range

    let opacityValue = 0;
    let moveValue = 0;

    if (progress <= fadeStart) {
        opacityValue = 0;
        moveValue = 40; // start lower (40px down)
    } 
    else if (progress >= fadeEnd) {
        opacityValue = 1;
        moveValue = 0; // natural position
    } 
    else {
        const t = (progress - fadeStart) / (fadeEnd - fadeStart);
        opacityValue = t;
        moveValue = 40 - (40 * t); // move upward from 40px → 0px
    }

    panel2.style.opacity = opacityValue;
    panel2text.style.opacity = opacityValue;

    panel2.style.transform = `translateY(${moveValue}px)`;
    panel2text.style.transform = `translateY(${moveValue}px)`;
});

const section4 = document.querySelector('.section4');
const panel3text = document.getElementById('panel3text');
const panel6text = document.getElementById('panel6text');

window.addEventListener('scroll', () => {
    const sectionTop = section4.offsetTop;
    const sectionHeight = section4.offsetHeight;
    const scrollPos = window.scrollY - sectionTop;

    let progress = Math.max(0, Math.min(1, scrollPos / sectionHeight));

    // Smooth fade range
    const fadeStart = 0.01;
    const fadeEnd   = 0.10;

    let opacityValue = 0;
    let moveValue = 40;

    if (progress <= fadeStart) {
        opacityValue = 0;
        moveValue = 40;  
    } 
    else if (progress >= fadeEnd) {
        opacityValue = 1;
        moveValue = 0;
    } 
    else {
        const t = (progress - fadeStart) / (fadeEnd - fadeStart);
        opacityValue = t;
        moveValue = 40 - (40 * t);
    }

    // APPLY to both text elements
    panel3text.style.opacity = opacityValue;
    panel3text.style.transform = `translateY(${moveValue}px)`;

    panel6text.style.opacity = opacityValue;
    panel6text.style.transform = `translateY(${moveValue}px)`;
});


const agh = document.getElementById('agh');
const ah = document.getElementById('ah');
const panel4 = document.getElementById('paneltxt');
const panel3 = document.getElementById('panel3');
const panel4txt = document.getElementById('panel4text');





const elements4 = [
    { el: ah, start: 0.02 },
    { el: panel4, start: 0.22 },
    { el: panel4txt, start: 0.42 }
];

window.addEventListener('scroll', () => {
    const sectionTop = section4.offsetTop;
    const sectionHeight = section4.offsetHeight;
    const scrollPos = window.scrollY - sectionTop;

    let progress = Math.max(0, Math.min(1, scrollPos / sectionHeight));

    elements4.forEach(item => {
        const element = item.el;
        const start = item.start;

        if (progress > start) {

            // smooth upward movement (only Y)
            let normTransform = (progress - start) / 0.15; 
            normTransform = Math.min(normTransform, 1);

            let translateY = 50 - (50 * normTransform);  
            element.style.transform = `translateY(${translateY}px)`;

            // fast fade-in (no fade-out)
            let normOpacity = (progress - start) / 0.08;
            element.style.opacity = Math.max(0, Math.min(normOpacity, 1));

        } else {
            // initial state
            element.style.opacity = 0;
            element.style.transform = 'translateY(50px)';
        }
    });
});




window.addEventListener('scroll', () => {
    const sectionTop = section4.offsetTop;
    const sectionHeight = section4.offsetHeight;

    const scrollPos = window.scrollY - sectionTop;

    let progress = Math.max(0, Math.min(1, scrollPos / sectionHeight));

    // Trigger at very small scroll (like The Boat)
    if (progress > 0.0000000000000000000000000000000001) {
        agh.style.opacity = "1";
        agh.style.transform = "translateY(0)";
    } else {
        agh.style.opacity = "0";
        agh.style.transform = "translateY(40px)";
    }
});


const section5 = document.querySelector('.section5');
const panel5text = document.getElementById('panel5text');

window.addEventListener('scroll', () => {
    const rect = section5.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // progress: 0 = section bottom at bottom of viewport, 1 = section top at top of viewport
    let progress = (windowHeight - rect.top) / (windowHeight + rect.height);
    progress = Math.max(0, Math.min(1, progress)); // clamp 0 → 1

    const start = 0.02;

    if (progress > start) {
        // Parallax motion: move text upward faster than scroll
        let norm = (progress - start) / (1 - start); // normalize 0→1
        let translateY = 50 - 50 * norm;
        panel5text.style.transform = `translateY(${translateY}px)`;

        // Fade-in
        let opacity = Math.min(1, norm * 3); // fades twice as fast

        panel5text.style.opacity = opacity;
    } else {
        panel5text.style.opacity = 0;
        panel5text.style.transform = 'translateY(50px)';
    }
});

const charsec = document.querySelector('.bgcharacter1');
const agony = document.getElementById('cagony');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const sectionTop = charsec.offsetTop;
    const sectionHeight = charsec.offsetHeight;

    if (scrollY >= sectionTop && scrollY <= sectionTop + sectionHeight) {
        let relativeScroll = scrollY - sectionTop;

        const maxMovement = sectionHeight;
        if (relativeScroll > maxMovement) relativeScroll = maxMovement;

        // Move down
        agony.style.top = -60 + relativeScroll * 0.1 + 'rem';

        // Fade in (first 30% of scroll)
        const fadeEnd = sectionHeight * 0.4;
        let opacity = relativeScroll / fadeEnd;
        if (opacity > 1) opacity = 1;

        agony.style.opacity = opacity;
    }
});




const ntoxin = document.getElementById('ntoxin');
const nbrock = document.getElementById('nbrock');
const bgc1 = document.querySelector('.bgcharacter1');

const elementsn = [
    { el: ntoxin, start: 0.0000, transformSpeed: 0.2, opacitySpeed: 0.1 },
    { el: nbrock, start: 0.2, transformSpeed: 0.2, opacitySpeed: 0.1 }
];

window.addEventListener('scroll', () => {
    const sectionTop = bgc1.offsetTop;
    const scrollPos = window.scrollY - sectionTop;

    let progress = Math.max(0, Math.min(1, scrollPos / window.innerHeight));

    elementsn.forEach(item => {
        const element = item.el;
        const start = item.start;
        const tSpeed = item.transformSpeed;
        const oSpeed = item.opacitySpeed;

        if (progress > start) {
            let normTransform = (progress - start) / tSpeed;
            normTransform = Math.min(normTransform, 1);
            element.style.transform =
                `scale(${1.2 - 0.2 * normTransform}) translateY(${0 - 0 * normTransform}px)`;
            let normOpacity = (progress - start) / oSpeed;
            element.style.opacity = Math.max(0, Math.min(normOpacity, 1));
        } else {
            element.style.opacity = 0;
            element.style.transform = 'scale(1.2) translateY(0px)';
        }
    });
});


// --- Second scroll listener for nvenom in .characterintro ---
const nvenom = document.getElementById('nvenom');
const c1 = document.querySelector('.characterintro');

const elementsm = [
    { el: nvenom, start: 0.9, transformSpeed: 0.2, opacitySpeed: 0.1 } // very fast, appears instantly
];

window.addEventListener('scroll', () => {
    const sectionTop = c1.offsetTop;
    const scrollPos = window.scrollY - sectionTop;

    let progress = Math.max(0, Math.min(1, scrollPos / window.innerHeight));

    elementsm.forEach(item => {
        const element = item.el;
        const start = item.start;
        const tSpeed = item.transformSpeed;
        const oSpeed = item.opacitySpeed;

        if (progress > start) {
            let normTransform = (progress - start) / tSpeed;
            normTransform = Math.min(normTransform, 1);
            element.style.transform =
                `scale(${1.2 - 0.2 * normTransform}) translateY(${0 - 0 * normTransform}px)`;
            let normOpacity = (progress - start) / oSpeed;
            element.style.opacity = Math.max(0, Math.min(normOpacity, 1));
        } else {
            element.style.opacity = 0;
            element.style.transform = 'scale(1.2) translateY(0px)';
        }
    });
});





const ncarnage = document.getElementById('ncarnage');
const nagony = document.getElementById('nagony');
const nphage = document.getElementById('nphage');
const nriot = document.getElementById('nriot');
const bgc2 = document.querySelector('.bgcharacter2');

const elementsb = [
    { el: ncarnage, start: 0.0000, transformSpeed: 0.2, opacitySpeed: 0.1 },
    { el: nagony, start: 0.2, transformSpeed: 0.3, opacitySpeed: 0.1 },
    { el: nphage, start: 0.3, transformSpeed: 0.3, opacitySpeed: 0.1 },
    { el: nriot, start: 0.4, transformSpeed: 0.3, opacitySpeed: 0.1 }
];

window.addEventListener('scroll', () => {
    const sectionTop = bgc2.offsetTop;
    const scrollPos = window.scrollY - sectionTop;

    let progress = Math.max(0, Math.min(1, scrollPos / window.innerHeight));

    elementsb.forEach(item => {
        const element = item.el;
        const start = item.start;
        const tSpeed = item.transformSpeed;
        const oSpeed = item.opacitySpeed;

        if (progress > start) {
            let normTransform = (progress - start) / tSpeed;
            normTransform = Math.min(normTransform, 1);
            element.style.transform =
                `scale(${1.2 - 0.2 * normTransform}) translateY(${0 - 0 * normTransform}px)`;
            let normOpacity = (progress - start) / oSpeed;
            element.style.opacity = Math.max(0, Math.min(normOpacity, 1));
        } else {
            element.style.opacity = 0;
            element.style.transform = 'scale(1.2) translateY(0px)';
        }
    });
});

const chybrid = document.getElementById('chybrid');
const nhybrid = document.getElementById('nhybrid');
const nsleeper = document.getElementById('nsleeper');
const bgc3 = document.querySelector('.bgcharacter3');

const elementsv = [
    { el: nhybrid, start: 0.2, transformSpeed: 0.2, opacitySpeed: 0.1 }, // very fast, appears instantly
    { el: chybrid, start: 0.1, transformSpeed: 0.2  , opacitySpeed: 0.1 },
    { el: nsleeper, start: 0.4, transformSpeed: 0.2, opacitySpeed: 0.1 }
];

window.addEventListener('scroll', () => {
    const sectionTop = bgc3.offsetTop;
    const scrollPos = window.scrollY - sectionTop;

    let progress = Math.max(0, Math.min(1, scrollPos / window.innerHeight));

    elementsv.forEach(item => {
        const element = item.el;
        const start = item.start;
        const tSpeed = item.transformSpeed;
        const oSpeed = item.opacitySpeed;

        if (progress > start) {
            let normTransform = (progress - start) / tSpeed;
            normTransform = Math.min(normTransform, 1);
            element.style.transform =
                `scale(${1.2 - 0.2 * normTransform}) translateY(${0 - 0 * normTransform}px)`;
            let normOpacity = (progress - start) / oSpeed;
            element.style.opacity = Math.max(0, Math.min(normOpacity, 1));
        } else {
            element.style.opacity = 0;
            element.style.transform = 'scale(1.2) translateY(0px)';
        }
    });
});


const nlasher = document.getElementById('nlasher');
const nanti = document.getElementById('nanti');
const bgc4 = document.querySelector('.bgcharacter4');

const elementsc = [
    { el: nlasher, start: 0.1, transformSpeed: 0.1, opacitySpeed: 0.1 },
    { el: nanti, start: 0.3, transformSpeed: 0.3, opacitySpeed: 0.1 }
];

window.addEventListener('scroll', () => {
    const sectionTop = bgc4.offsetTop;
    const scrollPos = window.scrollY - sectionTop;

    let progress = Math.max(0, Math.min(1, scrollPos / window.innerHeight));

    elementsc.forEach(item => {
        const element = item.el;
        const start = item.start;
        const tSpeed = item.transformSpeed;
        const oSpeed = item.opacitySpeed;

        if (progress > start) {
            let normTransform = (progress - start) / tSpeed;
            normTransform = Math.min(normTransform, 1);
            element.style.transform =
                `scale(${1.2 - 0.2 * normTransform}) translateY(${0 - 0 * normTransform}px)`;
            let normOpacity = (progress - start) / oSpeed;
            element.style.opacity = Math.max(0, Math.min(normOpacity, 1));
        } else {
            element.style.opacity = 0;
            element.style.transform = 'scale(1.2) translateY(0px)';
        }
    });
});
const vhead = document.getElementById('vhead');
const black = document.querySelector('.chapter');

// 🔧 CONTROLS
const speed = 0.05;       // lower = slower movement
const startTop = -30;     // starting position in rem
const maxTop = -20;       // where vhead should STOP (in rem)

// Add smooth transition via CSS
vhead.style.transition = 'top 0.5s ease-out';

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const sectionTop = black.offsetTop;
    const sectionHeight = black.offsetHeight;

    if (scrollY >= sectionTop && scrollY <= sectionTop + sectionHeight) {
        let relativeScroll = scrollY - sectionTop;

        // calculate movement
        let movement = startTop + relativeScroll * speed;

        // STOP vhead at maxTop
        if (movement > maxTop) movement = maxTop;

        vhead.style.top = movement + 'rem';
    }
});