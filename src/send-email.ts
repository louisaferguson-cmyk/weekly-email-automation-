import dotenv from 'dotenv';
import { sendEmail, formatEmailHtml } from './utils/email';
import { fetchCurrentWeekContent, fetchMockContent, markdownToHtml } from './utils/google-doc';

dotenv.config();

/**
 * Main function: Fetches Google Doc content and sends email directly
 * This runs every Friday at 6:00 PM ET via GitHub Actions
 */
async function main() {
  try {
    console.log('Starting weekly email process...');

    const { GOOGLE_DOC_ID, EMAIL_FROM, EMAIL_TO, EMAIL_SUBJECT } = process.env;

    if (!EMAIL_FROM || !EMAIL_TO || !EMAIL_SUBJECT) {
      throw new Error('Email configuration missing. Check .env file.');
    }

    // Fetch content from Google Doc
    console.log('Fetching content from Google Doc...');
    // TODO: Replace with actual Google Drive API call
    // For now, using mock data
    const docContent = await fetchMockContent();
    console.log(`Fetched content for week of ${docContent.weekOf}`);

    // Convert markdown to HTML
    const htmlContent = markdownToHtml(docContent.content);
    const emailHtml = formatEmailHtml(htmlContent, docContent.weekOf);

    console.log(`Sending email for week of ${docContent.weekOf}...`);

    // Send email
    await sendEmail({
      from: EMAIL_FROM,
      to: EMAIL_TO,
      subject: `${EMAIL_SUBJECT} - Week of ${docContent.weekOf}`,
      html: emailHtml,
      text: docContent.content, // Plain text fallback
    });

    console.log(`✅ Email sent successfully to ${EMAIL_TO}`);
    console.log('Process completed successfully!');
  } catch (error) {
    console.error('Error in send-email:', error);
    process.exit(1);
  }
}

main();
