// netlify/functions/download.js
const fs = require('fs');
const path = require('path');

exports.handler = async (event, context) => {
    const { token, product } = event.queryStringParameters;

    try {
        if (!validateToken(token)) return { statusCode: 403, body: 'Invalid token' };
        // For demo, we'll allow download if token exists

        const productFiles = {
            'cro-software': 'cro-software.zip',
            'onpage-seo': 'onpage-seo.zip',
            'technical-seo-audit': 'technical-seo-audit.zip',
            'loading-speed-optimization-tools-2-0': 'loading-speed-optimization-tools-2-0.zip',
            'sitemap-submission': 'sitemap-submission.zip',
            'google-shopping-listing': 'google-shopping-listing.zip',
            'deadlinks-fixer': 'deadlinks-fixer.zip',
            'robots-txt-tool': 'robots-txt-tool.zip',
            'backlink-builder': 'backlink-builder.zip'
        };

        const filename = productFiles[product];
        
        if (!filename) {
            return {
                statusCode: 404,
                body: 'Product not found'
            };
        }

        const filePath = path.join(__dirname, '../../downloads/products', filename);
        
        // Check if file exists
        if (!fs.existsSync(filePath)) {
            return {
                statusCode: 404,
                body: 'File not found'
            };
        }

        const fileContent = fs.readFileSync(filePath);

        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/zip',
                'Content-Disposition': `attachment; filename="${filename}"`,
                'Cache-Control': 'no-cache'
            },
            body: fileContent.toString('base64'),
            isBase64Encoded: true
        };

    } catch (error) {
        console.error('Download error:', error);
        return {
            statusCode: 500,
            body: 'Download failed'
        };
    }
};