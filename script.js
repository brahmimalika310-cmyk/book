// Scroll Animation Logic
function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add("active");
        }
    });
}

// Initial check and scroll listener
window.addEventListener("scroll", reveal);
document.addEventListener("DOMContentLoaded", reveal);
