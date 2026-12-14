// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
}));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Typing effect (no external library)
const phrases = ['Odoo modules', 'API integrations', 'ERP workflows', 'business solutions'];
const el = document.getElementById('typed');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) {
    let p = 0, i = 0, deleting = false;
    (function tick() {
        const word = phrases[p];
        el.textContent = word.slice(0, i);
        let delay = deleting ? 40 : 85;
        if (!deleting && i === word.length) { deleting = true; delay = 1600; }
        else if (deleting && i === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 350; }
        i += deleting ? -1 : 1;
        setTimeout(tick, delay);
    })();
}

// Reveal on scroll
const targets = document.querySelectorAll('.section .wrap > *, .stat, .job, .project, .skill-card, .edu-card');
targets.forEach(t => t.classList.add('reveal'));
if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    targets.forEach(t => io.observe(t));
} else {
    targets.forEach(t => t.classList.add('in'));
}
