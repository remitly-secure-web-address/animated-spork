// netlify/functions/initialize-payment.js
const fetch = require('node-fetch');

exports.handler = async (event, context) => {
    // Add CORS headers
    const headers = {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
    };

    // Handle preflight requests
    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 200,
            headers,
            body: ''
        };
    }

    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            headers,
            body: JSON.stringify({ error: 'Method not allowed' })
        };
    }

    try {
        const { email, amount, cart, customerData } = JSON.parse(event.body);

        // Validate inputs
        if (!email || !amount || !cart) {
            return {
                statusCode: 400,
                headers,
                body: JSON.stringify({ 
                    status: false,
                    message: 'Missing required fields: email, amount, or cart' 
                })
            };
        }

        // Validate amount is in kobo (should be >= 100, which is NGN 1.00)
        if (amount < 100) {
            console.error('Amount too small:', amount, 'kobo');
            return {
                statusCode: 400,
                headers,
                body: JSON.stringify({
                    status: false,
                    message: 'Amount must be at least NGN 1.00 (100 kobo)'
                })
            };
        }

        console.log('Initializing payment for:', email);
        console.log('Amount in kobo:', amount, '(NGN', (amount/100).toFixed(2), ')');
        console.log('Cart items:', cart.length);

        // Check if secret key exists
        if (!process.env.PAYSTACK_SECRET_KEY) {
            console.error('PAYSTACK_SECRET_KEY not configured');
            return {
                statusCode: 500,
                headers,
                body: JSON.stringify({
                    status: false,
                    message: 'Payment system not configured. Please contact support.'
                })
            };
        }

        // Initialize payment with Paystack
        const paystackResponse = await fetch('https://api.paystack.co/transaction/initialize', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                amount: Math.round(amount), // Ensure it's an integer (kobo)
                currency: 'NGN', // Paystack primarily uses NGN
                callback_url: `${process.env.URL}/payment-success`,
                metadata: {
                    cart: JSON.stringify(cart),
                    customer_name: customerData?.name || '',
                    customer_phone: customerData?.phone || '',
                    custom_fields: [
                        { 
                            display_name: "Customer Name", 
                            variable_name: "customer_name", 
                            value: customerData?.name || '' 
                        },
                        { 
                            display_name: "Cart Items", 
                            variable_name: "cart_items", 
                            value: cart.length 
                        }
                    ]
                }
            })
        });

        const paystackData = await paystackResponse.json();
        console.log('Paystack response status:', paystackResponse.status);
        console.log('Paystack response:', JSON.stringify(paystackData, null, 2));

        if (!paystackData.status) {
            console.error('Paystack error:', paystackData.message);
            return {
                statusCode: 400,
                headers,
                body: JSON.stringify({
                    status: false,
                    message: paystackData.message || 'Payment initialization failed'
                })
            };
        }

        console.log('Payment initialized successfully');
        console.log('Authorization URL:', paystackData.data.authorization_url);

        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({
                status: true,
                message: 'Payment initialized successfully',
                data: paystackData.data
            })
        };

    } catch (error) {
        console.error('Payment initialization error:', error);
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({
                status: false,
                message: error.message || 'Internal server error'
            })
        };
    }
};