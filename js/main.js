// Navigation mobile
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Fermer le menu en cliquant sur un lien
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            mobileMenuBtn?.classList.remove('active');
        });
    });
    
    // Dropdown sur mobile
    const dropdowns = document.querySelectorAll('.dropdown > a');
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                this.parentElement.classList.toggle('active');
            }
        });
    });
    
    // Tabs pour les services web
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Retirer active de tous
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabPanes.forEach(pane => pane.classList.remove('active'));
                
                // Ajouter active au bouton et au contenu correspondant
                this.classList.add('active');
                document.getElementById(tabId).classList.add('active');
            });
        });
    }
    
    // Form steps pour le devis
    const formSteps = document.querySelectorAll('.form-step');
    const nextButtons = document.querySelectorAll('.next-step');
    const prevButtons = document.querySelectorAll('.prev-step');
    
    if (nextButtons.length > 0) {
        nextButtons.forEach(button => {
            button.addEventListener('click', function() {
                const currentStep = this.closest('.form-step');
                const nextStepId = this.getAttribute('data-next');
                
                currentStep.classList.remove('active');
                document.getElementById(nextStepId).classList.add('active');
                
                // Mettre à jour les steps indicators
                updateStepIndicators(nextStepId);
            });
        });
    }
    
    if (prevButtons.length > 0) {
        prevButtons.forEach(button => {
            button.addEventListener('click', function() {
                const currentStep = this.closest('.form-step');
                const prevStepId = this.getAttribute('data-prev');
                
                currentStep.classList.remove('active');
                document.getElementById(prevStepId).classList.add('active');
                
                // Mettre à jour les steps indicators
                updateStepIndicators(prevStepId);
            });
        });
    }
    
    function updateStepIndicators(stepId) {
        const steps = document.querySelectorAll('.devis-steps .step');
        steps.forEach((step, index) => {
            step.classList.remove('active');
            if (stepId === `step${index + 1}`) {
                step.classList.add('active');
            }
        });
    }
    
    // Formulaire de devis
    const devisForm = document.getElementById('devisForm');
    if (devisForm) {
        devisForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulation d'envoi
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Envoi en cours...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                // Cacher le formulaire et montrer le message de succès
                document.querySelectorAll('.form-step').forEach(step => {
                    step.style.display = 'none';
                });
                
                const successMessage = document.getElementById('successMessage');
                if (successMessage) {
                    successMessage.style.display = 'block';
                }
                
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Optionnel: Envoyer les données au serveur
                // const formData = new FormData(this);
                // fetch('/api/devis', { method: 'POST', body: formData })
                //   .then(response => response.json())
                //   .then(data => console.log(data));
                
            }, 1500);
        });
    }
    
    // Animation au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const animatedElements = document.querySelectorAll('.service-card, .process-step, .realisation-item');
    animatedElements.forEach(el => observer.observe(el));
});

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const nav = document.querySelector(".main-nav");

  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      nav.classList.toggle("open");
    });
  }
});

// ===== FONCTIONS UTILITAIRES =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== NAVIGATION MOBILE =====
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            this.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });
    }
    
    // Fermer le menu en cliquant sur un lien
    const navLinks = document.querySelectorAll('.main-nav a:not(.dropdown > a)');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            mobileMenuBtn?.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });
    
    // Dropdown sur mobile
    const dropdowns = document.querySelectorAll('.dropdown > a');
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const parent = this.parentElement;
                parent.classList.toggle('active');
                
                // Fermer les autres dropdowns
                dropdowns.forEach(other => {
                    if (other !== this) {
                        other.parentElement.classList.remove('active');
                    }
                });
            }
        });
    });
    
    // Fermer le menu en cliquant à l'extérieur
    document.addEventListener('click', function(e) {
        if (!mainNav.contains(e.target) && !mobileMenuBtn?.contains(e.target)) {
            mainNav.classList.remove('active');
            mobileMenuBtn?.classList.remove('active');
            document.body.classList.remove('no-scroll');
            
            // Fermer les dropdowns
            document.querySelectorAll('.dropdown').forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });

    // ===== TABS POUR LES SERVICES WEB =====
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Retirer active de tous
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabPanes.forEach(pane => pane.classList.remove('active'));
                
                // Ajouter active au bouton et au contenu correspondant
                this.classList.add('active');
                document.getElementById(tabId).classList.add('active');
                
                // Animation d'entrée
                const activePane = document.getElementById(tabId);
                activePane.style.opacity = '0';
                activePane.style.transform = 'translateY(10px)';
                
                setTimeout(() => {
                    activePane.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                    activePane.style.opacity = '1';
                    activePane.style.transform = 'translateY(0)';
                }, 50);
            });
        });
        
        // Activer le premier tab par défaut
        if (tabButtons[0]) {
            tabButtons[0].click();
        }
    }
    
    // ===== FORM STEPS POUR LE DEVIS =====
    const formSteps = document.querySelectorAll('.form-step');
    const nextButtons = document.querySelectorAll('.next-step');
    const prevButtons = document.querySelectorAll('.prev-step');
    const stepIndicators = document.querySelectorAll('.devis-steps .step');
    
    function updateStepIndicators(stepId) {
        stepIndicators.forEach((step, index) => {
            step.classList.remove('active');
            if (stepId === `step${index + 1}`) {
                step.classList.add('active');
            }
        });
    }
    
    if (nextButtons.length > 0) {
        nextButtons.forEach(button => {
            button.addEventListener('click', function() {
                const currentStep = this.closest('.form-step');
                const nextStepId = this.getAttribute('data-next');
                
                // Validation basique
                const inputs = currentStep.querySelectorAll('input[required], select[required], textarea[required]');
                let isValid = true;
                
                inputs.forEach(input => {
                    if (!input.value.trim()) {
                        isValid = false;
                        input.classList.add('error');
                        
                        // Ajouter un message d'erreur
                        if (!input.nextElementSibling?.classList.contains('error-message')) {
                            const errorMsg = document.createElement('span');
                            errorMsg.className = 'error-message';
                            errorMsg.textContent = 'Ce champ est obligatoire';
                            errorMsg.style.color = 'red';
                            errorMsg.style.fontSize = '0.8rem';
                            errorMsg.style.display = 'block';
                            errorMsg.style.marginTop = '5px';
                            input.parentNode.appendChild(errorMsg);
                        }
                    } else {
                        input.classList.remove('error');
                        const errorMsg = input.parentNode.querySelector('.error-message');
                        if (errorMsg) errorMsg.remove();
                    }
                });
                
                if (!isValid) {
                    return;
                }
                
                // Animation de transition
                currentStep.style.opacity = '0';
                currentStep.style.transform = 'translateX(-20px)';
                
                setTimeout(() => {
                    currentStep.classList.remove('active');
                    const nextStep = document.getElementById(nextStepId);
                    nextStep.classList.add('active');
                    
                    nextStep.style.opacity = '0';
                    nextStep.style.transform = 'translateX(20px)';
                    
                    setTimeout(() => {
                        nextStep.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                        nextStep.style.opacity = '1';
                        nextStep.style.transform = 'translateX(0)';
                        
                        // Scroller en haut du formulaire
                        nextStep.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 50);
                    
                    updateStepIndicators(nextStepId);
                }, 300);
            });
        });
    }
    
    if (prevButtons.length > 0) {
        prevButtons.forEach(button => {
            button.addEventListener('click', function() {
                const currentStep = this.closest('.form-step');
                const prevStepId = this.getAttribute('data-prev');
                
                // Animation de transition
                currentStep.style.opacity = '0';
                currentStep.style.transform = 'translateX(20px)';
                
                setTimeout(() => {
                    currentStep.classList.remove('active');
                    const prevStep = document.getElementById(prevStepId);
                    prevStep.classList.add('active');
                    
                    prevStep.style.opacity = '0';
                    prevStep.style.transform = 'translateX(-20px)';
                    
                    setTimeout(() => {
                        prevStep.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                        prevStep.style.opacity = '1';
                        prevStep.style.transform = 'translateX(0)';
                    }, 50);
                    
                    updateStepIndicators(prevStepId);
                }, 300);
            });
        });
    }
    
    // ===== FORMULAIRE DE DEVIS =====
    const devisForm = document.getElementById('devisForm');
    if (devisForm) {
        // Validation en temps réel
        const inputs = devisForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });
        });
        
        function validateField(field) {
            const value = field.value.trim();
            const errorMsg = field.parentNode.querySelector('.error-message');
            
            // Supprimer les messages d'erreur existants
            if (errorMsg) errorMsg.remove();
            field.classList.remove('error');
            
            // Validation spécifique par type de champ
            if (field.hasAttribute('required') && !value) {
                showError(field, 'Ce champ est obligatoire');
                return false;
            }
            
            if (field.type === 'email' && value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    showError(field, 'Veuillez entrer une adresse email valide');
                    return false;
                }
            }
            
            if (field.type === 'tel' && value) {
                const phoneRegex = /^[0-9\s\-\.\+\(\)]{10,}$/;
                if (!phoneRegex.test(value)) {
                    showError(field, 'Veuillez entrer un numéro de téléphone valide');
                    return false;
                }
            }
            
            return true;
        }
        
        function showError(field, message) {
            field.classList.add('error');
            const errorMsg = document.createElement('span');
            errorMsg.className = 'error-message';
            errorMsg.textContent = message;
            errorMsg.style.color = 'red';
            errorMsg.style.fontSize = '0.8rem';
            errorMsg.style.display = 'block';
            errorMsg.style.marginTop = '5px';
            field.parentNode.appendChild(errorMsg);
        }
        
        devisForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Valider tous les champs
            let isValid = true;
            const fields = this.querySelectorAll('input[required], select[required], textarea[required]');
            
            fields.forEach(field => {
                if (!validateField(field)) {
                    isValid = false;
                }
            });
            
            if (!isValid) {
                // Scroller vers la première erreur
                const firstError = this.querySelector('.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }
            
            // Simulation d'envoi
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            const originalHTML = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<span class="spinner"></span> Envoi en cours...';
            submitBtn.disabled = true;
            
            // Récupérer les données du formulaire
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Simuler un délai d'envoi
            setTimeout(() => {
                // Cacher le formulaire et montrer le message de succès
                document.querySelectorAll('.form-step').forEach(step => {
                    step.style.display = 'none';
                });
                
                const successMessage = document.getElementById('successMessage');
                if (successMessage) {
                    successMessage.style.display = 'block';
                    
                    // Afficher un récapitulatif
                    const recap = successMessage.querySelector('#recapData');
                    if (recap) {
                        recap.innerHTML = `
                            <p><strong>Service:</strong> ${data.service || 'Non spécifié'}</p>
                            <p><strong>Nom:</strong> ${data.nom || 'Non spécifié'}</p>
                            <p><strong>Email:</strong> ${data.email || 'Non spécifié'}</p>
                            <p><strong>Téléphone:</strong> ${data.telephone || 'Non spécifié'}</p>
                        `;
                    }
                }
                
                // Réinitialiser le bouton
                submitBtn.innerHTML = originalHTML;
                submitBtn.disabled = false;
                
                // Envoyer les données au serveur (à décommenter en production)
                /*
                fetch('/api/devis', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                })
                .then(response => response.json())
                .then(result => {
                    console.log('Success:', result);
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('Une erreur est survenue. Veuillez réessayer.');
                });
                */
                
            }, 2000);
        });
    }
    
    // ===== FILTRES RÉALISATIONS =====
    const filtreBtns = document.querySelectorAll('.filtre-btn');
    const projetCards = document.querySelectorAll('.projet-card');
    
    if (filtreBtns.length > 0) {
        filtreBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Mettre à jour le bouton actif
                filtreBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Filtrer les projets
                projetCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filter === 'all' || category === filter) {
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
                
                // Afficher un message si aucun résultat
                setTimeout(() => {
                    const visibleCards = document.querySelectorAll('.projet-card[style*="display: block"]');
                    const noResults = document.getElementById('noResults');
                    
                    if (visibleCards.length === 0 && noResults) {
                        noResults.style.display = 'block';
                    } else if (noResults) {
                        noResults.style.display = 'none';
                    }
                }, 350);
            });
        });
        
        // Activer "tous" par défaut
        const allBtn = document.querySelector('.filtre-btn[data-filter="all"]');
        if (allBtn) allBtn.click();
    }
    
    // ===== LIGHTBOX GALERIE =====
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImage');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    const galleryItems = document.querySelectorAll('.projet-image, .vehicule-galerie-item, .realisation-item img');
    
    let currentImageIndex = 0;
    const images = [];
    
    // Récupérer toutes les images de la galerie
    galleryItems.forEach((item, index) => {
        const img = item.tagName === 'IMG' ? item : item.querySelector('img');
        if (img) {
            images.push({
                src: img.src,
                alt: img.alt,
                element: item
            });
            
            item.style.cursor = 'pointer';
            item.addEventListener('click', () => openLightbox(index));
        }
    });
    
    function openLightbox(index) {
        currentImageIndex = index;
        updateLightboxImage();
        lightbox.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    function updateLightboxImage() {
        if (images[currentImageIndex]) {
            lightboxImg.src = images[currentImageIndex].src;
            lightboxImg.alt = images[currentImageIndex].alt;
        }
    }
    
    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateLightboxImage();
    }
    
    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateLightboxImage();
    }
    
    // Événements lightbox
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxNext) lightboxNext.addEventListener('click', nextImage);
    if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Navigation au clavier
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === 'block') {
            switch(e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowRight':
                    nextImage();
                    break;
                case 'ArrowLeft':
                    prevImage();
                    break;
            }
        }
    });
    
    // ===== SLIDER TÉMOIGNAGES =====
    const temoignages = document.querySelectorAll('.temoignage');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    let currentSlide = 0;
    
    function showSlide(index) {
        // Gérer les limites
        if (index >= temoignages.length) currentSlide = 0;
        else if (index < 0) currentSlide = temoignages.length - 1;
        else currentSlide = index;
        
        // Cacher tous les témoignages
        temoignages.forEach(temoignage => {
            temoignage.classList.remove('active');
            temoignage.style.opacity = '0';
            temoignage.style.transform = 'translateX(20px)';
        });
        
        // Mettre à jour les dots
        dots.forEach((dot, i) => {
            dot.classList.remove('active');
            if (i === currentSlide) dot.classList.add('active');
        });
        
        // Afficher le témoignage courant
        const currentTemoignage = temoignages[currentSlide];
        currentTemoignage.classList.add('active');
        
        setTimeout(() => {
            currentTemoignage.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            currentTemoignage.style.opacity = '1';
            currentTemoignage.style.transform = 'translateX(0)';
        }, 50);
    }
    
    // Événements slider
    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    
    // Navigation par dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });
    
    // Auto-play
    let slideInterval = setInterval(() => showSlide(currentSlide + 1), 5000);
    
    // Arrêter l'auto-play au hover
    const sliderContainer = document.querySelector('.temoignages-slider');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
        sliderContainer.addEventListener('mouseleave', () => {
            slideInterval = setInterval(() => showSlide(currentSlide + 1), 5000);
        });
    }
    
    // Initialiser le slider
    if (temoignages.length > 0) {
        showSlide(0);
    }
    
    // ===== MODAL RENDEZ-VOUS =====
    const modal = document.getElementById('rdvModal');
    const modalTriggers = document.querySelectorAll('.open-modal');
    const modalClose = document.querySelector('.modal-close');
    
    if (modal) {
        // Ouvrir modal
        modalTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            });
        });
        
        // Fermer modal
        if (modalClose) {
            modalClose.addEventListener('click', () => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
        
        // Fermer avec Echap
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
        
        // Formulaire modal
        const modalForm = modal.querySelector('form');
        if (modalForm) {
            modalForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Simuler l'envoi
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Prise de rendez-vous...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    alert('Rendez-vous demandé avec succès ! Nous vous contacterons pour confirmation.');
                    modal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                    modalForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 1500);
            });
        }
    }
    
    // ===== CALCULATRICE TEXTILE =====
    const calculatriceForm = document.getElementById('calculatriceTextile');
    if (calculatriceForm) {
        const quantiteInput = calculatriceForm.querySelector('input[name="quantite"]');
        const prixElement = calculatriceForm.querySelector('.prix-estime');
        const basePrice = 12.50; // Prix de base par unité
        
        function updatePrice() {
            const quantite = parseInt(quantiteInput.value) || 0;
            const type = calculatriceForm.querySelector('select[name="type-textile"]').value;
            const impression = calculatriceForm.querySelector('select[name="type-impression"]').value;
            
            // Calculer le prix
            let pricePerUnit = basePrice;
            
            // Ajustements selon les options
            if (type === 'polos') pricePerUnit *= 1.2;
            if (type === 'sweats') pricePerUnit *= 1.5;
            if (type === 'casquettes') pricePerUnit *= 0.8;
            
            if (impression === 'broderie') pricePerUnit += 3.50;
            if (impression === 'flocage') pricePerUnit += 2.00;
            
            // Remise quantitée
            let remise = 0;
            if (quantite >= 100) remise = 0.15;
            else if (quantite >= 50) remise = 0.10;
            else if (quantite >= 20) remise = 0.05;
            
            const total = (pricePerUnit * quantite) * (1 - remise);
            
            // Mettre à jour l'affichage
            if (prixElement) {
                prixElement.textContent = `${total.toFixed(2)}€`;
                
                // Afficher le détail
                const detail = calculatriceForm.querySelector('.prix-detail');
                if (detail) {
                    detail.innerHTML = `
                        <small>Prix unitaire: ${pricePerUnit.toFixed(2)}€ × ${quantite} pièces</small><br>
                        <small>Remise: ${(remise * 100)}%</small>
                    `;
                }
            }
        }
        
        // Événements de mise à jour
        calculatriceForm.querySelectorAll('input, select').forEach(input => {
            input.addEventListener('input', updatePrice);
            input.addEventListener('change', updatePrice);
        });
        
        // Initialiser
        updatePrice();
    }
    
    // ===== ANIMATION AU SCROLL =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Pour les statistiques, animer le compteur
                if (entry.target.classList.contains('stat-number')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const animatedElements = document.querySelectorAll(
        '.service-card, .process-step, .realisation-item, .stat-number, .feature-item, .assurance-item'
    );
    animatedElements.forEach(el => observer.observe(el));
    
    // Fonction d'animation de compteur
    function animateCounter(element) {
        const finalValue = parseInt(element.textContent);
        let currentValue = 0;
        const increment = finalValue / 50;
        const duration = 1500;
        const stepTime = duration / 50;
        
        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= finalValue) {
                element.textContent = finalValue + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(currentValue) + '+';
            }
        }, stepTime);
    }
    
    // ===== VALIDATION FORMULAIRE CONTACT =====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validation
            const email = this.querySelector('input[type="email"]');
            const consent = this.querySelector('input[type="checkbox"]');
            
            let isValid = true;
            
            if (email && !validateEmail(email.value)) {
                email.classList.add('error');
                isValid = false;
            }
            
            if (consent && !consent.checked) {
                consent.classList.add('error');
                isValid = false;
            }
            
            if (!isValid) {
                alert('Veuillez corriger les erreurs dans le formulaire.');
                return;
            }
            
            // Envoi du formulaire
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Envoi en cours...';
            submitBtn.disabled = true;
            
            // Simulation d'envoi
            setTimeout(() => {
                alert('Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
        
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }
    }
    
    // ===== PAGINATION RÉALISATIONS =====
    const pageBtns = document.querySelectorAll('.page-btn');
    pageBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            
            // Mettre à jour les boutons actifs
            pageBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Simuler le chargement de page
            const gallery = document.querySelector('.galerie-grid');
            gallery.style.opacity = '0.5';
            
            setTimeout(() => {
                // Ici, vous chargeriez les données de la page via AJAX
                // fetch(`/api/realisations?page=${page}`)
                //     .then(response => response.json())
                //     .then(data => {
                //         // Mettre à jour la galerie
                //         gallery.innerHTML = data.html;
                //         gallery.style.opacity = '1';
                //     });
                
                gallery.style.opacity = '1';
            }, 500);
        });
    });
    
    // ===== BOUTIQUE - AJOUT AU PANIER =====
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCount = document.querySelector('.cart-count');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            const productName = this.getAttribute('data-product-name');
            const productPrice = this.getAttribute('data-product-price');
            
            // Animation du bouton
            this.classList.add('adding');
            setTimeout(() => this.classList.remove('adding'), 300);
            
            // Mettre à jour le compteur du panier
            if (cartCount) {
                let count = parseInt(cartCount.textContent) || 0;
                count++;
                cartCount.textContent = count;
                cartCount.style.animation = 'bounce 0.5s';
                setTimeout(() => cartCount.style.animation = '', 500);
            }
            
            // Ajouter au localStorage
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    id: productId,
                    name: productName,
                    price: parseFloat(productPrice),
                    quantity: 1
                });
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            
            // Notification
            showNotification(`${productName} ajouté au panier !`);
        });
    });
    
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary-color);
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 9999;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
    
    // ===== RECHERCHE EN TEMPS RÉEL =====
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(function() {
            const searchTerm = this.value.toLowerCase();
            
            // Filtrer les produits/services
            const items = document.querySelectorAll('.product-card, .service-card');
            
            items.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        }, 300));
    }
});

// ===== ANIMATIONS CSS =====
// Ajouter les animations CSS dynamiquement
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.3); }
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .adding {
        animation: pulse 0.3s ease;
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    .error {
        border-color: red !important;
    }
    
    .no-scroll {
        overflow: hidden;
    }
    
    .spinner {
        display: inline-block;
        width: 16px;
        height: 16px;
        border: 2px solid #fff;
        border-radius: 50%;
        border-top-color: transparent;
        animation: spin 1s linear infinite;
        margin-right: 8px;
        vertical-align: middle;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);
