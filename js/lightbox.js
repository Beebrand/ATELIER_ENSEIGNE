// Lightbox pour la galerie
document.addEventListener('DOMContentLoaded', function() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = lightbox.querySelector('.lightbox-image');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    const lightboxPrev = lightbox.querySelector('.lightbox-prev');
    const lightboxNext = lightbox.querySelector('.lightbox-next');
    
    let currentImages = [];
    let currentIndex = 0;
    
    // Ouvrir la lightbox
    document.querySelectorAll('.lightbox-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Récupérer toutes les images de la galerie
            const gallery = this.closest('.galerie-grid');
            currentImages = Array.from(gallery.querySelectorAll('.lightbox-link'));
            
            // Trouver l'index de l'image cliquée
            currentIndex = currentImages.indexOf(this);
            
            // Afficher l'image
            openLightbox(this.href, this.getAttribute('data-title'));
        });
    });
    
    function openLightbox(src, caption) {
        lightboxImage.src = src;
        lightboxCaption.textContent = caption || '';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    function showNextImage() {
        currentIndex = (currentIndex + 1) % currentImages.length;
        const nextLink = currentImages[currentIndex];
        lightboxImage.src = nextLink.href;
        lightboxCaption.textContent = nextLink.getAttribute('data-title') || '';
    }
    
    function showPrevImage() {
        currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
        const prevLink = currentImages[currentIndex];
        lightboxImage.src = prevLink.href;
        lightboxCaption.textContent = prevLink.getAttribute('data-title') || '';
    }
    
    // Événements
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', showNextImage);
    lightboxPrev.addEventListener('click', showPrevImage);
    
    // Fermer avec Échap
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        
        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
            case 'ArrowLeft':
                showPrevImage();
                break;
        }
    });
    
    // Fermer en cliquant en dehors de l'image
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
});