// Translations
const translations = {
    en: {
        hero: {
            tagline: "Your digital presence starts here"
        },
        contact: {
            title: "Get in Touch",
            whatsapp: "WhatsApp",
            call: "Call",
            email: "Email"
        },
        about: {
            title: "About Us",
            description: "MH DEV is your gateway to a professional digital presence. We create custom digital business cards and modern web solutions that help your business stand out in the digital world. Our approach combines cutting-edge technology with elegant design to deliver premium experiences."
        },
        services: {
            title: "Our Services",
            items: [
                "Web Design",
                "Digital Business Cards",
                "Branding",
                "UI/UX Design",
                "Social Media Links",
                "QR Code Integration"
            ]
        },
        whyUs: {
            title: "Why Us?",
            subtitle: "We write code… not templates."
        },
        gallery: {
            title: "Our Work"
        },
        cta: {
            title: "Start your digital card today",
            button: "Get Started"
        }
    },
    ar: {
        hero: {
            tagline: "حضور رقمي احترافي لمشروعك"
        },
        contact: {
            title: "تواصل معنا",
            whatsapp: "واتساب",
            call: "اتصال",
            email: "بريد إلكتروني"
        },
        about: {
            title: "من نحن",
            description: "MH DEV هي بوابتك إلى حضور رقمي احترافي. نقوم بإنشاء بطاقات عمل رقمية مخصصة وحلول ويب حديثة تساعد عملك على التميز في العالم الرقمي. نهجنا يجمع بين التكنولوجيا المتطورة والتصميم الأنيق لتقديم تجارب متميزة."
        },
        services: {
            title: "خدماتنا",
            items: [
                "تصميم المواقع",
                "بطاقات العمل الرقمية",
                "الهوية التجارية",
                "تصميم واجهات المستخدم",
                "روابط وسائل التواصل",
                "دمج رموز QR"
            ]
        },
        whyUs: {
            title: "ليش احنا؟",
            subtitle: "احنا منكتب كود… مش قالب."
        },
        gallery: {
            title: "أعمالنا"
        },
        cta: {
            title: "ابدأ بطاقتك الرقمية اليوم",
            button: "ابدأ الآن"
        }
    },
    he: {
        hero: {
            tagline: "נוכחות דיגיטלית לעסק שלך"
        },
        contact: {
            title: "צור קשר",
            whatsapp: "וואטסאפ",
            call: "התקשר",
            email: "אימייל"
        },
        about: {
            title: "אודותינו",
            description: "MH DEV היא השער שלך לנוכחות דיגיטלית מקצועית. אנו יוצרים כרטיסי ביקור דיגיטליים מותאמים אישית ופתרונות אינטרנט מודרניים שעוזרים לעסק שלך להתבלט בעולם הדיגיטלי. הגישה שלנו משלבת טכנולוגיה מתקדמת עם עיצוב אלגנטי כדי להעניק חוויות פרימיום."
        },
        services: {
            title: "השירותים שלנו",
            items: [
                "עיצוב אתרים",
                "כרטיסי ביקור דיגיטליים",
                "מיתוג",
                "עיצוב ממשק משתמש",
                "קישורי רשתות חברתיות",
                "שילוב קוד QR"
            ]
        },
        whyUs: {
            title: "למה אנחנו?",
            subtitle: "אנחנו כותבים קוד… לא תבנית."
        },
        gallery: {
            title: "העבודות שלנו"
        },
        cta: {
            title: "התחל את הכרטיס הדיגיטלי שלך היום",
            button: "התחל עכשיו"
        }
    }
};

// Current language state
let currentLanguage = 'he';

// Helper function to get nested translation
function getTranslation(path) {
    const keys = path.split('.');
    let value = translations[currentLanguage];

    for (const key of keys) {
        if (value && typeof value === 'object') {
            value = value[key];
        } else {
            return '';
        }
    }

    return value || '';
}

// Update all text content
function updateContent() {
    const elements = document.querySelectorAll('[data-translate]');

    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (key) {
            const translation = getTranslation(key);
            if (translation) {
                element.textContent = translation;
            }
        }
    });

    // Update RTL/LTR
    const isRTL = currentLanguage === 'ar' || currentLanguage === 'he';
    document.body.classList.toggle('rtl', isRTL);
    document.documentElement.setAttribute('lang', currentLanguage);
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
}

// Language switcher
function initLanguageSwitcher() {
    const buttons = document.querySelectorAll('.lang-btn');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const lang = button.getAttribute('data-lang');

            if (lang && lang !== currentLanguage) {
                currentLanguage = lang;

                // Update active state
                buttons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Update content
                updateContent();
            }
        });
    });
}

// Intersection Observer for scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe section titles
    const titles = document.querySelectorAll('.section-title');
    titles.forEach(title => observer.observe(title));

    // Observe cards with stagger effect
    const cards = document.querySelectorAll('.contact-card, .service-card, .gallery-card');
    cards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });

    // Observe other animated elements
    const animatedElements = document.querySelectorAll('.glass-card, .why-us-card, .cta-title');
    animatedElements.forEach(element => observer.observe(element));
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href) {
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Hero button scroll to contact
function initHeroButton() {
    const heroBtn = document.querySelector('.hero-btn');
    const contactSection = document.querySelector('.contact-section');

    if (heroBtn && contactSection) {
        heroBtn.addEventListener('click', () => {
            contactSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    }
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitcher();
    initScrollAnimations();
    initSmoothScroll();
    initHeroButton();
    updateContent();
});

// Add parallax effect to background blobs
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const blob1 = document.querySelector('.blob-1');
    const blob2 = document.querySelector('.blob-2');

    if (blob1) {
        blob1.style.transform = `translateY(${scrolled * 0.3}px)`;
    }

    if (blob2) {
        blob2.style.transform = `translateY(${-scrolled * 0.2}px)`;
    }
});
