import fetch from 'node-fetch';

interface DocumentSection {
  id: string;
  title: string;
  content_length: number;
  preview: string;
}

interface DocumentContent {
  content: string;
  title: string;
  weekOf: string;
}

/**
 * Fetches the most recent week's content from the Google Doc
 * Uses the Google Drive API to get document structure and content
 */
export async function fetchCurrentWeekContent(
  docId: string
): Promise<DocumentContent> {
  try {
    // Note: This requires Google Drive API access
    // In production, you'll use Google Drive API with proper authentication
    // For now, this is a placeholder that shows the structure

    const apiUrl = `https://www.googleapis.com/drive/v3/files/${docId}?alt=media`;

    // For the actual implementation, you'll need to use the MCP server
    // or Google Drive API with OAuth credentials
    throw new Error(
      'Google Drive API integration needed. See README for setup instructions.'
    );

    // Expected return format:
    // return {
    //   content: 'Full markdown content of the current week section',
    //   title: 'W/o February 9',
    //   weekOf: 'February 9'
    // };
  } catch (error) {
    console.error('Error fetching Google Doc:', error);
    throw error;
  }
}

/**
 * Mock function for testing - fetches sample content
 */
export async function fetchMockContent(): Promise<DocumentContent> {
  return {
    content: `# **2026 Wrapped**

* **Program** [Janu Venkatramani](mailto:januv@spotify.com)
  * Summit agenda: [CONFIRMED] 2026 Wrapped | Wrapped Summit | March 3-5
  * Great product insights share out this week
  * Scheduling time w/ CoreX and regions
  * Chatting with global ads sales team + sams club team next week
  * Kicked off convos with legal + comms`,
    title: 'W/o February 9',
    weekOf: 'February 9',
  };
}

/**
 * Converts markdown content to HTML for email
 */
export function markdownToHtml(markdown: string): string {
  // Basic markdown conversion
  let html = markdown
    // Convert links [text](url) to <a> tags
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    // Convert bold **text** to <strong>
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    // Convert bullet points
    .replace(/^\* /gm, '• ')
    // Convert headers
    .replace(/^# (.+)$/gm, '<h2>$1</h2>')
    // Convert line breaks
    .replace(/\n/g, '<br>');

  return html;
}
