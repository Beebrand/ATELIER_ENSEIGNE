// Galerie filtrée
document.addEventListener('DOMContentLoaded', function() {
    const filtreBtns = document.querySelectorAll('.filtre-btn');
    const projetCards = document.querySelectorAll('.projet-card');
    
    // Filtrage des projets
    filtreBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Retirer active de tous les boutons
            filtreBtns.forEach(b => b.classList.remove('active'));
            
            // Ajouter active au bouton cliqué
            this.classList.add('active');
            
            const categorie = this.getAttribute('data-categorie');
            
            // Filtrer les projets
            projetCards.forEach(card => {
                if (categorie === 'tous' || card.getAttribute('data-categorie') === categorie) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Pagination
    const pageBtns = document.querySelectorAll('.page-btn');
    
    pageBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            pageBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Ici, normalement on chargerait la page suivante via AJAX
            // Pour l'exemple, on simule un chargement
            const galerie = document.querySelector('.galerie-grid');
            galerie.style.opacity = '0.5';
            
            setTimeout(() => {
                galerie.style.opacity = '1';
            }, 300);
        });
    });
    
    // Slider de témoignages
    const temoignages = document.querySelectorAll('.temoignage');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    let currentSlide = 0;
    
    function showSlide(index) {
        // Masquer tous les témoignages
        temoignages.forEach(t => t.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        
        // Afficher le témoignage courant
        temoignages[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    
    function nextSlide() {
        let next = currentSlide + 1;
        if (next >= temoignages.length) next = 0;
        showSlide(next);
    }
    
    function prevSlide() {
        let prev = currentSlide - 1;
        if (prev < 0) prev = temoignages.length - 1;
        showSlide(prev);
    }
    
    // Événements
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    // Cliquer sur les dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });
    
    // Auto-play
    setInterval(nextSlide, 5000);
});