// Custom Cursor Logic
const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Add hover effect to links and buttons
const interactables = document.querySelectorAll('a, button, .stack-card, .project-card, input, textarea');

interactables.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
});

// Scroll Reveal Animations
const revealElements = document.querySelectorAll('.fade-up');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
};

const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, observerOptions);

revealElements.forEach(el => revealObserver.observe(el));

// Form Submission Prevention (Frontend demo)
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = 'Sent Successfully!';
    btn.style.background = '#10b981'; // Green
    e.target.reset();
    
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = '';
    }, 3000);
});
