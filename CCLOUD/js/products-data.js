// js/products-data.js - Complete Product Database with Currency Support

const products = [
    {
        id: 'cro-software',
        name: 'Conversion Rate Optimization Software',
        category: 'SEO Tools',
        priceUSD: 229.99,
        originalPriceUSD: 306.65,
        discount: 25,
        rating: 4.8,
        reviews: 25,
        badge: 'Bestseller',
        image: 'images/products/cro-software.png', // NEW
        shortDescription: 'Advanced tool to analyze and optimize conversion rates across your digital properties.',
        fullDescription: 'Our Conversion Rate Optimization Software is a comprehensive solution designed to help businesses maximize their website performance. This powerful tool provides real-time analytics, A/B testing capabilities, heatmap tracking, and user behavior analysis to identify conversion bottlenecks and opportunities for improvement.',
        features: [
            'Real-time conversion tracking and analytics',
            'A/B testing and multivariate testing tools',
            'Heatmap and session recording',
            'Funnel analysis and optimization',
            'User segmentation and targeting',
            'Mobile and desktop optimization',
            'Integration with major platforms',
            'Detailed reporting and insights'
        ],
        deliveryTime: 'Instant digital delivery',
        support: 'Email support and comprehensive documentation included'
    },
    {
        id: 'onpage-seo',
        name: 'On-Page SEO',
        category: 'SEO Tools',
        priceUSD: 99.19,
        originalPriceUSD: 132.25,
        discount: 25,
        rating: 4.6,
        reviews: 27,
        badge: 'Popular',
        image: 'images/products/onpage-seo.png', // NEW
        shortDescription: 'Comprehensive on-page optimization tool for better search engine rankings.',
        fullDescription: 'Take control of your on-page SEO with our comprehensive optimization toolkit. This tool analyzes every aspect of your web pages and provides actionable recommendations to improve your search engine rankings.',
        features: [
            'Meta tag optimization and suggestions',
            'Content analysis and keyword density checker',
            'Internal linking recommendations',
            'Image optimization and alt tag checker',
            'Schema markup implementation',
            'Page speed analysis',
            'Mobile-friendliness testing',
            'SEO score and improvement suggestions'
        ],
        deliveryTime: 'Instant access upon purchase',
        support: '90 days email support included'
    },
    {
        id: 'technical-seo-audit',
        name: 'Technical SEO Audit & Fix Tool',
        category: 'SEO Tools',
        priceUSD: 150.92,
        originalPriceUSD: 201.23,
        discount: 25,
        rating: 4.9,
        reviews: 31,
        badge: 'Essential',
        image: 'images/products/technical-seo-audit.png', // NEW
        shortDescription: 'Complete technical SEO analysis and automated fixing tool.',
        fullDescription: 'Our Technical SEO Audit & Fix Tool is the most comprehensive solution for identifying and resolving technical SEO issues.',
        features: [
            'Complete website crawl and analysis',
            'Automated fixing of common issues',
            'Broken link detection and repair',
            'Duplicate content identification',
            'XML sitemap generation',
            'Robots.txt optimization',
            'Core Web Vitals monitoring',
            'SSL and security checks',
            'Structured data validation',
            'Mobile usability testing'
        ],
        deliveryTime: 'Immediate download and setup',
        support: 'Priority email support for 6 months'
    },
    {
        id: 'loading-speed-optimization-tools-2-0',
        name: 'Loading Speed Optimization Tools 2.0',
        category: 'Marketing Resources',
        priceUSD: 150.00,
        originalPriceUSD: 200.00,
        discount: 25,
        rating: 4.7,
        reviews: 26,
        badge: 'Value Pack',
        image: 'images/products/loading-speed-optimization-tools-2-0.png', // NEW
        shortDescription: 'Speed is the new currency in eCommerce and make your Shopify store lightning-fast.',
        fullDescription: 'Make your Shopify store lightning-fast and deliver the best user experience with our Loading Speed Optimization Tools.',
        features: [
            'Instantly Improve Load Times',
            'Enhance User Experience (UX)',
            'Mobile-Optimized Performance',
            'Boost SEO Rankings',
            'Lower Bounce Rates, Increase Sales'
        ],
        deliveryTime: 'Instant download',
        support: 'Email support and video tutorials included'
    },
    {
        id: 'sitemap-submission',
        name: 'Sitemap XML Crawlability Tools',
        category: 'SEO Tools',
        priceUSD: 78.91,
        originalPriceUSD: 105.21,
        discount: 25,
        rating: 4.5,
        reviews: 15,
        badge: 'Time Saver',
        image: 'images/products/sitemap-submission.png', // NEW
        shortDescription: 'Automated sitemap generation and submission to search engines.',
        fullDescription: 'Streamline your SEO workflow with our automated sitemap generation and submission tool.',
        features: [
            'Automatic sitemap generation',
            'Multi-search engine submission',
            'Scheduled automatic updates',
            'Image and video sitemap support',
            'Priority page configuration',
            'Change frequency settings',
            'Error detection and reporting',
            'Submission history tracking'
        ],
        deliveryTime: 'Instant download',
        support: '60 days email support'
    },
    {
        id: 'google-shopping-listing',
        name: 'Google Shopping Products Listing',
        category: 'E-commerce Tools',
        priceUSD: 149.99,
        originalPriceUSD: 199.99,
        discount: 25,
        rating: 4.6,
        reviews: 20,
        badge: 'E-commerce',
        image: 'images/products/google-shopping-listing.png', // NEW
        shortDescription: 'Tool to create and manage Google Shopping product listings efficiently.',
        fullDescription: 'Maximize your e-commerce sales with our Google Shopping management tool.',
        features: [
            'Bulk product feed creation',
            'Automated feed optimization',
            'Product data validation',
            'Image optimization for Shopping ads',
            'Category mapping assistance',
            'Price and inventory sync',
            'Performance analytics',
            'Competitor price monitoring',
            'Feed scheduling and updates',
            'Error detection and fixing'
        ],
        deliveryTime: 'Instant access',
        support: '90 days priority support'
    },
    {
        id: 'deadlinks-fixer',
        name: 'Deadlinks Fixing Tool',
        category: 'Website Maintenance',
        priceUSD: 70.99,
        originalPriceUSD: 94.65,
        discount: 25,
        rating: 4.7,
        reviews: 17,
        badge: 'Essential',
        image: 'images/products/deadlinks-fixer.png', // NEW
        shortDescription: 'Automatically find and fix broken links across your website.',
        fullDescription: 'Maintain a healthy website with our comprehensive broken link detection and repair tool.',
        features: [
            'Full website crawl for broken links',
            'Internal and external link checking',
            'Automated link replacement',
            'Redirect chain detection',
            'Email notifications for new broken links',
            'Scheduled monitoring',
            'Historical tracking and reporting',
            'Bulk link updating',
            'Integration with major CMS platforms'
        ],
        deliveryTime: 'Immediate download',
        support: 'Email support and documentation'
    },
    {
        id: 'robots-txt-tool',
        name: 'Robots TXT File Update Tool',
        category: 'SEO Tools',
        priceUSD: 115.99,
        originalPriceUSD: 154.65,
        discount: 25,
        rating: 4.4,
        reviews: 13,
        badge: 'Beginner Friendly',
        image: 'images/products/robots-txt-tool.png', // NEW
        shortDescription: 'Manage and optimize your robots.txt file for better crawling.',
        fullDescription: 'Take control of how search engines crawl your website with our robots.txt management tool.',
        features: [
            'Visual robots.txt editor',
            'Syntax validation and error checking',
            'Best practice recommendations',
            'Crawler simulation and testing',
            'Template library for common scenarios',
            'Version history and backup',
            'Multi-site management',
            'Direct server upload',
            'Search console integration'
        ],
        deliveryTime: 'Instant download',
        support: 'Email support and video guides'
    },
    {
        id: 'backlink-builder',
        name: 'Backlink Building Tool',
        category: 'SEO Tools',
        priceUSD: 220.99,
        originalPriceUSD: 294.65,
        discount: 25,
        rating: 4.8,
        reviews: 28,
        badge: 'Advanced',
        image: 'images/products/backlink-builder.png', // NEW
        shortDescription: 'Comprehensive tool for building high-quality backlinks to your site.',
        fullDescription: 'Build a powerful backlink profile with our comprehensive link building tool.',
        features: [
            'Link opportunity finder',
            'Competitor backlink analysis',
            'Automated outreach campaigns',
            'Email template library',
            'Response tracking and follow-ups',
            'Backlink quality assessment',
            'Disavow file generator',
            'Anchor text optimization',
            'Link velocity monitoring',
            'Detailed reporting and analytics',
            'Integration with major SEO tools'
        ],
        deliveryTime: 'Instant access',
        support: 'Priority support for 12 months'
    },
    //new
    {
        id: 'shopify-theme',
        name: 'Shopify Premium Theme and Customization',
        category: 'E-commerce Design and Development',
        priceUSD: 250.99,
        originalPriceUSD: 334.65,
        discount: 25,
        rating: 4.8,
        reviews: 28,
        badge: 'Advanced',
        image: 'images/products/shopify-theme.png', // NEW
        shortDescription: 'Premium Shopify themes with expert customization to create fast, modern, and high-converting online stores.',
        fullDescription: 'Launch a high-converting Shopify store with our professionally crafted premium themes and expert customization services. Designed for performance, aesthetics, and scalability, this solution helps you stand out in competitive markets while delivering a seamless shopping experience across all devices. Whether you are starting fresh or upgrading an existing store, we transform your vision into a polished, conversion-ready storefront.',
        features: [
            'Premium, modern Shopify themes optimized for conversions',
            'Full theme customization to match your brand identity',
            'Mobile-first and fully responsive layouts',
            'Optimized product pages for higher add-to-cart rates',
            'Fast-loading, performance-focused design architecture',
            'Custom homepage sections and dynamic content blocks',
            'Shopify app compatibility and seamless integrations',
            'Clean, scalable code structure for future growth',
        ],
        deliveryTime: 'Instant access',
        support: 'Priority support for 12 months'
    },
    {
        id: 'ssl-certificate-tools',
        name: 'SSL Certificate Tools',
        category: 'Website Security',
        priceUSD: 200.99,
        originalPriceUSD: 267.99,
        discount: 25,
        rating: 4.8,
        reviews: 28,
        badge: 'Advanced',
        image: 'images/products/ssl-certificate-tools.png', // NEW
        shortDescription: 'Secure your website and build customer trust with easy-to-manage SSL certificate tools.',
        fullDescription: 'Protect your website, customer data, and brand reputation with our powerful SSL Certificate Tools. This solution simplifies SSL installation, management, and monitoring—ensuring your site remains secure, trusted, and compliant at all times. A secure website not only builds confidence but also improves SEO rankings and conversion rates.',
        features: [
            'SSL certificate generation and validation tools',
            'Automated installation and renewal assistance',
            'HTTPS enforcement for full site security',
            'Real-time certificate status and expiry monitoring',
            'Browser trust and security warning prevention',
            'SEO-friendly HTTPS configuration support',
            'Compatibility with all major hosting platforms',
            'Improved user trust and checkout confidence',
        ],
        deliveryTime: 'Instant access',
        support: 'Priority support for 12 months'
    },
    {
        id: 'trust-badge-tools',
        name: 'Trust Badge Tools',
        category: 'Conversion Optimization',
        priceUSD: 100.99,
        originalPriceUSD: 134.65,
        discount: 25,
        rating: 4.8,
        reviews: 28,
        badge: 'Advanced',
        image: 'images/products/trust-badge-tools.png', // NEW
        shortDescription: 'Boost conversions with professional trust badges that reassure customers at checkout.',
        fullDescription: 'Increase customer confidence and reduce purchase hesitation with professionally designed Trust Badge Tools. These visual trust signals reassure visitors that your website is secure, legitimate, and safe to transact on—helping you convert more traffic into paying customers, especially at critical checkout moments.',
        features: [
            'High-quality security, payment, and trust badges',
            'Customizable designs to match your website branding',
            'Checkout-optimized badge placement guidance',
            'Compatibility with all major e-commerce platforms',
            'SSL, payment, and guarantee badge options',
            'Lightweight assets for fast page performance',
            'A/B-testing-ready trust elements',
            'Proven conversion-boosting visual cues',
        ],
        deliveryTime: 'Instant access',
        support: 'Priority support for 12 months'
    },
    {
        id: 'email-marketing-tools',
        name: 'Email Marketing Tools',
        category: 'Digital Marketing',
        priceUSD: 200.99,
        originalPriceUSD: 267.99,
        discount: 25,
        rating: 4.8,
        reviews: 28,
        badge: 'Advanced',
        image: 'images/products/email-marketing-tools.png', // NEW
        shortDescription: 'Create, automate, and optimize email campaigns that drive engagement and sales.',
        fullDescription: 'Build lasting customer relationships and drive consistent revenue with our advanced Email Marketing Tools. From automated campaigns to audience segmentation, this solution empowers you to deliver personalized, high-impact emails that engage subscribers, nurture leads, and convert prospects into loyal customers.',
        features: [
            'Professional email campaign creation tools',
            'Automated email sequences and workflows',
            'Audience segmentation and targeting capabilities',
            'High-deliverability email infrastructure support',
            'Customizable, mobile-responsive email templates',
            'Open-rate, click-through, and conversion analytics',
            'Integration with e-commerce and CRM platforms',
            'Subscriber growth and list-management tools',
        ],
        deliveryTime: 'Instant access',
        support: 'Priority support for 12 months'
    },
    {
        id: 'google-merchant-center-tools',
        name: 'Google Merchant Center Tools',
        category: 'Advertising & Product Promotion',
        priceUSD: 100.99,
        originalPriceUSD: 134.65,
        discount: 25,
        rating: 4.8,
        reviews: 28,
        badge: 'Advanced',
        image: 'images/products/google-merchant-center-tools.png', // NEW
        shortDescription: 'Optimize and manage product feeds to increase visibility on Google Shopping.',
        fullDescription: 'Maximize product visibility and sales across Google Shopping with our Google Merchant Center Tools. This solution streamlines product feed creation, optimization, and compliance—helping your products appear accurately, attractively, and competitively across Google shopping ecosystem.',
        features: [
            'Automated product feed generation and management',
            'Google policy compliance checks and error fixes',
            'Product title, description, and image optimization',
            'Real-time feed syncing with your online store',
            'Support for multiple countries and currencies',
            'Performance tracking and product diagnostics',
            'Improved Shopping Ads approval rates',
            'Enhanced product visibility across Google platforms',
        ],
        deliveryTime: 'Instant access',
        support: 'Priority support for 12 months'
    }
];

// Currency conversion utility
function getConvertedPrice(priceUSD, currency, conversionRate) {
    if (currency === 'NGN') {
        return Math.round(priceUSD * conversionRate);
    }
    return priceUSD;
}

function formatPrice(price, currency, symbol) {
    if (currency === 'NGN') {
        return `${symbol}${price.toLocaleString('en-NG')}`;
    }
    return `${symbol}${price.toFixed(2)}`;
}

// Update all product prices based on currency
function updateProductPrices() {
    const currency = window.CURRENCY || 'USD';
    const symbol = window.CURRENCY_SYMBOL || '$';
    const rate = window.CONVERSION_RATE || 1;
    
    products.forEach(product => {
        product.price = getConvertedPrice(product.priceUSD, currency, rate);
        product.originalPrice = getConvertedPrice(product.originalPriceUSD, currency, rate);
        product.displayPrice = formatPrice(product.price, currency, symbol);
        product.displayOriginalPrice = formatPrice(product.originalPrice, currency, symbol);
        product.currency = currency;
    });
}

// Initialize on load
if (typeof window !== 'undefined') {
    // Wait for currency detection to complete
    const checkCurrency = setInterval(() => {
        if (window.CURRENCY) {
            updateProductPrices();
            clearInterval(checkCurrency);
            // Trigger update event
            window.dispatchEvent(new Event('pricesUpdated'));
        }
    }, 100);
    
    // Timeout after 3 seconds
    setTimeout(() => {
        clearInterval(checkCurrency);
        if (!window.CURRENCY) {
            window.CURRENCY = 'USD';
            window.CURRENCY_SYMBOL = '$';
            window.CONVERSION_RATE = 1;
            updateProductPrices();
        }
    }, 3000);
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = products;
}