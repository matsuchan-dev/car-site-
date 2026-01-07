document.addEventListener("DOMContentLoaded", () => {

    const targets = document.querySelectorAll(".fade-item, .fade-section");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-show");
            } else {
                entry.target.classList.remove("is-show");
            }
        });
    }, {
        threshold: 0.3
    });

    targets.forEach(target => observer.observe(target));
});