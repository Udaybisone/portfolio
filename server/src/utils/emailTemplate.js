export const generateEmailHTML = ({ name, email, subject, message }) => {
  return `
  <!DOCTYPE html>
  <html>
  <body style="margin:0; padding:35px; background:#0a0a0c; font-family:Arial,sans-serif;">

    <div style="max-width:680px; margin:0 auto; background:rgba(255,255,255,0.04); 
                border:1px solid rgba(255,255,255,0.1); border-radius:16px; 
                padding:32px; backdrop-filter:blur(8px);">

      <h2 style="margin:0; font-size:24px; color:#ffffff; font-weight:600;">
        ✨ New Message Received
      </h2>
      <p style="color:#9ca3af; font-size:14px; margin-top:6px;">
        Someone filled out the contact form on your portfolio.
      </p>

      <div style="margin-top:22px; color:#e5e7eb; line-height:1.7; font-size:15px;">

        <p><strong style="color:#fff;">Name:</strong> ${name}</p>
        <p><strong style="color:#fff;">Email:</strong> 
           <a href="mailto:${email}" style="color:#7dd3fc;">${email}</a>
        </p>
        <p><strong style="color:#fff;">Subject:</strong> ${subject || "N/A"}</p>

        <!-- Msg -->
        <div style="margin-top:20px;">
          <div style="color:#9ca3af; font-size:13px; margin-bottom:4px;">Message:</div>
          <div style="padding:18px; background:rgba(255,255,255,0.06); border-radius:8px; 
                      border-left:4px solid #7dd3fc; font-size:15px; color:#f3f4f6;">
            ${message.replace(/</g, "&lt;").replace(/>/g, "&gt;")}
          </div>
        </div>

        <p style="color:#7f8590; font-size:12px; margin-top:28px;">
          You may reply directly to this email to contact <strong style="color:#fff;">${name}</strong>.
        </p>

      </div>
    </div>

    <p style="text-align:center; margin-top:20px; font-size:11px; color:#71717a;">
      © Portfolio of <strong style="color:#d4d4d8;">Uday Kumar Bisone</strong>
    </p>

  </body>
  </html>
  `;
};
