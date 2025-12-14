// netlify/functions/generate-download-link.js
const crypto = require('crypto');

exports.handler = async (event, context) => {
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: 'Method not allowed' })
        };
    }

    try {
        const { transactionRef, productIds } = JSON.parse(event.body);

        // Verify transaction is valid
        const verifyResponse = await fetch(
            `https://api.paystack.co/transaction/verify/${transactionRef}`,
            {
                headers: {
                    'Authorization': `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
                }
            }
        );

        const verifyData = await verifyResponse.json();

        if (verifyData.status && verifyData.data.status === 'success') {
            // Generate secure download links with expiry
            const links = productIds.map(productId => {
                const token = crypto.randomBytes(32).toString('hex');
                const expiry = Date.now() + (24 * 60 * 60 * 1000); // 24 hours
                
                return {
                    productId,
                    downloadUrl: `${process.env.URL}/.netlify/functions/download?token=${token}&product=${productId}`,
                    expiresIn: '24 hours'
                };
            });

            // Store tokens in database or key-value store
            // For now, return the links
            return {
                statusCode: 200,
                body: JSON.stringify({
                    success: true,
                    downloads: links
                })
            };
        } else {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: 'Invalid transaction' })
            };
        }

    } catch (error) {
        console.error('Download link generation error:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Internal server error' })
        };
    }
};