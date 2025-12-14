// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme or prefer-color-scheme
const savedTheme = localStorage.getItem('theme') || 
                  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const theme = body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
});

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Change icon
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = body.classList.contains('dark-mode') 
            ? 'rgba(33, 37, 41, 0.98)' 
            : 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.backgroundColor = body.classList.contains('dark-mode')
            ? 'rgba(33, 37, 41, 0.95)'
            : 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.05)';
    }
});

// View More Products Toggle
const viewMoreBtn = document.getElementById('viewMoreBtn');
const moreProducts = document.getElementById('moreProducts');
const viewMoreContainer = document.querySelector('.view-more-container');

if (viewMoreBtn) {
    viewMoreBtn.addEventListener('click', () => {
        moreProducts.classList.toggle('show');
        viewMoreContainer.classList.toggle('show-more');
    });
}

// Reviews Data
const reviews = [
    {
        name: "Sarah Johnson",
        product: "Conversion Rate Optimization Software",
        rating: 5,
        text: "This tool completely transformed our conversion rates. The insights were invaluable!"
    },
    {
        name: "Michael Chen",
        product: "On-Page SEO",
        rating: 4,
        text: "Great tool for optimizing our content. Saw noticeable improvements in rankings."
    },
    {
        name: "Emma Rodriguez",
        product: "Premium Email Leads",
        rating: 5,
        text: "High-quality leads with excellent deliverability rates. Highly recommended!"
    },
    {
        name: "David Wilson",
        product: "Technical SEO Audit & Fix Tool",
        rating: 5,
        text: "Fixed all technical issues we didn't even know we had. Essential for any website."
    },
    {
        name: "Lisa Thompson",
        product: "Digital Marketing Toolkit",
        rating: 4,
        text: "Comprehensive toolkit that saved us hundreds of hours. Templates are top-notch."
    },
    {
        name: "Robert Kim",
        product: "Sitemap XML Submission Software",
        rating: 5,
        text: "Automated our sitemap process completely. Works like a charm!"
    },
    {
        name: "Jennifer Lee",
        product: "Google Shopping Products Listing",
        rating: 4,
        text: "Made product listing management so much easier. Great ROI on this tool."
    },
    {
        name: "Thomas Brown",
        product: "Deadlinks Fixing Tool",
        rating: 5,
        text: "Found and fixed broken links we had for years. Excellent support team too."
    },
    {
        name: "Amanda Scott",
        product: "Robots.txt File Update Tool",
        rating: 4,
        text: "Simplified our robots.txt management. Very user-friendly interface."
    },
    {
        name: "Kevin Patel",
        product: "Backlink Building Tool",
        rating: 5,
        text: "Best backlink tool we've used. Quality over quantity approach works perfectly."
    },
    {
        name: "Olivia Martinez",
        product: "Conversion Rate Optimization Software",
        rating: 5,
        text: "The A/B testing features alone are worth the price. Excellent tool!"
    },
    {
        name: "James Wilson",
        product: "Premium Email Leads",
        rating: 4,
        text: "Great segmentation options. Helped us target the right audience."
    },
    {
        name: "Sophia Garcia",
        product: "Digital Marketing Toolkit",
        rating: 5,
        text: "All-in-one solution that covers everything we need. Saved us so much money."
    },
    {
        name: "Daniel Clark",
        product: "Technical SEO Audit & Fix Tool",
        rating: 5,
        text: "Fixed our Core Web Vitals issues in days. Can't recommend enough."
    },
    {
        name: "Megan Taylor",
        product: "Backlink Building Tool",
        rating: 4,
        text: "Streamlined our outreach process. Seeing great results already."
    }
];

// Initialize Reviews
function initializeReviews() {
    const reviewsTrack = document.getElementById('reviewsTrack');
    const reviewDots = document.getElementById('reviewDots');
    
    if (!reviewsTrack) return;
    
    // Clear existing content
    reviewsTrack.innerHTML = '';
    reviewDots.innerHTML = '';
    
    // Create review cards
    reviews.forEach((review, index) => {
        // Create review card
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card';
        reviewCard.dataset.index = index;
        
        const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        
        reviewCard.innerHTML = `
            <div class="review-header">
                <div class="review-avatar">${review.name.charAt(0)}</div>
                <div class="review-info">
                    <h4>${review.name}</h4>
                    <p class="review-product">${review.product}</p>
                    <div class="stars">${stars}</div>
                </div>
            </div>
            <p class="review-text">"${review.text}"</p>
        `;
        
        reviewsTrack.appendChild(reviewCard);
        
        // Create dot for this review
        const dot = document.createElement('div');
        dot.className = 'review-dot';
        if (index === 0) dot.classList.add('active');
        dot.dataset.index = index;
        dot.addEventListener('click', () => goToReview(index));
        reviewDots.appendChild(dot);
    });
}

// Reviews Navigation
let currentReviewIndex = 0;
const reviewsPerView = window.innerWidth < 768 ? 1 : window.innerWidth < 992 ? 2 : 3;

function updateReviewsView() {
    const reviewsTrack = document.getElementById('reviewsTrack');
    const reviewCards = document.querySelectorAll('.review-card');
    const reviewDots = document.querySelectorAll('.review-dot');
    
    if (!reviewsTrack || !reviewCards.length) return;
    
    const cardWidth = reviewCards[0].offsetWidth + 30; // width + gap
    const translateX = -currentReviewIndex * cardWidth;
    
    reviewsTrack.style.transform = `translateX(${translateX}px)`;
    
    // Update active dot
    reviewDots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentReviewIndex);
    });
}

function goToReview(index) {
    const totalReviews = reviews.length;
    const maxIndex = totalReviews - reviewsPerView;
    currentReviewIndex = Math.max(0, Math.min(index, maxIndex));
    updateReviewsView();
}

function nextReview() {
    const totalReviews = reviews.length;
    const maxIndex = totalReviews - reviewsPerView;
    if (currentReviewIndex < maxIndex) {
        currentReviewIndex++;
    } else {
        currentReviewIndex = 0;
    }
    updateReviewsView();
}

function prevReview() {
    const totalReviews = reviews.length;
    const maxIndex = totalReviews - reviewsPerView;
    if (currentReviewIndex > 0) {
        currentReviewIndex--;
    } else {
        currentReviewIndex = maxIndex;
    }
    updateReviewsView();
}

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter');
if (newsletterForm) {
    const newsletterInput = newsletterForm.querySelector('input');
    const newsletterButton = newsletterForm.querySelector('button');
    
    newsletterButton.addEventListener('click', (e) => {
        e.preventDefault();
        
        const email = newsletterInput.value.trim();
        
        if (email && validateEmail(email)) {
            alert('Thank you for subscribing to our newsletter!');
            newsletterInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
    
    // Allow Enter key to submit
    newsletterInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            newsletterButton.click();
        }
    });
}

// Email validation function
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Add hover effects to cards
document.querySelectorAll('.feature-card, .product-card, .offer-item').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
    });
});

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize navbar background
    window.dispatchEvent(new Event('scroll'));
    
    // Initialize reviews
    initializeReviews();
    updateReviewsView();
    
    // Set up review navigation buttons
    const prevBtn = document.getElementById('prevReview');
    const nextBtn = document.getElementById('nextReview');
    
    if (prevBtn) prevBtn.addEventListener('click', prevReview);
    if (nextBtn) nextBtn.addEventListener('click', nextReview);
    
    // Auto-advance reviews
    let reviewInterval = setInterval(nextReview, 5000);
    
    // Pause auto-advance on hover
    const reviewsContainer = document.querySelector('.reviews-scroll-container');
    if (reviewsContainer) {
        reviewsContainer.addEventListener('mouseenter', () => {
            clearInterval(reviewInterval);
        });
        
        reviewsContainer.addEventListener('mouseleave', () => {
            reviewInterval = setInterval(nextReview, 5000);
        });
    }
    
    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            updateReviewsView();
        }, 250);
    });
});

// FAQ Functionality
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    const searchInput = document.getElementById('faqSearch');
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    if (faqItems.length === 0) return;
    
    // Toggle FAQ items
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });
    
    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            
            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question h3').textContent.toLowerCase();
                const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
                
                if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
    
    // Category filtering
    if (categoryBtns.length > 0) {
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                categoryBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');
                
                const category = btn.dataset.category;
                
                faqItems.forEach(item => {
                    const categories = item.dataset.categories.split(',');
                    
                    if (category === 'all' || categories.includes(category)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
}

// Contact Form Submission
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Simple validation
        if (!data.name || !data.email || !data.subject || !data.message) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // In a real application, you would send this to your server
        // For now, we'll just show a success message
        
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success';
        successMessage.innerHTML = `
            <div style="background: #d4edda; color: #155724; padding: 20px; border-radius: var(--border-radius); margin-top: 20px; text-align: center;">
                <i class="fas fa-check-circle" style="font-size: 2rem; margin-bottom: 10px;"></i>
                <h3 style="margin-bottom: 10px;">Message Sent Successfully!</h3>
                <p>Thank you for contacting us. We'll get back to you within 24 hours.</p>
            </div>
        `;
        
        // Insert success message before the form
        contactForm.parentNode.insertBefore(successMessage, contactForm);
        
        // Reset form
        contactForm.reset();
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth' });
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Existing initialization code...
    
    // Initialize FAQ if on FAQ page
    initializeFAQ();
    
    // Initialize contact form if on contact page
    initializeContactForm();
    
    // Update navigation links for all pages
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        
        // Remove .html extension for comparison
        const cleanCurrentPage = currentPage.replace('.html', '').replace('/', '');
        const cleanLinkHref = linkHref.replace('.html', '').replace('/', '');
        
        // Special handling for index.html
        if ((cleanCurrentPage === '' || cleanCurrentPage === 'index') && 
            (cleanLinkHref === '' || cleanLinkHref === 'index')) {
            link.classList.add('active');
        } 
        // Handle other pages
        else if (cleanCurrentPage === cleanLinkHref) {
            link.classList.add('active');
        }
        
        // Add active style
        if (link.classList.contains('active')) {
            link.style.color = 'var(--primary-color)';
            link.style.fontWeight = '600';
        }
    });
});