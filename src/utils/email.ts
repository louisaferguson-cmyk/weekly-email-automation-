import nodemailer from 'nodemailer';

export interface EmailOptions {
  from: string;
  to: string;
  subject: string;
  html: string;
  text?: string;
}

/**
 * Sends an email using SMTP
 * Configure SMTP settings in .env file
 */
export async function sendEmail(options: EmailOptions): Promise<void> {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error('SMTP configuration missing. Check .env file.');
  }

  // Create transporter
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: parseInt(SMTP_PORT || '587'),
    secure: SMTP_PORT === '465', // true for 465, false for other ports
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  // Verify connection
  await transporter.verify();
  console.log('SMTP connection verified');

  // Send email
  const info = await transporter.sendMail(options);
  console.log('Email sent:', info.messageId);
}

/**
 * Formats the weekly content into an HTML email
 */
export function formatEmailHtml(content: string, weekOf: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }
    h2 {
      color: #1DB954;
      border-bottom: 2px solid #1DB954;
      padding-bottom: 10px;
    }
    a {
      color: #1DB954;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
    .header {
      background: #f5f5f5;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 20px;
    }
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #ddd;
      font-size: 0.9em;
      color: #666;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>🥜 Weekly Nutshell</h1>
    <p><strong>Week of ${weekOf}</strong></p>
  </div>

  <div class="content">
    ${content}
  </div>

  <div class="footer">
    <p>Sent automatically from the GCM Wrapped Weekly Nutshell system</p>
  </div>
</body>
</html>
  `.trim();
}
