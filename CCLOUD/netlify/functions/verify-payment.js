// netlify/functions/verify-payment.js
const fetch = require('node-fetch');

exports.handler = async (event, context) => {
    console.log('Verify payment called:', event.httpMethod);
    
    if (event.httpMethod !== 'GET') {
        return {
            statusCode: 405,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({ 
                status: false,
                error: 'Method not allowed' 
            })
        };
    }

    try {
        const { reference } = event.queryStringParameters;

        if (!reference) {
            console.error('No reference provided');
            return {
                statusCode: 400,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                },
                body: JSON.stringify({ 
                    status: false,
                    message: 'Payment reference is required' 
                })
            };
        }

        console.log('Verifying reference:', reference);

        const paystackResponse = await fetch(
            `https://api.paystack.co/transaction/verify/${reference}`,
            {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        console.log('Paystack response status:', paystackResponse.status);
        
        const paystackData = await paystackResponse.json();
        console.log('Paystack data:', JSON.stringify(paystackData, null, 2));

        if (!paystackData.status) {
            console.error('Paystack error:', paystackData.message);
            throw new Error(paystackData.message || 'Payment verification failed');
        }

        if (paystackData.data.status === 'success') {
            console.log('Payment verified successfully');
            
            return {
                statusCode: 200,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                },
                body: JSON.stringify({
                    status: true,
                    message: 'Payment verified successfully',
                    data: {
                        reference: paystackData.data.reference,
                        amount: paystackData.data.amount / 100,
                        customer: paystackData.data.customer,
                        metadata: paystackData.data.metadata,
                        paid_at: paystackData.data.paid_at
                    }
                })
            };
        } else {
            console.error('Payment not successful:', paystackData.data.status);
            return {
                statusCode: 400,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                },
                body: JSON.stringify({
                    status: false,
                    message: `Payment status: ${paystackData.data.status}`,
                    data: paystackData.data
                })
            };
        }

    } catch (error) {
        console.error('Verification error:', error);
        
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({
                status: false,
                message: error.message || 'Internal server error'
            })
        };
    }
};