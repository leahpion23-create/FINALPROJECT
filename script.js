// SMOOTH SCROLL REVEAL

const revealElements = document.querySelectorAll(
    '.about-content, .skills-content, .services-content, .service-box, .contact-content, .contact-box'
);

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add('active');
        }
    });
}

revealElements.forEach((element) => {
    element.classList.add('reveal');
});

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);