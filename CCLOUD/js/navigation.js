// js/navigation.js - Smart navigation handler for local and deployed environments

(function() {
    'use strict';
    
    // Detect if we're running locally or on a server
    const isLocal = window.location.protocol === 'file:' || 
                    window.location.hostname === 'localhost' ||
                    window.location.hostname === '127.0.0.1' ||
                    window.location.hostname === '';
    
    // Detect if we're on Netlify
    const isNetlify = window.location.hostname.includes('netlify.app') ||
                      window.location.hostname.includes('netlify.com');
    
    /**
     * Convert clean URL to .html URL for local testing
     */
    function getCorrectUrl(path) {
        // If it's a hash link or external link, return as-is
        if (path.startsWith('#') || path.startsWith('http://') || path.startsWith('https://')) {
            return path;
        }
        
        // If already has .html extension, return as-is
        if (path.endsWith('.html')) {
            return path;
        }
        
        // If it's root or empty, return index.html for local, / for server
        if (path === '/' || path === '') {
            return isLocal ? 'index.html' : '/';
        }
        
        // For local development, add .html extension
        // For server (Netlify), use clean URLs
        if (isLocal) {
            // Remove leading slash if present
            const cleanPath = path.startsWith('/') ? path.substring(1) : path;
            return cleanPath + '.html';
        }
        
        return path;
    }
    
    /**
     * Update all navigation links on the page
     */
    function updateNavigationLinks() {
        // Get all links on the page
        const links = document.querySelectorAll('a[href]');
        
        links.forEach(link => {
            const href = link.getAttribute('href');
            
            // Skip if it's a hash link, external link, or already processed
            if (href.startsWith('#') || 
                href.startsWith('http://') || 
                href.startsWith('https://') ||
                href.startsWith('mailto:') ||
                href.startsWith('tel:') ||
                link.dataset.processed === 'true') {
                return;
            }
            
            // Get the correct URL based on environment
            const correctUrl = getCorrectUrl(href);
            
            // Update the link if it's different
            if (correctUrl !== href) {
                link.setAttribute('href', correctUrl);
                link.dataset.processed = 'true';
            }
        });
    }
    
    /**
     * Handle navigation clicks
     */
    function handleNavigationClick(event) {
        const link = event.target.closest('a');
        if (!link) return;
        
        const href = link.getAttribute('href');
        
        // Skip if it's a hash link or external link
        if (!href || 
            href.startsWith('#') || 
            href.startsWith('http://') || 
            href.startsWith('https://') ||
            href.startsWith('mailto:') ||
            href.startsWith('tel:')) {
            return;
        }
        
        // For local development, ensure .html extension
        if (isLocal && !href.endsWith('.html') && !href.startsWith('#')) {
            event.preventDefault();
            const correctUrl = getCorrectUrl(href);
            window.location.href = correctUrl;
        }
    }
    
    /**
     * Initialize navigation handling
     */
    function init() {
        // Update all links when DOM is ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', updateNavigationLinks);
        } else {
            updateNavigationLinks();
        }
        
        // Handle dynamic link clicks
        document.addEventListener('click', handleNavigationClick);
        
        // Re-check links after any DOM changes (for dynamically added content)
        const observer = new MutationObserver(function(mutations) {
            updateNavigationLinks();
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
        
        // Log environment info (helpful for debugging)
        if (isLocal) {
            console.log('🔧 Running in LOCAL mode - using .html extensions');
            console.log('💡 For production-like testing, use: netlify dev');
        } else if (isNetlify) {
            console.log('☁️ Running on NETLIFY - using clean URLs');
        } else {
            console.log('🌐 Running on SERVER - using clean URLs');
        }
    }
    
    // Start the navigation handler
    init();
    
    // Make functions available globally if needed
    window.ccCloudNavigation = {
        isLocal,
        isNetlify,
        getCorrectUrl,
        updateNavigationLinks
    };
})();