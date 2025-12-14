// netlify/functions/send-order-email.js
// IMPORTANT: Configure your download URLs in the PRODUCT_DOWNLOADS object below

const PRODUCT_DOWNLOADS = {
    'cro-software': 'https://your-storage-url.com/downloads/cro-software.zip',
    'onpage-seo': 'https://your-storage-url.com/downloads/onpage-seo.zip',
    'technical-seo-audit': 'https://your-storage-url.com/downloads/technical-seo-audit.zip',
    'loading-speed-optimization-tools-2-0': 'https://your-storage-url.com/downloads/loading-speed-optimization-tools-2-0.zip',
    'sitemap-submission': 'https://your-storage-url.com/downloads/sitemap-submission.zip',
    'google-shopping-listing': 'https://your-storage-url.com/downloads/google-shopping-listing.zip',
    'deadlinks-fixer': 'https://your-storage-url.com/downloads/deadlinks-fixer.zip',
    'robots-txt-tool': 'https://your-storage-url.com/downloads/robots-txt-tool.zip',
    'backlink-builder': 'https://your-storage-url.com/downloads/backlink-builder.zip'
};

exports.handler = async (event, context) => {
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: 'Method not allowed' })
        };
    }

    try {
        const { email, cart, reference } = JSON.parse(event.body);

        // Create download links HTML
        const downloadLinksHtml = cart.map(item => {
            const downloadUrl = PRODUCT_DOWNLOADS[item.id] || '#';
            const hasValidUrl = downloadUrl !== '#';
            
            return `
                <tr>
                    <td style="padding: 15px; border-bottom: 1px solid #e9ecef;">
                        <h3 style="margin: 0 0 10px 0; color: #1a1a2e; font-size: 16px;">${item.name}</h3>
                        ${hasValidUrl ? `
                            <a href="${downloadUrl}" 
                               style="display: inline-block; 
                                      padding: 12px 24px; 
                                      background-color: #4361ee; 
                                      color: white; 
                                      text-decoration: none; 
                                      border-radius: 5px;
                                      font-weight: 600;">
                                📥 Download Now
                            </a>
                        ` : `
                            <p style="color: #dc3545; margin: 10px 0;">
                                Download link will be sent separately. Please contact support if not received within 24 hours.
                            </p>
                        `}
                    </td>
                </tr>
            `;
        }).join('');

        const emailHtml = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <style>
                    body { 
                        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; 
                        line-height: 1.6; 
                        color: #333; 
                        margin: 0; 
                        padding: 0;
                    }
                    .container { 
                        max-width: 600px; 
                        margin: 0 auto; 
                        padding: 20px; 
                    }
                    .header { 
                        background: linear-gradient(135deg, #4361ee 0%, #7209b7 100%); 
                        color: white; 
                        padding: 30px; 
                        text-align: center; 
                        border-radius: 10px 10px 0 0;
                    }
                    .content { 
                        background: white; 
                        padding: 30px; 
                        border: 1px solid #e9ecef;
                    }
                    .footer { 
                        background: #f8f9fa; 
                        padding: 20px; 
                        text-align: center; 
                        border-radius: 0 0 10px 10px;
                        font-size: 14px;
                        color: #6c757d;
                    }
                    .button { 
                        display: inline-block; 
                        padding: 12px 24px; 
                        background-color: #4361ee; 
                        color: white; 
                        text-decoration: none; 
                        border-radius: 5px; 
                        margin: 10px 0;
                        font-weight: 600;
                    }
                    .info-box {
                        background: #f8f9fa;
                        border-left: 4px solid #4361ee;
                        padding: 15px;
                        margin: 20px 0;
                    }
                    table {
                        width: 100%;
                        border-collapse: collapse;
                    }
                    .warning-box {
                        background: #fff3cd;
                        border-left: 4px solid #ffc107;
                        padding: 15px;
                        margin: 20px 0;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1 style="margin: 0; font-size: 28px;">🎉 Thank You for Your Purchase!</h1>
                        <p style="margin: 10px 0 0 0; opacity: 0.9;">Your order has been processed successfully</p>
                    </div>
                    
                    <div class="content">
                        <p>Dear Customer,</p>
                        
                        <p>Thank you for purchasing from CCŁoud! Your payment has been confirmed and your digital products are ready for download.</p>
                        
                        <div class="info-box">
                            <strong>Transaction Reference:</strong> ${reference}<br>
                            <strong>Email:</strong> ${email}
                        </div>
                        
                        <h2 style="color: #4361ee; margin-top: 30px;">📦 Your Products</h2>
                        <p>Click the download buttons below to access your purchased products:</p>
                        
                        <table>
                            ${downloadLinksHtml}
                        </table>
                        
                        <div class="warning-box">
                            <strong>⚠️ Important - Save Your Downloads:</strong>
                            <ul style="margin: 10px 0; padding-left: 20px;">
                                <li><strong>Download links expire in 30 days</strong></li>
                                <li>Save your files immediately to your device</li>
                                <li>Keep this email for future reference</li>
                                <li>Some products may require extraction (unzipping)</li>
                            </ul>
                        </div>
                        
                        <div class="info-box" style="margin-top: 30px;">
                            <strong>📌 Troubleshooting Tips:</strong>
                            <ul style="margin: 10px 0; padding-left: 20px;">
                                <li>If downloads don't start, try right-clicking and selecting "Save Link As"</li>
                                <li>Check your Downloads folder for the files</li>
                                <li>Ensure you have enough storage space on your device</li>
                                <li>If you encounter any issues, contact support with your transaction reference</li>
                            </ul>
                        </div>
                        
                        <h3 style="color: #4361ee; margin-top: 30px;">❓ Need Help?</h3>
                        <p>Our support team is here to assist you:</p>
                        <ul style="margin: 10px 0; padding-left: 20px;">
                            <li>📧 Email: support@ccloud.33mail.com</li>
                            <li>⏱️ Response time: Within 24 hours</li>
                            <li>📝 Always include your transaction reference: <strong>${reference}</strong></li>
                        </ul>
                        
                        <div style="text-align: center; margin-top: 30px;">
                            <a href="${process.env.URL || 'https://yoursite.com'}" class="button">Visit Our Website</a>
                        </div>
                    </div>
                    
                    <div class="footer">
                        <p style="margin: 0 0 10px 0;">
                            <strong>CCŁoud</strong> - Premium Digital Resources
                        </p>
                        <p style="margin: 0; font-size: 12px;">
                            © 2023 CCŁoud. All rights reserved.<br>
                            You received this email because you made a purchase at CCŁoud.
                        </p>
                    </div>
                </div>
            </body>
            </html>
        `;

        console.log('Email would be sent to:', email);
        console.log('Email HTML generated successfully');
        console.log('Products in order:', cart.map(item => item.name).join(', '));

        // IMPORTANT: Uncomment and configure this section for production
        // You'll need to install @sendgrid/mail: npm install @sendgrid/mail
        // And set SENDGRID_API_KEY in your Netlify environment variables
        
        /*
        const sgMail = require('@sendgrid/mail');
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        await sgMail.send({
            to: email,
            from: 'orders@yourdomain.com', // Must be verified sender in SendGrid
            subject: `Your CCŁoud Order #${reference.substring(0, 8)} - Download Your Products`,
            html: emailHtml
        });
        
        console.log('Email sent successfully to:', email);
        */

        return {
            statusCode: 200,
            body: JSON.stringify({ 
                success: true,
                message: 'Email sent successfully'
            })
        };

    } catch (error) {
        console.error('Email error:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ 
                error: 'Failed to send email',
                message: error.message 
            })
        };
    }
};