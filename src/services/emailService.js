const nodemailer = require('nodemailer');
require('dotenv').config();

class EmailService {
  constructor() {
    // Configure transporter based on environment
    if (process.env.NODE_ENV === 'production' && process.env.SMTP_HOST) {
      // Production SMTP configuration
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      });
    } else if (process.env.NODE_ENV === 'production' && process.env.SENDGRID_API_KEY) {
      // Production SendGrid configuration
      this.transporter = nodemailer.createTransport({
        service: 'SendGrid',
        auth: {
          user: 'apikey',
          pass: process.env.SENDGRID_API_KEY
        }
      });
    } else {
      // Development: use a mock transporter that logs to console
      this.transporter = nodemailer.createTransport({
        stream: {
          write: (msg) => {
            console.log('Email sent (mock):', msg);
          }
        }
      });
    }
  }

  /**
   * Send contact email
   * @param {Object} data - { name, email, message }
   * @returns {Promise<void>}
   */
  async sendContactEmail(data) {
    const mailOptions = {
      from: `"${data.name}" <${data.email}>`,
      to: process.env.CONTACT_EMAIL || 'info@example.com',
      subject: `New contact form submission from ${data.name}`,
      text: `
        Name: ${data.name}
        Email: ${data.email}
        Message:
        ${data.message}
      `,
      html: `
        <h2>New contact form submission</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Message:</strong></p>
        <p>${data.message.replace(/\n/g, '<br>')}</p>
      `
    };

    await this.transporter.sendMail(mailOptions);
  }
}

module.exports = new EmailService();
