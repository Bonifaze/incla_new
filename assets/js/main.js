/**
 * InCLA Website - Main JavaScript File
 * ===================================
 * Handles all interactive functionality, animations, and responsive behavior
 */

// Global variables
let isMenuOpen = false;
let scrollPosition = 0;
let isScrolling = false;

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Initialize the application
 */
function initializeApp() {
    // Add page loading animation
    initPageLoading();
    
    initMobileMenu();
    initScrollEffects();
    initAnimations();
    initForms();
    initPagination();
    initSmoothScrolling();
    initLazyLoading();
    initPerformanceOptimizations();
    
    // Set active navigation item
    setActiveNavItem();
    
    // Initialize news display if on news page
    if (window.location.pathname.includes('news')) {
        initNewsDisplay();
    }
    
    // Add page transition effects
    initPageTransitions();
    
    console.log('InCLA Website initialized successfully');
}

/**
 * Mobile Menu Functionality
 */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    if (!mobileMenuBtn || !mobileMenu) {
        console.warn('Mobile menu elements not found');
        return;
    }
    
    // Toggle mobile menu
    mobileMenuBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        toggleMobileMenu();
    });
    
    // Close menu when clicking on links
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            closeMobileMenu();
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (isMenuOpen && !mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && isMenuOpen) {
            closeMobileMenu();
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && isMenuOpen) {
            closeMobileMenu();
        }
    });
}

function toggleMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (isMenuOpen) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

function openMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    isMenuOpen = true;
    mobileMenuBtn.classList.add('active');
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Animate menu items
    const menuItems = mobileMenu.querySelectorAll('.mobile-nav-item');
    menuItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 100);
    });
}

function closeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    isMenuOpen = false;
    mobileMenuBtn.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
    
    // Reset menu items animation
    const menuItems = mobileMenu.querySelectorAll('.mobile-nav-item');
    menuItems.forEach(item => {
        item.style.opacity = '';
        item.style.transform = '';
    });
}

/**
 * Scroll Effects
 */
function initScrollEffects() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', throttle(function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add scrolled class to header
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide/show header on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
        
        // Trigger animations for elements in viewport
        triggerAnimations();
        
    }, 16)); // ~60fps
}

/**
 * Animation System
 */
function initAnimations() {
    // Add animation classes to elements
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    animatedElements.forEach(element => {
        const animationType = element.getAttribute('data-animate');
        const delay = element.getAttribute('data-delay') || 0;
        
        element.classList.add(animationType);
        
        if (delay) {
            element.style.animationDelay = delay + 'ms';
        }
    });
    
    // Initialize Intersection Observer for better performance
    initIntersectionObserver();
    
    // Initial animation trigger
    triggerAnimations();
    
    // Add enhanced hover animations to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add button ripple effect and enhanced interactions
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', createRipple);
        
        // Add button press animation
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Add floating animation to specific elements
    const floatingElements = document.querySelectorAll('.float');
    floatingElements.forEach(element => {
        element.style.animation = 'float 3s ease-in-out infinite';
    });
    
    // Add glow effect to highlighted elements
    const glowElements = document.querySelectorAll('.glow');
    glowElements.forEach(element => {
        element.style.animation = 'glow 2s ease-in-out infinite alternate';
    });
}

function initIntersectionObserver() {
    // Use Intersection Observer for better performance
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const delay = element.getAttribute('data-delay') || (index % 5) * 100;
                    
                    setTimeout(() => {
                        element.classList.add('visible');
                    }, delay);
                    
                    observer.unobserve(element);
                }
            });
        }, observerOptions);
        
        // Observe all animation elements
        const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in, .fade-in-up, .fade-in-down, .zoom-in, .rotate-in, .slide-up');
        animatedElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        // Fallback for older browsers
        window.addEventListener('scroll', throttle(triggerAnimations, 100));
    }
}

function triggerAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in, .fade-in-up, .fade-in-down, .zoom-in, .rotate-in, .slide-up');
    
    animatedElements.forEach((element, index) => {
        if (isElementInViewport(element)) {
            // Add staggered animation delay for elements in the same container
            const delay = element.getAttribute('data-delay') || (index % 5) * 100;
            
            setTimeout(() => {
                element.classList.add('visible');
            }, delay);
        }
    });
}

function isElementInViewport(element) {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const windowWidth = window.innerWidth || document.documentElement.clientWidth;
    
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= windowHeight + 100 && // Add some buffer
        rect.right <= windowWidth
    ) || (
        rect.top < windowHeight &&
        rect.bottom >= 0
    );
}

function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    const rect = button.getBoundingClientRect();
    circle.style.width = circle.style.height = diameter + 'px';
    circle.style.left = (event.clientX - rect.left - radius) + 'px';
    circle.style.top = (event.clientY - rect.top - radius) + 'px';
    circle.classList.add('ripple');
    
    // Add ripple styles
    circle.style.position = 'absolute';
    circle.style.borderRadius = '50%';
    circle.style.background = 'rgba(255, 255, 255, 0.6)';
    circle.style.transform = 'scale(0)';
    circle.style.animation = 'ripple 600ms linear';
    circle.style.pointerEvents = 'none';
    
    // Ensure button has relative positioning
    if (getComputedStyle(button).position === 'static') {
        button.style.position = 'relative';
    }
    
    button.style.overflow = 'hidden';
    
    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }
    
    button.appendChild(circle);
    
    // Remove ripple after animation
    setTimeout(() => {
        circle.remove();
    }, 600);
}

// Add ripple animation to CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

/**
 * Form Handling
 */
function initForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        // Add floating labels
        const inputs = form.querySelectorAll('.form-input, .form-textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                if (!this.value) {
                    this.parentElement.classList.remove('focused');
                }
            });
            
            // Check if input has value on load
            if (input.value) {
                input.parentElement.classList.add('focused');
            }
        });
        
        // Form validation
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
            }
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showFieldError(field, 'This field is required');
            isValid = false;
        } else {
            clearFieldError(field);
        }
        
        // Email validation
        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                showFieldError(field, 'Please enter a valid email address');
                isValid = false;
            }
        }
        
        // Phone validation
        if (field.type === 'tel' && field.value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(field.value.replace(/\s/g, ''))) {
                showFieldError(field, 'Please enter a valid phone number');
                isValid = false;
            }
        }
    });
    
    return isValid;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.color = '#dc2626';
    errorElement.style.fontSize = '0.875rem';
    errorElement.style.marginTop = '0.25rem';
    
    field.style.borderColor = '#dc2626';
    field.parentElement.appendChild(errorElement);
}

function clearFieldError(field) {
    const existingError = field.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    field.style.borderColor = '';
}

/**
 * Pagination
 */
function initPagination() {
    const paginationContainers = document.querySelectorAll('.pagination-container');
    
    paginationContainers.forEach(container => {
        const items = container.querySelectorAll('.pagination-item');
        const itemsPerPage = parseInt(container.getAttribute('data-items-per-page')) || 6;
        const totalPages = Math.ceil(items.length / itemsPerPage);
        
        if (totalPages <= 1) return;
        
        let currentPage = 1;
        
        // Create pagination controls
        const paginationControls = document.createElement('div');
        paginationControls.className = 'pagination';
        
        // Previous button
        const prevBtn = document.createElement('button');
        prevBtn.className = 'pagination-btn';
        prevBtn.textContent = '‹ Previous';
        prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
        paginationControls.appendChild(prevBtn);
        
        // Page numbers
        for (let i = 1; i <= totalPages; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.className = 'pagination-btn';
            pageBtn.textContent = i;
            pageBtn.addEventListener('click', () => goToPage(i));
            paginationControls.appendChild(pageBtn);
        }
        
        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.className = 'pagination-btn';
        nextBtn.textContent = 'Next ›';
        nextBtn.addEventListener('click', () => goToPage(currentPage + 1));
        paginationControls.appendChild(nextBtn);
        
        container.appendChild(paginationControls);
        
        function goToPage(page) {
            if (page < 1 || page > totalPages) return;
            
            currentPage = page;
            
            // Hide all items
            items.forEach(item => {
                item.style.display = 'none';
            });
            
            // Show items for current page
            const startIndex = (page - 1) * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;
            
            for (let i = startIndex; i < endIndex && i < items.length; i++) {
                items[i].style.display = 'block';
                items[i].classList.add('fade-in');
            }
            
            // Update pagination controls
            const pageButtons = paginationControls.querySelectorAll('.pagination-btn');
            pageButtons.forEach((btn, index) => {
                btn.classList.remove('active');
                if (index === page) { // +1 because of prev button
                    btn.classList.add('active');
                }
            });
            
            // Update prev/next buttons
            prevBtn.disabled = page === 1;
            nextBtn.disabled = page === totalPages;
            
            // Scroll to top of container
            container.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        // Initialize first page
        goToPage(1);
    });
}

/**
 * Smooth Scrolling
 */
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (isMenuOpen) {
                    closeMobileMenu();
                }
            }
        });
    });
}

/**
 * Lazy Loading
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for older browsers
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

/**
 * Performance Optimizations
 */
function initPerformanceOptimizations() {
    // Preload critical resources
    preloadCriticalResources();
    
    // Optimize images
    optimizeImages();
    
    // Add loading states
    addLoadingStates();
}

function preloadCriticalResources() {
    const criticalImages = [
        '/assets/images/logo.png',
        '/assets/images/hero.webp'
    ];
    
    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

function optimizeImages() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Add loading="lazy" for non-critical images
        if (!img.hasAttribute('loading') && !img.closest('.hero')) {
            img.loading = 'lazy';
        }
        
        // Add error handling
        img.addEventListener('error', function() {
            this.style.display = 'none';
            console.warn('Failed to load image:', this.src);
        });
    });
}

function addLoadingStates() {
    const buttons = document.querySelectorAll('.btn[type="submit"]');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.form && this.form.checkValidity()) {
                this.innerHTML = '<span class="loading"></span> Loading...';
                this.disabled = true;
                
                // Reset after 3 seconds (adjust based on your needs)
                setTimeout(() => {
                    this.innerHTML = this.getAttribute('data-original-text') || 'Submit';
                    this.disabled = false;
                }, 3000);
            }
        });
        
        // Store original text
        button.setAttribute('data-original-text', button.textContent);
    });
}

function initPageLoading() {
    // Create page loading overlay
    const loadingOverlay = document.createElement('div');
    loadingOverlay.id = 'page-loading';
    loadingOverlay.innerHTML = `
        <div class="loading-spinner"></div>
        <p>Loading...</p>
    `;
    loadingOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255, 255, 255, 0.95);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    `;
    
    document.body.appendChild(loadingOverlay);
    
    // Hide loading overlay when page is fully loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.remove();
            }, 500);
        }, 500);
    });
}

function initPageTransitions() {
    // Add smooth page transitions for internal links
    const internalLinks = document.querySelectorAll('a[href^="./"], a[href^="/"], a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's a hash link or external
            if (href.startsWith('#') || href.includes('http')) {
                return;
            }
            
            e.preventDefault();
            
            // Add fade out effect
            document.body.style.transition = 'opacity 0.3s ease';
            document.body.style.opacity = '0';
            
            // Navigate after fade out
            setTimeout(() => {
                window.location.href = href;
            }, 300);
        });
    });
    
    // Add fade in effect when page loads
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
}

/**
 * Set Active Navigation Item
 */
function setActiveNavItem() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    
    navLinks.forEach(link => {
        const linkPath = new URL(link.href).pathname;
        
        if (linkPath === currentPath || 
            (currentPath === '/' && linkPath.includes('index.html')) ||
            (currentPath.includes(linkPath.replace('.html', '')) && linkPath !== '/')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * Utility Functions
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

/**
 * News and Updates Data
 */
const latestUpdate = [
    {
        image: "/assets/images/Latest-Update-Images/update1.jpg",
        category: "Academic",
        title: "New Academic Session Begins",
        content: "The Institute welcomes new students for the 2024/2025 academic session. Orientation programs are scheduled for the first week of September.",
        href: "#"
    },
    {
        image: "/assets/images/Latest-Update-Images/update2.jpg",
        category: "Events",
        title: "Annual Consecrated Life Week",
        content: "Join us for our annual celebration of consecrated life with special lectures, workshops, and spiritual activities.",
        href: "#"
    },
    {
        image: "/assets/images/Latest-Update-Images/update3.jpg",
        category: "Research",
        title: "New Research Publications",
        content: "Faculty members have published groundbreaking research in interfaith dialogue and systematic theology.",
        href: "#"
    },
    {
        image: "/assets/images/Latest-Update-Images/update4.jpg",
        category: "Community",
        title: "Community Outreach Program",
        content: "Students and faculty engage with local communities through various outreach and service programs.",
        href: "#"
    },
    {
        image: "/assets/images/Latest-Update-Images/update5.jpg",
        category: "Academic",
        title: "Scholarship Opportunities",
        content: "New scholarship opportunities available for deserving students pursuing theological studies.",
        href: "#"
    },
    {
        image: "/assets/images/Latest-Update-Images/update6.jpg",
        category: "Events",
        title: "International Conference",
        content: "InCLA hosts international conference on 'The Future of Consecrated Life in Africa'.",
        href: "#"
    }
];

/**
 * Initialize News Display
 */
function initNewsDisplay() {
    const newsContainer = document.getElementById('news-container');
    if (!newsContainer) return;
    
    newsContainer.innerHTML = '';
    
    latestUpdate.forEach((item, index) => {
        const newsItem = document.createElement('div');
        newsItem.className = 'card pagination-item fade-in';
        newsItem.style.animationDelay = (index * 100) + 'ms';
        
        newsItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="card-image" loading="lazy">
            <div class="card-content">
                <span class="inline-block px-3 py-1 text-sm font-semibold text-white bg-purple-600 rounded-full mb-2">${item.category}</span>
                <h3 class="card-title">${item.title}</h3>
                <p class="card-text">${item.content}</p>
            </div>
            <div class="card-footer">
                <a href="${item.href}" class="btn btn-primary">Read more</a>
            </div>
        `;
        
        newsContainer.appendChild(newsItem);
    });
    
    // Add pagination container class
    newsContainer.classList.add('pagination-container');
    newsContainer.setAttribute('data-items-per-page', '6');
}

// Initialize news display if on news page
if (window.location.pathname.includes('news')) {
    document.addEventListener('DOMContentLoaded', initNewsDisplay);
}

/**
 * Error Handling
 */
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // You can add error reporting here
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled Promise Rejection:', e.reason);
    // You can add error reporting here
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeApp,
        toggleMobileMenu,
        triggerAnimations,
        validateForm
    };
}