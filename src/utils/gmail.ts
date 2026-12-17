function toBase64Utf8(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function toBase64UrlUtf8(input: string): string {
  return toBase64Utf8(input)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function encodeMimeHeader(value: string): string {
  return `=?UTF-8?B?${toBase64Utf8(value)}?=`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface SendProjectEmailParams {
  accessToken: string;
  senderName: string;
  senderEmail: string;
  recipientEmail: string;
  projectTitle: string;
  phaseTitle?: string;
  subject: string;
  message: string;
}

export async function sendProjectUpdateEmail(params: SendProjectEmailParams): Promise<void> {
  const {
    accessToken,
    senderName,
    senderEmail,
    recipientEmail,
    projectTitle,
    phaseTitle,
    subject,
    message,
  } = params;

  const fullSubject = `[MedX Research] ${projectTitle}: ${subject}`;
  const phaseLine = phaseTitle ? `<p style="margin:0 0 12px 0;color:#3D9A9E;font-weight:600;font-size:13px;">Research Phase: ${escapeHtml(phaseTitle)}</p>` : '';

  const htmlBody = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;border:1px solid #E5E8EB;border-radius:10px;overflow:hidden;background:#FFFFFF;">
      <div style="background:#1E3A5F;color:#FFFFFF;padding:20px 24px;">
        <div style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#4FA3D1;font-weight:700;">MedX Research Center</div>
        <h2 style="margin:6px 0 0 0;font-size:18px;font-weight:700;">${escapeHtml(projectTitle)}</h2>
      </div>
      <div style="padding:24px;color:#2D3436;font-size:14px;line-height:1.6;">
        ${phaseLine}
        <h3 style="margin:0 0 12px 0;font-size:16px;color:#1E3A5F;">${escapeHtml(subject)}</h3>
        <div style="white-space:pre-wrap;background:#FAFBFC;border:1px solid #E5E8EB;border-radius:8px;padding:16px;color:#2D3436;">${escapeHtml(message)}</div>
        <p style="margin:20px 0 0 0;font-size:12px;color:#7A8A99;">
          Sent by <strong>${escapeHtml(senderName)}</strong> (${escapeHtml(senderEmail)}) via MedX Research Center Project Portal.
        </p>
      </div>
    </div>
  `.trim();

  const rawLines = [
    `From: ${encodeMimeHeader(senderName)} <${senderEmail}>`,
    `To: ${recipientEmail}`,
    `Subject: ${encodeMimeHeader(fullSubject)}`,
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    toBase64Utf8(htmlBody),
  ];

  const encodedMessage = toBase64UrlUtf8(rawLines.join('\r\n'));

  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ raw: encodedMessage }),
  });

  if (!response.ok) {
    let errorDetail = `HTTP ${response.status}`;
    try {
      const errJson = await response.json();
      if (errJson?.error?.message) {
        errorDetail = errJson.error.message;
      }
    } catch {
      // Ignore JSON parse errors
    }
    throw new Error(`Failed to send email to ${recipientEmail}: ${errorDetail}`);
  }
}
