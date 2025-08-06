// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const nav = document.querySelector('.nav');
const modal = document.getElementById('projectModal');
const modalClose = document.querySelector('.modal-close');
const projectCards = document.querySelectorAll('.project-card');

// Project data for modals
const projectData = {
    breasy: {
        title: 'Breasy Inc',
        description: 'Led the complete setup of QA department from scratch, implementing a comprehensive hybrid testing approach that combined manual and automated testing methodologies. Successfully reduced production bugs by 40% through improved testing processes and quality gates.',
        details: `
            <h4>Key Achievements:</h4>
            <ul>
                <li>Established QA department structure and processes</li>
                <li>Implemented hybrid testing strategy</li>
                <li>Reduced production bugs by 40%</li>
                <li>Created testing documentation and standards</li>
                <li>Mentored junior QA team members</li>
            </ul>
            <h4>Technologies Used:</h4>
            <p>Manual Testing, Test Planning, Bug Tracking, Quality Assurance</p>
        `
    },
    fintech: {
        title: 'FinTech LMS Platform',
        description: 'Delivered exceptional quality assurance for a critical FinTech Learning Management System, achieving 99.8% defect-free releases through rigorous testing strategies and comprehensive test coverage.',
        details: `
            <h4>Key Achievements:</h4>
            <ul>
                <li>Achieved 99.8% defect-free releases</li>
                <li>Implemented comprehensive test strategies</li>
                <li>Ensured regulatory compliance testing</li>
                <li>Reduced critical production issues</li>
                <li>Improved user experience quality</li>
            </ul>
            <h4>Technologies Used:</h4>
            <p>FinTech Testing, Compliance Testing, LMS, Quality Assurance</p>
        `
    },
    iot: {
        title: 'IoT Smart Utilities',
        description: 'Conducted comprehensive sensor testing and optimization for smart utility monitoring systems, focusing on water and gas usage tracking with real-time data validation and performance optimization.',
        details: `
            <h4>Key Achievements:</h4>
            <ul>
                <li>Comprehensive sensor testing implementation</li>
                <li>Optimized water and gas usage monitoring</li>
                <li>Real-time data validation testing</li>
                <li>Performance optimization for IoT devices</li>
                <li>Ensured data accuracy and reliability</li>
            </ul>
            <h4>Technologies Used:</h4>
            <p>IoT Testing, Sensor Testing, Performance Testing, Data Validation</p>
        `
    },
    teqo: {
        title: 'Teqo Cloud',
        description: 'Implemented comprehensive testing for HealthTech and IoT applications using Playwright automation framework, ensuring robust quality assurance for cloud-based healthcare solutions.',
        details: `
            <h4>Key Achievements:</h4>
            <ul>
                <li>Implemented Playwright automation framework</li>
                <li>HealthTech application testing</li>
                <li>IoT integration testing</li>
                <li>Cloud-based solution validation</li>
                <li>Automated test pipeline setup</li>
            </ul>
            <h4>Technologies Used:</h4>
            <p>Playwright, HealthTech Testing, IoT Testing, Cloud Testing</p>
        `
    },
    traveltech: {
        title: 'TravelTech App',
        description: 'Successfully reduced post-launch bugs by 40% through comprehensive testing approach for a mobile travel application, ensuring smooth user experience and reliable functionality.',
        details: `
            <h4>Key Achievements:</h4>
            <ul>
                <li>Reduced post-launch bugs by 40%</li>
                <li>Comprehensive mobile app testing</li>
                <li>User experience optimization</li>
                <li>Performance and load testing</li>
                <li>Cross-platform compatibility testing</li>
            </ul>
            <h4>Technologies Used:</h4>
            <p>Mobile App Testing, Performance Testing, UX Testing, Cross-platform Testing</p>
        `
    }
};

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    nav.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                nav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        });
    });
}

// Project Modal Management
function initProjectModals() {
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project');
            const project = projectData[projectId];
            
            if (project) {
                openModal(project);
            }
        });
    });
    
    // Close modal when clicking close button or outside modal
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
}

function openModal(project) {
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalDescription').textContent = project.description;
    document.getElementById('modalDetails').innerHTML = project.details;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Scroll Animations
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
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.project-card, .skill-category, .contact-item, .certification-card');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Header Scroll Effect
function initHeaderScroll() {
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            if (document.documentElement.getAttribute('data-theme') === 'dark') {
                header.style.background = 'rgba(17, 24, 39, 0.98)';
            }
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            if (document.documentElement.getAttribute('data-theme') === 'dark') {
                header.style.background = 'rgba(17, 24, 39, 0.95)';
            }
        }
        
        lastScrollTop = scrollTop;
    });
}

// Active Navigation Highlight
function initActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const headerHeight = document.querySelector('.header').offsetHeight;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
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
}

// Typing Effect for Hero Section
function initTypingEffect() {
    const title = document.querySelector('.title');
    const originalText = title.textContent;
    title.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            title.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 1000);
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initSmoothScrolling();
    initProjectModals();
    initScrollAnimations();
    initHeaderScroll();
    initActiveNavigation();
    initTypingEffect();
    
    // Event Listeners
    themeToggle.addEventListener('click', toggleTheme);
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    
    // Add loading animation
    document.body.classList.add('loaded');
});

// Performance optimization: Debounce scroll events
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

// Apply debouncing to scroll events
window.addEventListener('scroll', debounce(() => {
    // Scroll-based animations and effects
}, 10));

// Add CSS for mobile menu
const mobileMenuStyles = `
    @media (max-width: 768px) {
        .nav {
            position: fixed;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--bg-primary);
            border-top: 1px solid var(--border-color);
            transform: translateY(-100%);
            transition: transform 0.3s ease;
            z-index: 999;
        }
        
        .nav.active {
            transform: translateY(0);
        }
        
        .nav-list {
            flex-direction: column;
            padding: 2rem;
            gap: 1rem;
        }
        
        .mobile-menu-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .mobile-menu-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .mobile-menu-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    }
`;

// Inject mobile menu styles
const styleSheet = document.createElement('style');
styleSheet.textContent = mobileMenuStyles;
document.head.appendChild(styleSheet); 