/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import nodemailer from 'nodemailer';

interface EmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendContactEmail(payload: EmailPayload): Promise<{ success: boolean; previewUrl?: string | false }> {
  const { name, email, subject, message } = payload;

  // Read SMTP variables from environment
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const receiveEmail = process.env.RECEIVE_EMAIL || 'portfolio-owner@example.com';

  let transporter: nodemailer.Transporter;

  try {
    if (smtpHost && smtpUser && smtpPass) {
      // Production SMTP setup
      console.log('Using production SMTP settings for Nodemailer...');
      transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass
        }
      });
    } else {
      // Ethereal / Test SMTP setup fallback
      console.log('No SMTP config found. Generating ethereal test email account...');
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass
        }
      });
    }

    const htmlContent = `
      <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #1e293b; border-radius: 8px; background-color: #0f172a; color: #f8fafc;">
        <h2 style="color: #3b82f6; border-bottom: 2px solid #1e293b; padding-bottom: 10px; margin-top: 0;">New Contact Message Received</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #94a3b8; width: 100px;">From:</td>
            <td style="padding: 8px 0; color: #f8fafc;">${name} (${email})</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #94a3b8;">Subject:</td>
            <td style="padding: 8px 0; color: #f8fafc; font-weight: 500;">${subject}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 15px; border-radius: 6px; background-color: #1e293b; border: 1px solid #334155;">
          <p style="margin: 0; white-space: pre-line; line-height: 1.6; color: #cbd5e1;">${message}</p>
        </div>
        <p style="margin-top: 25px; font-size: 11px; color: #64748b; text-align: center; border-top: 1px solid #1e293b; padding-top: 15px;">
          Sent from your Developer Portfolio Website contact form system.
        </p>
      </div>
    `;

    const info = await transporter.sendMail({
      from: `"${name} Portfolio Contact" <${email}>`,
      to: receiveEmail,
      subject: `Portfolio Contact: ${subject}`,
      text: `From: ${name} (${email})\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: htmlContent
    });

    console.log('Email successfully sent! Message ID:', info.messageId);
    
    // Get test mailbox preview URL if Ethereal
    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log('Email preview link:', previewUrl);
    }

    return { success: true, previewUrl };
  } catch (err) {
    console.error('Error sending contact email:', err);
    // Return success: false but do not crash the endpoint, log carefully
    return { success: false };
  }
}
