/* ============================================
   EXCELÊNCIA CONTÁBIL - JavaScript Puro
   Interações, Animações e Funcionalidades
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // ===== HEADER SCROLL EFFECT =====
    const header = document.getElementById('header');
    const backToTop = document.getElementById('backToTop');

    function handleScroll() {
        const scrollY = window.scrollY;

        // Header background on scroll
        if (scrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top button
        if (scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        // Active nav link based on scroll position
        updateActiveNavLink();
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Back to top click
    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===== MOBILE NAVIGATION =====
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav__link');

    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        nav.classList.toggle('open');
        document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
    });

    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            nav.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // ===== ACTIVE NAV LINK ON SCROLL =====
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.scrollY + 150;

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector('.nav__link[href="#' + sectionId + '"]');

            if (navLink) {
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    navLinks.forEach(function (l) { l.classList.remove('active'); });
                    navLink.classList.add('active');
                }
            }
        });
    }

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== SCROLL ANIMATIONS (Intersection Observer) =====
    const animatedElements = document.querySelectorAll('[data-animate]');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        // Fallback for older browsers
        animatedElements.forEach(function (el) {
            el.classList.add('animated');
        });
    }

    // ===== COUNTER ANIMATION =====
    function animateCounters() {
        const counters = document.querySelectorAll('[data-count]');

        if ('IntersectionObserver' in window) {
            const counterObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        const counter = entry.target;
                        const target = parseInt(counter.getAttribute('data-count'));
                        const duration = 2000;
                        const startTime = performance.now();

                        function updateCounter(currentTime) {
                            var elapsed = currentTime - startTime;
                            var progress = Math.min(elapsed / duration, 1);

                            // Easing function (ease-out)
                            var easeOut = 1 - Math.pow(1 - progress, 3);
                            var current = Math.round(easeOut * target);

                            counter.textContent = formatNumber(current);

                            if (progress < 1) {
                                requestAnimationFrame(updateCounter);
                            } else {
                                counter.textContent = formatNumber(target);
                            }
                        }

                        requestAnimationFrame(updateCounter);
                        counterObserver.unobserve(counter);
                    }
                });
            }, { threshold: 0.5 });

            counters.forEach(function (counter) {
                counterObserver.observe(counter);
            });
        }
    }

    function formatNumber(num) {
        if (num >= 1000) {
            return num.toLocaleString('pt-BR');
        }
        return num.toString();
    }

    animateCounters();

    // ===== HERO PARTICLES =====
    function createParticles() {
        const container = document.getElementById('particles');
        if (!container) return;

        var particleCount = 30;
        if (window.innerWidth < 768) {
            particleCount = 15;
        }

        for (var i = 0; i < particleCount; i++) {
            var particle = document.createElement('div');
            particle.classList.add('hero__particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 8 + 's';
            particle.style.animationDuration = (6 + Math.random() * 6) + 's';
            particle.style.width = (2 + Math.random() * 4) + 'px';
            particle.style.height = particle.style.width;
            particle.style.opacity = (0.2 + Math.random() * 0.4).toString();
            container.appendChild(particle);
        }
    }

    createParticles();

    // ===== TESTIMONIALS SLIDER =====
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const dotsContainer = document.getElementById('testimonialDots');

    if (track && prevBtn && nextBtn && dotsContainer) {
        var cards = track.querySelectorAll('.testimonial-card');
        var currentIndex = 0;
        var slidesToShow = 3;
        var autoplayInterval;

        function getSlideWidth() {
            if (window.innerWidth <= 768) {
                slidesToShow = 1;
            } else if (window.innerWidth <= 992) {
                slidesToShow = 2;
            } else {
                slidesToShow = 3;
            }
        }

        function getTotalSlides() {
            return Math.max(1, cards.length - slidesToShow + 1);
        }

        function createDots() {
            dotsContainer.innerHTML = '';
            var total = getTotalSlides();
            for (var i = 0; i < total; i++) {
                var dot = document.createElement('div');
                dot.classList.add('testimonials__dot');
                if (i === 0) dot.classList.add('active');
                dot.setAttribute('data-index', i);
                dot.addEventListener('click', function () {
                    goToSlide(parseInt(this.getAttribute('data-index')));
                });
                dotsContainer.appendChild(dot);
            }
        }

        function updateDots() {
            var dots = dotsContainer.querySelectorAll('.testimonials__dot');
            dots.forEach(function (dot, index) {
                dot.classList.toggle('active', index === currentIndex);
            });
        }

        function goToSlide(index) {
            var total = getTotalSlides();
            currentIndex = Math.max(0, Math.min(index, total - 1));

            var cardWidth = cards[0].offsetWidth + 20; // 20 = margin
            track.style.transform = 'translateX(-' + (currentIndex * cardWidth) + 'px)';
            updateDots();
        }

        function nextSlide() {
            var total = getTotalSlides();
            if (currentIndex < total - 1) {
                goToSlide(currentIndex + 1);
            } else {
                goToSlide(0);
            }
        }

        function prevSlide() {
            var total = getTotalSlides();
            if (currentIndex > 0) {
                goToSlide(currentIndex - 1);
            } else {
                goToSlide(total - 1);
            }
        }

        function startAutoplay() {
            autoplayInterval = setInterval(nextSlide, 5000);
        }

        function stopAutoplay() {
            clearInterval(autoplayInterval);
        }

        prevBtn.addEventListener('click', function () {
            prevSlide();
            stopAutoplay();
            startAutoplay();
        });

        nextBtn.addEventListener('click', function () {
            nextSlide();
            stopAutoplay();
            startAutoplay();
        });

        // Touch/Swipe support
        var touchStartX = 0;
        var touchEndX = 0;

        track.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
            stopAutoplay();
        }, { passive: true });

        track.addEventListener('touchend', function (e) {
            touchEndX = e.changedTouches[0].screenX;
            var diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
            startAutoplay();
        }, { passive: true });

        function initSlider() {
            getSlideWidth();
            createDots();
            goToSlide(0);
            startAutoplay();
        }

        initSlider();

        window.addEventListener('resize', function () {
            getSlideWidth();
            createDots();
            goToSlide(Math.min(currentIndex, getTotalSlides() - 1));
        });
    }

    // ===== FAQ ACCORDION =====
    var faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {
        var question = item.querySelector('.faq-item__question');
        var answer = item.querySelector('.faq-item__answer');

        question.addEventListener('click', function () {
            var isOpen = item.classList.contains('active');

            // Close all
            faqItems.forEach(function (otherItem) {
                otherItem.classList.remove('active');
                var otherAnswer = otherItem.querySelector('.faq-item__answer');
                otherAnswer.style.maxHeight = null;
            });

            // Open clicked (if it was closed)
            if (!isOpen) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // ===== CONTACT FORM =====
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var btn = contactForm.querySelector('button[type="submit"]');
            var originalText = btn.innerHTML;

            btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> Enviando...';
            btn.disabled = true;

            // Simulate form submission
            setTimeout(function () {
                btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Mensagem Enviada!';
                btn.style.background = '#25d366';
                btn.style.borderColor = '#25d366';

                setTimeout(function () {
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    btn.style.background = '';
                    btn.style.borderColor = '';
                    contactForm.reset();
                }, 3000);
            }, 2000);
        });
    }

    // ===== NEWSLETTER FORM =====
    var newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var input = newsletterForm.querySelector('.newsletter__input');
            var btn = newsletterForm.querySelector('button[type="submit"]');
            var originalText = btn.textContent;

            btn.textContent = 'Cadastrando...';
            btn.disabled = true;

            setTimeout(function () {
                btn.textContent = 'Cadastrado!';
                btn.style.background = '#25d366';

                setTimeout(function () {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.style.background = '';
                    input.value = '';
                }, 3000);
            }, 1500);
        });
    }

    // ===== PHONE MASK =====
    var phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function (e) {
            var value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);

            if (value.length > 6) {
                value = '(' + value.slice(0, 2) + ') ' + value.slice(2, 3) + ' ' + value.slice(3, 7) + '-' + value.slice(7);
            } else if (value.length > 2) {
                value = '(' + value.slice(0, 2) + ') ' + value.slice(2);
            } else if (value.length > 0) {
                value = '(' + value;
            }

            e.target.value = value;
        });
    }

    // ===== TYPING EFFECT FOR HERO (subtle) =====
    var heroTitle = document.querySelector('.hero__title');
    if (heroTitle) {
        heroTitle.style.opacity = '1';
    }

    // ===== PARALLAX SUBTLE EFFECT =====
    var heroContent = document.querySelector('.hero__content');
    if (heroContent && window.innerWidth > 768) {
        window.addEventListener('scroll', function () {
            var scrollY = window.scrollY;
            if (scrollY < window.innerHeight) {
                heroContent.style.transform = 'translateY(' + (scrollY * 0.15) + 'px)';
                heroContent.style.opacity = 1 - (scrollY / (window.innerHeight * 0.8));
            }
        }, { passive: true });
    }

    // ===== CSS ANIMATION FOR SPINNER =====
    var style = document.createElement('style');
    style.textContent = '.spin { animation: spin 1s linear infinite; } @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }';
    document.head.appendChild(style);

});
