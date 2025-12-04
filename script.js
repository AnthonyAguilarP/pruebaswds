// ===== Register GSAP Plugins =====
gsap.registerPlugin(ScrollTrigger);

// ===== Preloader =====
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    
    gsap.to(preloader, {
        opacity: 0,
        duration: 0.5,
        delay: 0.5,
        onComplete: () => {
            preloader.classList.add('hidden');
            initAnimations();
        }
    });
});

// ===== Initialize All Animations =====
function initAnimations() {
    animateHero();
    animateNavbar();
    animateOnScroll();
    animateStats();
    setupSmoothScroll();
    setupMobileMenu();
    setupBackToTop();
    setupFormSubmission();
}

// ===== Hero Animations =====
function animateHero() {
    const tl = gsap.timeline();
    
    tl.from('.hero-badge', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    })
    .from('.title-line', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power4.out'
    }, '-=0.4')
    .from('.hero-subtitle', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.6')
    .from('.hero-ctas .btn', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
    }, '-=0.4')
    .from('.stat', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
    }, '-=0.3')
    .from('.scroll-indicator', {
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out'
    }, '-=0.2');
}

// ===== Navbar Scroll Effect =====
function animateNavbar() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== Scroll Triggered Animations =====
function animateOnScroll() {
    // Trust items
    gsap.from('.trust-item', {
        scrollTrigger: {
            trigger: '.trust-section',
            start: 'top 80%'
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
    });
    
    // Section headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header.children, {
            scrollTrigger: {
                trigger: header,
                start: 'top 80%'
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
        });
    });
    
    // Service cards
    gsap.from('.service-card', {
        scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 80%'
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: {
            each: 0.1,
            grid: 'auto',
            from: 'start'
        },
        ease: 'power3.out'
    });
    
    // About section
    gsap.from('.about-img-main', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 70%'
        },
        x: -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
    
    gsap.from('.about-img-secondary', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 70%'
        },
        x: 60,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out'
    });
    
    gsap.from('.experience-badge', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 70%'
        },
        scale: 0,
        opacity: 0,
        duration: 0.8,
        delay: 0.4,
        ease: 'back.out(1.7)'
    });
    
    gsap.from('.about-content > *', {
        scrollTrigger: {
            trigger: '.about-content',
            start: 'top 70%'
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
    });
    
    // Gallery items
    gsap.from('.gallery-item', {
        scrollTrigger: {
            trigger: '.gallery-grid',
            start: 'top 80%'
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: {
            each: 0.1,
            grid: 'auto',
            from: 'random'
        },
        ease: 'power3.out'
    });
    
    // Location section
    gsap.from('.location-info > *', {
        scrollTrigger: {
            trigger: '.location-section',
            start: 'top 70%'
        },
        x: -40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
    });
    
    gsap.from('.location-map', {
        scrollTrigger: {
            trigger: '.location-section',
            start: 'top 70%'
        },
        x: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
    
    // Contact section
    gsap.from('.contact-content > *', {
        scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 70%'
        },
        x: -40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
    });
    
    gsap.from('.contact-form-wrapper', {
        scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 70%'
        },
        x: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
    
    // CTA Banner
    gsap.from('.cta-banner .cta-content', {
        scrollTrigger: {
            trigger: '.cta-banner',
            start: 'top 80%'
        },
        x: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });
    
    gsap.from('.cta-banner .btn', {
        scrollTrigger: {
            trigger: '.cta-banner',
            start: 'top 80%'
        },
        x: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });
}

// ===== Stats Counter Animation =====
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.dataset.count);
        
        gsap.to(stat, {
            scrollTrigger: {
                trigger: stat,
                start: 'top 90%',
                once: true
            },
            textContent: target,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            onUpdate: function() {
                stat.textContent = Math.ceil(this.targets()[0].textContent);
                if (stat.textContent === String(target) && target === 100) {
                    stat.textContent = target;
                }
            }
        });
    });
}

// ===== Smooth Scroll =====
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

// ===== Mobile Menu =====
function setupMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const body = document.body;
    
    // Create mobile menu
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    mobileMenu.innerHTML = `
        <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#contact">Contact</a></li>
        </ul>
        <a href="tel:+16517887899" class="btn btn-primary" style="width: 100%; margin-top: 2rem;">
            Call Now: +1 (651) 788-7899
        </a>
    `;
    
    const overlay = document.createElement('div');
    overlay.className = 'mobile-menu-overlay';
    
    body.appendChild(mobileMenu);
    body.appendChild(overlay);
    
    // Style mobile menu links
    const menuLinks = mobileMenu.querySelectorAll('a');
    menuLinks.forEach((link, index) => {
        if (!link.classList.contains('btn')) {
            link.style.cssText = `
                display: block;
                padding: 1rem 0;
                font-size: 1.25rem;
                color: white;
                border-bottom: 1px solid rgba(255,255,255,0.1);
            `;
        }
    });
    
    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    overlay.addEventListener('click', closeMobileMenu);
    
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
}

function closeMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const overlay = document.querySelector('.mobile-menu-overlay');
    
    if (mobileMenu) {
        toggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===== Back to Top Button =====
function setupBackToTop() {
    const btn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });
    
    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== Form Submission =====
function setupFormSubmission() {
    const form = document.getElementById('contact-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Show success animation
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 24px; height: 24px;">
                <path d="M20 6L9 17l-5-5"/>
            </svg>
            Message Sent!
        `;
        btn.style.background = '#10B981';
        
        // Reset form
        form.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 3000);
        
        console.log('Form submitted:', data);
    });
}

// ===== Parallax Effects =====
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    
    // Hero parallax
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        heroVideo.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// ===== Service Card Hover Effects =====
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card.querySelector('.service-icon'), {
            scale: 1.1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card.querySelector('.service-icon'), {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// ===== Gallery Item Hover Effects =====
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        gsap.to(item.querySelector('.gallery-overlay'), {
            opacity: 1,
            duration: 0.3
        });
    });
    
    item.addEventListener('mouseleave', () => {
        gsap.to(item.querySelector('.gallery-overlay'), {
            opacity: 0,
            duration: 0.3
        });
    });
});

// ===== Reviews Slider Pause on Hover =====
const reviewsTrack = document.querySelector('.reviews-track');

if (reviewsTrack) {
    // Duplicate reviews for infinite scroll
    const reviews = reviewsTrack.innerHTML;
    reviewsTrack.innerHTML = reviews + reviews;
    
    reviewsTrack.addEventListener('mouseenter', () => {
        reviewsTrack.style.animationPlayState = 'paused';
    });
    
    reviewsTrack.addEventListener('mouseleave', () => {
        reviewsTrack.style.animationPlayState = 'running';
    });
}

// ===== Active Nav Link Highlight =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== Magnetic Button Effect =====
document.querySelectorAll('.btn-primary, .nav-cta').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(btn, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.3)'
        });
    });
});

// ===== Text Reveal Animation for Titles =====
gsap.utils.toArray('.section-title').forEach(title => {
    gsap.from(title, {
        scrollTrigger: {
            trigger: title,
            start: 'top 85%',
            once: true
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out'
    });
});