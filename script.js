// Menu mobile (caso queira expandir depois)
document.addEventListener('DOMContentLoaded', () => {
    console.log('%c🌱 Agro Forte - Futuro Sustentável carregado com sucesso!', 'color: #10b981; font-weight: bold;');
    
    // Scroll suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
