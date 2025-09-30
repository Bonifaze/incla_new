/**
 * Component Loader
 * Loads reusable components (header and footer) into pages
 */

// Component loading functionality
document.addEventListener('DOMContentLoaded', function() {
    // Load header component
    loadComponent('header-placeholder', 'components/header.html');
    
    // Load footer component
    loadComponent('footer-placeholder', 'components/footer.html');
});

function loadComponent(placeholderId, componentPath) {
    const placeholder = document.getElementById(placeholderId);
    if (placeholder) {
        fetch(componentPath)
            .then(response => response.text())
            .then(html => {
                placeholder.innerHTML = html;
                // Initialize any component-specific functionality after loading
                if (placeholderId === 'header-placeholder') {
                    initializeHeader();
                }
            })
            .catch(error => {
                console.error('Error loading component:', error);
            });
    }
}

function initializeHeader() {
    // Initialize mobile menu functionality
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!mobileMenu.contains(event.target) && !mobileMenuButton.contains(event.target)) {
                mobileMenu.classList.add('hidden');
            }
        });
    }
    
    // Initialize dropdown functionality
    initializeDropdowns();
}

function initializeDropdowns() {
    // Desktop dropdowns
    const dropdowns = document.querySelectorAll('.group');
    dropdowns.forEach(dropdown => {
        const button = dropdown.querySelector('button');
        const menu = dropdown.querySelector('.absolute');
        
        if (button && menu) {
            let timeout;
            
            dropdown.addEventListener('mouseenter', function() {
                clearTimeout(timeout);
                menu.classList.remove('opacity-0', 'invisible');
                menu.classList.add('opacity-100', 'visible');
            });
            
            dropdown.addEventListener('mouseleave', function() {
                timeout = setTimeout(() => {
                    menu.classList.remove('opacity-100', 'visible');
                    menu.classList.add('opacity-0', 'invisible');
                }, 150);
            });
        }
    });
    
    // Mobile dropdowns
    const mobileDropdowns = document.querySelectorAll('.mobile-dropdown-toggle');
    mobileDropdowns.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const dropdown = document.getElementById(targetId);
            const icon = this.querySelector('i');
            
            if (dropdown && icon) {
                dropdown.classList.toggle('hidden');
                icon.classList.toggle('fa-angle-down');
                icon.classList.toggle('fa-angle-up');
            }
        });
    });
}