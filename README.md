# Weekly Email Automation 🥜

Automated system to send weekly "Nutshell" emails from your Google Doc every Friday at 6:00 PM ET.

## How It Works

1. **Every Friday at 6:00 PM ET**: GitHub Actions fetches the current week's content from your Google Doc
2. **Email Sent**: Automatically sends to januv@spotify.com (configurable)
3. **Done**: No approval needed - fully automated!

## Setup Instructions

### Step 1: Configure Email Sending

**Option A: Gmail (Recommended for testing)**

1. Enable 2-factor authentication on your Google account
2. Generate an App Password:
   - Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
   - Select app: "Mail"
   - Select device: "Other" → type "Weekly Email Automation"
   - Click "Generate"
   - Copy the 16-character password
3. Use these settings:
   - `SMTP_HOST`: smtp.gmail.com
   - `SMTP_PORT`: 587
   - `SMTP_USER`: louisaferguson@spotify.com
   - `SMTP_PASS`: (the 16-character app password)

**Option B: Spotify Internal Email**
- Check Backstage for Spotify's internal email service documentation
- Update `src/utils/email.ts` to use the internal API instead of SMTP

### Step 2: Set Up Google Drive API Access

The document ID is already configured: `1lO9PJ0qqLsLBdnx9AgS2KQRISqQmM5ivJ9o3LBEZzpY`

**You need to implement Google Drive API integration:**

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project: "Weekly Email Automation"
3. Enable Google Drive API
4. Create a Service Account:
   - Go to "IAM & Admin" → "Service Accounts"
   - Click "Create Service Account"
   - Name: "weekly-email-bot"
   - Grant role: "Viewer"
   - Click "Done"
5. Create credentials:
   - Click on the service account
   - Go to "Keys" tab
   - Click "Add Key" → "Create new key" → JSON
   - Download the JSON file
6. Share your Google Doc with the service account email:
   - Open your Google Doc
   - Click "Share"
   - Add the service account email (something like `weekly-email-bot@project-name.iam.gserviceaccount.com`)
   - Give "Viewer" access

For now, the system uses **mock data** for testing. You'll need to implement the actual API integration.

### Step 3: Create Local .env File

```bash
cd /Users/louisaferguson/spotify-workspace/weekly-email-automation
cp .env.example .env
```

Edit the `.env` file with your values:

```bash
# Google Drive
GOOGLE_DOC_ID=1lO9PJ0qqLsLBdnx9AgS2KQRISqQmM5ivJ9o3LBEZzpY

# Email Configuration
EMAIL_FROM=louisaferguson@spotify.com
EMAIL_TO=januv@spotify.com
EMAIL_SUBJECT=Weekly Nutshell 🥜

# SMTP Configuration (Gmail)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=louisaferguson@spotify.com
SMTP_PASS=your-16-char-app-password-here
```

### Step 4: Test Locally

```bash
# Test sending an email (uses mock data)
npm run test
```

This will fetch the mock content and send a test email. Check januv@spotify.com's inbox!

### Step 5: Create GitHub Repository

```bash
cd /Users/louisaferguson/spotify-workspace/weekly-email-automation
git init
git add .
git commit -m "feat: initial setup for weekly email automation"

# Create repo on GitHub (or GHE), then:
git remote add origin https://github.com/YOUR-USERNAME/weekly-email-automation.git
git branch -M main
git push -u origin main
```

### Step 6: Configure GitHub Secrets

Go to your GitHub repository → Settings → Secrets and variables → Actions → New repository secret

Add these secrets:

| Secret Name | Value | Example |
|------------|-------|---------|
| `GOOGLE_DOC_ID` | Google Doc ID | `1lO9PJ0qq...` |
| `EMAIL_FROM` | Sender email | `louisaferguson@spotify.com` |
| `EMAIL_TO` | Recipient email | `januv@spotify.com` |
| `EMAIL_SUBJECT` | Email subject | `Weekly Nutshell 🥜` |
| `SMTP_HOST` | SMTP server | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP port | `587` |
| `SMTP_USER` | SMTP username | `louisaferguson@spotify.com` |
| `SMTP_PASS` | SMTP password | (your app password) |

### Step 7: Test on GitHub Actions

1. Go to Actions tab in your repository
2. Select "Send Weekly Email" workflow
3. Click "Run workflow" → "Run workflow"
4. Wait for it to complete
5. Check januv@spotify.com's inbox!

## Usage

### Automatic Weekly Sending

Once set up, the email will **automatically send every Friday at 6:00 PM ET** with the current week's content from your Google Doc.

No action needed from you!

### Manual Trigger

To send an email outside the normal schedule:

1. Go to Actions → "Send Weekly Email"
2. Click "Run workflow" → "Run workflow"
3. Email sends immediately

### Change Recipient

To update who receives the email:

**For testing (local):**
- Edit `.env` file and change `EMAIL_TO`

**For production (GitHub):**
1. Go to Settings → Secrets and variables → Actions
2. Edit the `EMAIL_TO` secret
3. Update to the new email address

Current recipient: `januv@spotify.com`

### Add Google Drive API Integration

Currently using mock data. To fetch real content:

1. Install googleapis package:
   ```bash
   npm install googleapis
   ```

2. Update `src/utils/google-doc.ts` to use the Google Drive API:
   ```typescript
   import { google } from 'googleapis';

   // Add service account authentication
   // Fetch document structure
   // Parse and return the most recent week's content
   ```

3. Add service account credentials to GitHub Secrets as `GOOGLE_SERVICE_ACCOUNT_JSON`

See `src/utils/google-drive-mcp.ts` for implementation guidance.

## How It Determines "Current Week"

The script fetches the **first section** of your Google Doc, which should be the most recent week (e.g., "W/o February 9").

Make sure you:
- Add new weeks at the **top** of the document
- Use the heading format: `# W/o [Month Day]`

## Troubleshooting

### Email not sending
- Verify SMTP credentials are correct
- Check if Gmail is blocking: try the app password again
- Look at GitHub Actions logs for error messages
- Test locally first: `npm run test`

### Wrong content fetched
- Currently using mock data - implement Google Drive API
- Check document structure (newest week should be first)
- Verify document sharing permissions with service account

### Workflow not running on Fridays
- Check GitHub Actions tab for any errors
- Verify the workflow file is in `.github/workflows/`
- Check that the cron schedule is correct (23:00 UTC = 6PM ET)

## Architecture

```
┌─────────────────────────────────────────┐
│      Friday 6:00 PM ET                  │
│   GitHub Actions: weekly-email.yml      │
└────────────┬────────────────────────────┘
             │
             ▼
┌────────────────────────┐
│  Fetch Google Doc      │
│  (current week)        │
└────────┬───────────────┘
         │
         ▼
┌────────────────────────┐
│  Convert to HTML       │
└────────┬───────────────┘
         │
         ▼
┌────────────────────────┐
│  Send email to         │
│  januv@spotify.com     │
└────────────────────────┘
```

## Files Structure

```
weekly-email-automation/
├── .github/
│   └── workflows/
│       └── weekly-email.yml         # Friday 6PM workflow
├── src/
│   ├── utils/
│   │   ├── google-doc.ts            # Google Doc fetching
│   │   ├── google-drive-mcp.ts      # API integration helper
│   │   └── email.ts                 # Email formatting & sending
│   └── send-email.ts                # Main script
├── .env.example                     # Environment variables template
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Next Steps Checklist

- [x] Install dependencies
- [ ] Set up Gmail app password
- [ ] Create `.env` file with credentials
- [ ] Test locally (`npm run test`)
- [ ] Implement Google Drive API (optional - works with mock data for now)
- [ ] Create GitHub repository
- [ ] Add GitHub secrets
- [ ] Test on GitHub Actions (manual trigger)
- [ ] Wait for Friday 6PM ET (or trigger manually to test)

## Future Enhancements

- [ ] Add Slack notification when email is sent
- [ ] Add approval workflow (Slack button to approve before sending)
- [ ] Better error handling and retry logic
- [ ] Email preview before sending
- [ ] Support multiple recipients
- [ ] HTML email templates with better styling

---

Built with ❤️ for the GCM Wrapped team

