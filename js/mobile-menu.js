// Mobile menu functionality with improved cross-page support
(function() {
    'use strict';

    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', function() {
        const menuToggle = document.querySelector('.menu-toggle');
        const navLinks = document.querySelector('.nav-links');
        const navItems = document.querySelectorAll('.nav-links a');
        const html = document.documentElement;
        
        // Check if elements exist
        if (!menuToggle || !navLinks) {
            return;
        }

        let isMenuOpen = false;

        // Toggle mobile menu
        function toggleMenu() {
            isMenuOpen = !isMenuOpen;
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            
            // Toggle body scroll and menu-open class
            if (isMenuOpen) {
                html.style.overflow = 'hidden';
                document.body.style.overflow = 'hidden';
                document.body.classList.add('menu-open');
                document.addEventListener('keydown', handleEscapeKey);
            } else {
                html.style.overflow = '';
                document.body.style.overflow = '';
                document.body.classList.remove('menu-open');
                document.removeEventListener('keydown', handleEscapeKey);
            }
        }

        // Close menu
        function closeMenu() {
            if (isMenuOpen) {
                toggleMenu();
            }
        }

        // Handle escape key press
        function handleEscapeKey(e) {
            if (e.key === 'Escape') {
                closeMenu();
            }
        }

        // Add click event to menu toggle
        menuToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleMenu();
        }, false);

        // Add click events to nav items
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                closeMenu();
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (isMenuOpen) {
                if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                    closeMenu();
                }
            }
        }, false);

        // Handle window resize
        function handleResize() {
            if (window.innerWidth > 768) {
                // Reset menu state on larger screens
                if (isMenuOpen) {
                    isMenuOpen = false;
                    navLinks.classList.remove('active');
                    menuToggle.classList.remove('active');
                    html.style.overflow = '';
                    document.body.style.overflow = '';
                    document.body.classList.remove('menu-open');
                    document.removeEventListener('keydown', handleEscapeKey);
                }
            }
        }

        // Debounce resize events for better performance
        let resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(handleResize, 100);
        }, false);

        // Initialize menu state
        handleResize();
    });
})();
