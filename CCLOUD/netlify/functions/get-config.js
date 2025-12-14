// netlify/functions/get-config.js
exports.handler = async (event, context) => {
    if (event.httpMethod !== 'GET') {
        return {
            statusCode: 405,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({ error: 'Method not allowed' })
        };
    }

    try {
        const publicKey = process.env.PAYSTACK_PUBLIC_KEY;
        
        if (!publicKey) {
            console.error('PAYSTACK_PUBLIC_KEY not found');
            return {
                statusCode: 500,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                },
                body: JSON.stringify({ error: 'Configuration not available' })
            };
        }

        const isLiveMode = publicKey.startsWith('pk_live');
        console.log(`Config: ${isLiveMode ? 'LIVE' : 'TEST'} mode`);

        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Cache-Control': 'public, max-age=3600'
            },
            body: JSON.stringify({
                paystackPublicKey: publicKey,
                mode: isLiveMode ? 'live' : 'test'
            })
        };
    } catch (error) {
        console.error('Config error:', error);
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({ error: 'Internal server error' })
        };
    }
};