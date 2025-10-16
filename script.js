// ===== Smooth Scroll with Offset =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Active Navigation Link on Scroll =====
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

const observerOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
};

const observerCallback = (entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('id');

            // Remove active class from all nav links
            navLinks.forEach(link => {
                link.classList.remove('active');
            });

            // Add active class to current nav link
            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
};

const observer = new IntersectionObserver(observerCallback, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// ===== Initialize First Section as Active =====
window.addEventListener('load', () => {
    const firstNavLink = document.querySelector('.nav-link');
    if (firstNavLink) {
        firstNavLink.classList.add('active');
    }

    // Profile image fade-in animation
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.style.opacity = '0';
        profileImage.style.transform = 'scale(0.8)';

        setTimeout(() => {
            profileImage.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            profileImage.style.opacity = '1';
            profileImage.style.transform = 'scale(1)';
        }, 200);
    }
});

// ===== Cursor Effect (Optional) =====
const cursor = document.createElement('div');
cursor.className = 'cursor-follower';
cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border: 2px solid rgba(100, 255, 218, 0.5);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.15s ease-out;
    display: none;
`;

document.body.appendChild(cursor);

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

// Only show cursor on desktop
if (window.innerWidth > 768) {
    cursor.style.display = 'block';

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;

        cursorX += dx * 0.1;
        cursorY += dy * 0.1;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Hover effect on links
    const allLinks = document.querySelectorAll('a, button');
    allLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursor.style.borderColor = 'rgba(100, 255, 218, 1)';
        });

        link.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.borderColor = 'rgba(100, 255, 218, 0.5)';
        });
    });
}

// ===== Keyboard Navigation =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();

        const currentActive = document.querySelector('.nav-link.active');
        if (!currentActive) return;

        const allNavLinks = Array.from(navLinks);
        const currentIndex = allNavLinks.indexOf(currentActive);

        let nextIndex;
        if (e.key === 'ArrowDown') {
            nextIndex = (currentIndex + 1) % allNavLinks.length;
        } else {
            nextIndex = (currentIndex - 1 + allNavLinks.length) % allNavLinks.length;
        }

        const nextLink = allNavLinks[nextIndex];
        const targetId = nextLink.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// ===== Performance: Reduce Motion for Users =====
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    document.querySelectorAll('*').forEach(element => {
        element.style.animation = 'none';
        element.style.transition = 'none';
    });
}

// ===== Easter Egg: Console Message =====
console.log('%c안녕하세요! 👋', 'color: #64ffda; font-size: 24px; font-weight: bold;');
console.log('%c개발자 도구를 열어보셨네요! 저도 코드 탐구를 좋아합니다. 😊', 'color: #8892b0; font-size: 14px;');
console.log('%c이 페이지는 Brittany Chiang의 디자인에서 영감을 받았습니다.', 'color: #a8b2d1; font-size: 12px;');
console.log('%chttps://brittanychiang.com/', 'color: #64ffda; font-size: 12px;');

// ===== Scroll Progress Indicator =====
const createScrollIndicator = () => {
    const indicator = document.createElement('div');
    indicator.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #64ffda, #f57dff);
        z-index: 10000;
        transform-origin: left;
        transform: scaleX(0);
        transition: transform 0.1s ease-out;
    `;
    document.body.appendChild(indicator);

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = scrollTop / docHeight;

        indicator.style.transform = `scaleX(${scrollPercent})`;
        indicator.style.width = '100%';
    });
};

createScrollIndicator();

// ===== Fade In on Scroll Animation =====
const fadeElements = document.querySelectorAll('.personality-item-card, .experience-item, .future-section');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';

            setTimeout(() => {
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);

            fadeObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

fadeElements.forEach(element => {
    fadeObserver.observe(element);
});

// ===== Mobile Navigation Toggle (if needed) =====
const createMobileNav = () => {
    if (window.innerWidth <= 768) {
        const nav = document.querySelector('.navigation');
        if (nav) {
            nav.style.display = 'none';
        }
    }
};

createMobileNav();
window.addEventListener('resize', createMobileNav);

console.log('✨ 페이지가 로드되었습니다!');
