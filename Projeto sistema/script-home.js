// Botão de Pânico (Redireciona para o Google rápido)
document.getElementById('panic-btn').addEventListener('click', () => {
    window.location.href = "https://www.google.com";
});

const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

// Aplica a animação inicial em todos os cards e seções
document.querySelectorAll('.card, .info-card, .stat-item').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease-out";
    observer.observe(el);
});