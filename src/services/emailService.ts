/**
 * Email Dispatch Service
 * Handles direct email transmission from the website interface.
 */

import { EnquirySubmission } from '../types';

export interface SendEmailPayload {
  to: string;
  toName?: string;
  subject: string;
  message: string;
  enquiryId?: string;
  templateType?: 'general' | 'meeting' | 'deal' | 'custom' | 'lead_notification';
  bccAdmin?: boolean;
}

export interface EmailDispatchResult {
  success: boolean;
  messageId: string;
  timestamp: string;
  channel: 'web_gateway' | 'browser_direct';
  error?: string;
}

const ADMIN_EMAIL = 'abtechsol660@gmail.com';

/**
 * Send an email directly from the website without opening desktop mail client
 */
export async function sendDirectEmail(
  payload: SendEmailPayload
): Promise<EmailDispatchResult> {
  const messageId = `MSG-${Date.now().toString().slice(-6)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
  const timestamp = new Date().toISOString();

  // Sent via formsubmit.co's AJAX endpoint (the target inbox must be activated once on formsubmit.co).
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(payload.to)}`;

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: payload.subject,
        _replyto: ADMIN_EMAIL,
        _cc: payload.bccAdmin !== false ? ADMIN_EMAIL : undefined,
        _template: 'box',
        _captcha: 'false',
        sender_name: 'AB TechSol Executive Lead',
        sender_email: ADMIN_EMAIL,
        recipient_name: payload.toName || 'Valued Client',
        recipient_email: payload.to,
        enquiry_reference: payload.enquiryId || 'N/A',
        dispatch_timestamp: timestamp,
        message: payload.message,
      }),
    });
  } catch {
    throw new Error('Could not reach the email service. The message was not sent.');
  }

  const data: any = await response.json().catch(() => ({}));
  if (!response.ok || String(data.success) === 'false') {
    throw new Error(data.message || `Email gateway returned ${response.status}. The message was not sent.`);
  }
  return { success: true, messageId, timestamp, channel: 'web_gateway' };
}

/**
 * Automatically send enquiry notification email to abtechsol660@gmail.com
 * when a visitor submits an enquiry on the website.
 */
export async function sendEnquiryNotificationToAdmin(
  enquiry: EnquirySubmission
): Promise<EmailDispatchResult> {
  const subject = `[New Website Lead] ${enquiry.fullName} - ${enquiry.serviceRequired} [${enquiry.id}]`;
  const message = `New Project Enquiry Received on AB TechSol Website:

Reference ID: ${enquiry.id}
Client Name: ${enquiry.fullName}
Company: ${enquiry.companyName || 'Not specified'}
Email: ${enquiry.email}
Phone: ${enquiry.phone}
Country: ${enquiry.country}
Service Required: ${enquiry.serviceRequired}
Project Type: ${enquiry.projectType}
Estimated Budget: ${enquiry.estimatedBudget}
Timeline: ${enquiry.timeline}
Source: ${enquiry.heardFrom}
Timestamp: ${enquiry.timestamp}

Client Project Description:
"${enquiry.description}"

View & Reply directly in your Admin Hub:
https://abtechsol.runs-on.dev/#admin
`;

  return sendDirectEmail({
    to: ADMIN_EMAIL,
    toName: 'AB TechSol Admin (ABSIR)',
    subject,
    message,
    enquiryId: enquiry.id,
    templateType: 'lead_notification',
    bccAdmin: false,
  });
}

/**
 * Generate a webmail URL to open in Gmail Web directly in the browser
 * (as a handy alternative or backup)
 */
export function getGmailWebComposeUrl(params: {
  to: string;
  subject: string;
  body: string;
}): string {
  const baseUrl = 'https://mail.google.com/mail/?view=cm&fs=1';
  const query = [
    `to=${encodeURIComponent(params.to)}`,
    `su=${encodeURIComponent(params.subject)}`,
    `body=${encodeURIComponent(params.body)}`,
  ].join('&');
  return `${baseUrl}&${query}`;
}
