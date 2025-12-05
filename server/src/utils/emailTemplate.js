// server/src/utils/emailTemplate.js
export const generateEmailHTML = ({ name, email, subject, message }) => {
  return `
  <!DOCTYPE html>
  <html>
    <body style="font-family: Arial, sans-serif; background:#f6f7f9; padding:20px;">
      <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:8px; padding:20px; border:1px solid #e5e7eb;">
        <h2 style="margin-top:0; color:#111827; font-size:20px;">
          📬 New Contact Message
        </h2>

        <p style="font-size:14px; color:#4b5563; margin-top:6px;">
          Someone reached out to you from your portfolio.
        </p>

        <table cellpadding="6" style="font-size:14px; width:100%; color:#111827;">
          <tr>
            <td style="width:80px; color:#6b7280;">Name:</td>
            <td>${name}</td>
          </tr>
          <tr>
            <td style="color:#6b7280;">Email:</td>
            <td>
              <a href="mailto:${email}" style="color:#2563eb;">${email}</a>
            </td>
          </tr>
          <tr>
            <td style="color:#6b7280;">Subject:</td>
            <td>${subject || "N/A"}</td>
          </tr>
        </table>

        <div style="margin-top:16px;">
          <div style="font-size:13px; color:#6b7280; margin-bottom:4px;">Message:</div>
          <div style="padding:12px; background:#f3f4f6; border-radius:6px; font-size:14px; color:#111827; line-height:1.5;">
            ${message.replace(/</g, "&lt;").replace(/>/g, "&gt;")}
          </div>
        </div>

        <p style="font-size:12px; color:#6b7280; margin-top:20px;">
          You can reply directly to this email to contact <strong>${name}</strong>.
        </p>
      </div>

      <p style="text-align:center; margin-top:12px; font-size:11px; color:#9ca3af;">
        Portfolio of <strong>Uday Kumar Bisone</strong>
      </p>
    </body>
  </html>
  `;
};
