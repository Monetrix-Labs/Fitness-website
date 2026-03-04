// Sticky Navbar & Navbar background change on scroll
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {
        const elTop = el.getBoundingClientRect().top;

        if (elTop < triggerBottom) {
            el.classList.add('active');
        } else {
            // Optional: remove if you want it to re-animate when scrolling up
            // el.classList.remove('active'); 
        }
    });
};

// Listen for scroll events
window.addEventListener('scroll', revealOnScroll);

// Call once on load to reveal elements in view
window.addEventListener('load', revealOnScroll);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Form Submission (Simulated)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Show success state
        const originalBtnText = contactForm.querySelector('button').innerText;
        contactForm.querySelector('button').innerText = 'Sending...';
        contactForm.querySelector('button').disabled = true;

        setTimeout(() => {
            alert('Thank you for reaching out! Our team will contact you soon.');
            contactForm.reset();
            contactForm.querySelector('button').innerText = originalBtnText;
            contactForm.querySelector('button').disabled = false;
        }, 1500);
    });
}

// Stats counter logic (Optional enrichment)
// If we had stats like "10k+ Members", we could animate them here.

// Interactive cursor or subtle mouse movement effects could be added here for extra "wow" factor
// But we'll keep it clean and professional for now.
