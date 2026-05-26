document.addEventListener('DOMContentLoaded', () => {
    // Current Active Language
    let currentLang = 'en';

    // 1. Language Toggle Logic
    const langBtns = document.querySelectorAll('.lang-btn');
    const updateLanguage = (lang) => {
        currentLang = lang;
        document.documentElement.lang = lang;
        
        // Update language buttons active state
        langBtns.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Translate text Content
        const elementsToTranslate = document.querySelectorAll('[data-en][data-fr]');
        elementsToTranslate.forEach(el => {
            const translation = el.getAttribute(`data-${lang}`);
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translation;
            } else if (el.tagName === 'OPTION') {
                el.textContent = translation;
            } else {
                el.innerHTML = translation;
            }
        });
    };

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const selectedLang = btn.getAttribute('data-lang');
            updateLanguage(selectedLang);
        });
    });

    // 2. Mobile Navbar Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinksList = document.querySelector('.nav-links');
    
    if (menuToggle && navLinksList) {
        menuToggle.addEventListener('click', () => {
            navLinksList.classList.toggle('mobile-active');
            menuToggle.classList.toggle('open');
            // Toggle hamburger animation
            const bars = menuToggle.querySelectorAll('.bar');
            bars[0].style.transform = menuToggle.classList.contains('open') ? 'rotate(45deg) translate(6px, 6px)' : '';
            bars[1].style.opacity = menuToggle.classList.contains('open') ? '0' : '1';
            bars[2].style.transform = menuToggle.classList.contains('open') ? 'rotate(-45deg) translate(5px, -5px)' : '';
        });

        // Close menu when link is clicked
        const navItems = navLinksList.querySelectorAll('a');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinksList.classList.remove('mobile-active');
                menuToggle.classList.remove('open');
                const bars = menuToggle.querySelectorAll('.bar');
                bars[0].style.transform = '';
                bars[1].style.opacity = '1';
                bars[2].style.transform = '';
            });
        });
    }

    // 3. Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 4. Parallax Effect on Hero
    const heroImage = document.querySelector('.hero-image');
    window.addEventListener('scroll', () => {
        if (heroImage) {
            let offset = window.scrollY;
            heroImage.style.transform = `translateY(${offset * 0.4}px)`;
        }
    });

    // 5. Scroll Reveal Intersection Observer
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // 6. Experience Section Gallery Thumbnails
    const thumbs = document.querySelectorAll('.thumb');
    const featuredImg = document.getElementById('gallery-featured');
    const galleryTitle = document.getElementById('gallery-title');
    const galleryDesc = document.getElementById('gallery-desc');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            // Remove active class from other thumbnails
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');

            // Get thumbnail data
            const imgPath = thumb.getAttribute('data-img');
            const titleEn = thumb.getAttribute('data-title-en');
            const titleFr = thumb.getAttribute('data-title-fr');
            const descEn = thumb.getAttribute('data-desc-en');
            const descFr = thumb.getAttribute('data-desc-fr');

            // Apply updates
            if (featuredImg) {
                featuredImg.style.opacity = 0;
                setTimeout(() => {
                    featuredImg.src = imgPath;
                    featuredImg.style.opacity = 1;
                }, 200);
            }

            if (galleryTitle) {
                galleryTitle.setAttribute('data-en', titleEn);
                galleryTitle.setAttribute('data-fr', titleFr);
                galleryTitle.innerHTML = currentLang === 'en' ? titleEn : titleFr;
            }

            if (galleryDesc) {
                galleryDesc.setAttribute('data-en', descEn);
                galleryDesc.setAttribute('data-fr', descFr);
                galleryDesc.innerHTML = currentLang === 'en' ? descEn : descFr;
            }
        });
    });

    // 7. FAQ Accordion Toggle
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const faqItem = btn.parentElement;
            const faqAnswer = faqItem.querySelector('.faq-answer');
            const isActive = faqItem.classList.contains('active');

            // Close all open FAQs
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Toggle active state
            if (!isActive) {
                faqItem.classList.add('active');
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
            }
        });
    });

    // 8. Simulated Booking and Newsletter Submissions
    const quickBookingForm = document.querySelector('.quick-booking-form');
    if (quickBookingForm) {
        quickBookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const date = document.getElementById('booking-date').value;
            const program = document.getElementById('booking-program').value;
            const alertMsg = currentLang === 'en' 
                ? `Booking inquiry registered for ${date} (Program: ${program}). We will contact you soon!`
                : `Demande d'inscription enregistrée pour le ${date} (Programme: ${program}). Nous vous contacterons bientôt !`;
            alert(alertMsg);
            quickBookingForm.reset();
        });
    }

    const bookingForm = document.querySelector('.booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const alertMsg = currentLang === 'en'
                ? "Your surf booking request has been submitted successfully! Check your email or phone for confirmation details."
                : "Votre demande de réservation a été soumise avec succès ! Vérifiez votre e-mail ou téléphone pour confirmation.";
            alert(alertMsg);
            bookingForm.reset();
        });
    }

    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const alertMsg = currentLang === 'en'
                ? "Awesome! You are now subscribed to the swell alerts and community newsletter."
                : "Super ! Vous êtes maintenant inscrit aux alertes de houle et à la lettre d'information.";
            alert(alertMsg);
            newsletterForm.reset();
        });
    }
});
