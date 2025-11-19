// document.addEventListener('DOMContentLoaded', function() {
//     // Sidebar Toggle
//     const sidebar = document.querySelector('.sidebar');
//     const sidebarToggle = document.getElementById('sidebarToggle');
//     const mainContent = document.querySelector('.main-content');

//     // Initialize brand logos
//     const brands = [
//         { name: 'Toyota', logo: 'images/toyota.jpg' },
//         { name: 'Honda', logo: 'images/honda.jpg' },
//         { name: 'Nissan', logo: 'images/nissan.jpg' },
//         { name: 'Mazda', logo: 'images/mazda.jpg' },
//         { name: 'Mitsubishi', logo: 'images/mitsubishi.jpg' },
//         { name: 'Subaru', logo: 'images/subaru.jpg' },
//         { name: 'Suzuki', logo: 'images/suzuki.jpg' },
//         { name: 'Lexus', logo: 'images/lexus.jpg' },
//         { name: 'Infiniti', logo: 'images/infiniti.jpg' },
//         { name: 'Hyundai', logo: 'images/hyundai.jpg' },
//         { name: 'Kia', logo: 'images/kia.jpg' }
//     ];

//     const brandsGrid = document.querySelector('.brands-grid');
//     if (brandsGrid) {
//         brands.forEach(brand => {
//             const brandDiv = document.createElement('div');
//             brandDiv.className = 'brand-logo';
//             brandDiv.innerHTML = `
//                 <img src="${brand.logo}" alt="${brand.name} Logo">
//                 <span class="brand-name">${brand.name}</span>
//             `;
//             brandsGrid.appendChild(brandDiv);
//         });
//     }

//     sidebarToggle.addEventListener('click', () => {
//         sidebar.classList.toggle('active');
//     });

//     // Language Toggle
//     const langToggle = document.getElementById('langToggle');
//     let currentLang = 'en';

//     langToggle.addEventListener('click', () => {
//         currentLang = currentLang === 'en' ? 'fr' : 'en';
//         const langSpan = langToggle.querySelector('span');
//         langSpan.textContent = currentLang.toUpperCase();
        
//         // Update translations
//         document.querySelectorAll('[data-translate]').forEach(element => {
//             const key = element.getAttribute('data-translate');
//             element.textContent = translations[currentLang][key] || element.textContent;
//         });
//     });

//     // Close sidebar when clicking outside
//     document.addEventListener('click', (e) => {
//         if (!sidebar.contains(e.target) && sidebar.classList.contains('active')) {
//             sidebar.classList.remove('active');
//         }
//     });

//     // Close sidebar when clicking a nav link on mobile
//     const navLinks = document.querySelectorAll('.nav-menu a');
//     navLinks.forEach(link => {
//         link.addEventListener('click', () => {
//             if (window.innerWidth <= 768) {
//                 sidebar.classList.remove('active');
//             }
//         });
//     });
// });




// script.js

const translations = {
    en: {
        "nav-home": "Home",
        "nav-about": "About",
        "nav-services": "Services",
        "nav-contact": "Contact",
        "lang-current": "EN",
        "hero-title": "Roadboost Auto Parts Trading",
        "hero-subtitle": "Your Premier Destination for High-Quality Auto Parts",
        "hero-cta": "Explore Services",
        "about-title": "About Us",
        "services-title": "Our Services",
        "service-1": "High-Quality Auto Parts Made to last and fit well",
        "service-2": "Wide Range of Parts For many types of cars",
        "service-3": "Expert Support Our team is ready to help",
        "service-4": "Easy Delivery Service Get your parts quickly",
        "service-5": "Warranty Included Quality you can trust",
        "why-choose-title": "Why Choose Us?",
        "feature-1": "Every Part is Quality Checked",
        "feature-2": "Affordable Prices",
        "feature-3": "Quick and Safe Delivery",
        "feature-4": "Trusted by Workshops and Mechanics",
        "feature-5": "Professional Customer Service",
        "brands-title": "We Provide Spare Parts",
        "product1-title": "Steering Racks",
        "product1-desc": "Premium quality steering racks for all Japanese vehicles. Ensure precise handling and optimal performance.",
        "product2-title": "Steering Pumps",
        "product2-desc": "High-performance steering pumps that ensure smooth and reliable power steering operation.",
        "contact-title": "Contact Us",
        "footer-text": "© 2024 RBT Quality Parts - Auto Spare Parts Trading LLC. All rights reserved."
    },
    fr: {
        "nav-home": "Accueil",
        "nav-about": "À propos",
        "nav-services": "Services",
        "nav-contact": "Contact",
        "lang-current": "FR",
        "hero-title": "Roadboost Pièces Auto Trading",
        "hero-subtitle": "Votre destination de confiance pour des pièces auto de qualité",
        "hero-cta": "Explorer les services",
        "about-title": "À propos de nous",
        "services-title": "Nos Services",
        "service-1": "Pièces automobiles de haute qualité, conçues pour durer et s’adapter parfaitement",
        "service-2": "Large gamme de pièces pour de nombreux types de véhicules",
        "service-3": "Support expert – Notre équipe est prête à vous aider",
        "service-4": "Service de livraison facile – Recevez vos pièces rapidement",
        "service-5": "Garantie incluse – Une qualité à laquelle vous pouvez faire confiance",
        "why-choose-title": "Pourquoi nous choisir ?",
        "feature-1": "Chaque pièce est contrôlée pour la qualité",
        "feature-2": "Prix abordables",
        "feature-3": "Livraison rapide et sécurisée",
        "feature-4": "Fiable pour les ateliers et les mécaniciens",
        "feature-5": "Service client professionnel",
        "brands-title": "Nous fournissons des pièces de rechange",
        "product1-title": "Crémaillères de direction",
        "product1-desc": "Crémaillères de direction de qualité supérieure pour tous les véhicules japonais. Assurez une maniabilité précise et des performances optimales.",
        "product2-title": "Pompes de direction",
        "product2-desc": "Pompes de direction haute performance assurant un fonctionnement souple et fiable.",
        "contact-title": "Nous contacter",
        "footer-text": "© 2024 RBT Pièces de Qualité - Société de Commerce de Pièces Détachées Auto. Tous droits réservés."
    }
};

document.addEventListener('DOMContentLoaded', function () {
    // Sidebar Toggle
    const sidebar = document.querySelector('.sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mainContent = document.querySelector('.main-content');

    // Brand logos
    const brands = [
        { name: 'Toyota', logo: 'images/toyota.jpg' },
        { name: 'Honda', logo: 'images/honda.jpg' },
        { name: 'Nissan', logo: 'images/nissan.jpg' },
        { name: 'Mazda', logo: 'images/mazda.jpg' },
        { name: 'Mitsubishi', logo: 'images/mitsubishi.jpg' },
        { name: 'Subaru', logo: 'images/subaru.jpg' },
        { name: 'Suzuki', logo: 'images/suzuki.jpg' },
        { name: 'Lexus', logo: 'images/lexus.jpg' },
        { name: 'Infiniti', logo: 'images/infiniti.jpg' },
        { name: 'Hyundai', logo: 'images/hyundai.jpg' },
        { name: 'Kia', logo: 'images/kia.jpg' }
    ];

    const brandsGrid = document.querySelector('.brands-grid');
    if (brandsGrid) {
        brands.forEach(brand => {
            const brandDiv = document.createElement('div');
            brandDiv.className = 'brand-logo';
            brandDiv.innerHTML = `
                <img src="${brand.logo}" alt="${brand.name} Logo">
                <span class="brand-name">${brand.name}</span>
            `;
            brandsGrid.appendChild(brandDiv);
        });
    }

    // Sidebar toggle
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Close sidebar when clicking outside
    document.addEventListener('click', (e) => {
        if (!sidebar.contains(e.target) && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
        }
    });

    // Close sidebar on nav click (for mobile)
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }
        });
    });
});
