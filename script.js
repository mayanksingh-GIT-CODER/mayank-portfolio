const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-links');
const navLinks = [...document.querySelectorAll('.nav-links a')];
const filterButtons = [...document.querySelectorAll('.filter-button')];
const projectCards = [...document.querySelectorAll('.project-card')];
const projectCount = document.querySelector('#project-count');
const backToTop = document.querySelector('.back-to-top');
const rotatingFocus = document.querySelector('.rotating-focus');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setMenu(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navMenu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
}

menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

window.addEventListener('resize', () => {
    if (window.innerWidth > 900) setMenu(false);
});

function filterProjects(filter) {
    let visible = 0;

    projectCards.forEach((card) => {
        const categories = card.dataset.category.split(' ');
        const shouldShow = filter === 'all' || categories.includes(filter);
        card.hidden = !shouldShow;
        if (shouldShow) visible += 1;
    });

    projectCount.textContent = String(visible);
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        filterButtons.forEach((item) => {
            item.classList.remove('active');
            item.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');
        filterProjects(button.dataset.filter);
    });
});

const observedSections = [...document.querySelectorAll('[data-section]')].filter((section) => section.id !== 'top');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
    });
}, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

observedSections.forEach((section) => sectionObserver.observe(section));

if (!prefersReducedMotion) {
    const focusItems = [
        '"reliable RAG systems"',
        '"human-centered computer vision"',
        '"safe agentic workflows"',
        '"full-stack AI products"'
    ];
    let focusIndex = 0;

    window.setInterval(() => {
        focusIndex = (focusIndex + 1) % focusItems.length;
        rotatingFocus.classList.add('changing');
        window.setTimeout(() => {
            rotatingFocus.textContent = focusItems[focusIndex];
            rotatingFocus.classList.remove('changing');
        }, 180);
    }, 2800);

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const suffix = counter.dataset.suffix || '';
            const startedAt = performance.now();
            const duration = 850;

            function updateCounter(now) {
                const progress = Math.min((now - startedAt) / duration, 1);
                counter.textContent = `${Math.round(target * progress)}${suffix}`;
                if (progress < 1) window.requestAnimationFrame(updateCounter);
            }

            window.requestAnimationFrame(updateCounter);
            observer.unobserve(counter);
        });
    }, { threshold: 0.8 });

    document.querySelectorAll('[data-target]').forEach((counter) => counterObserver.observe(counter));
}

window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 700);
}, { passive: true });

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

document.querySelector('#current-year').textContent = String(new Date().getFullYear());
