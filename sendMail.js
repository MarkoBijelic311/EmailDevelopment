import nodemailer from "nodemailer";

async function sendEmail() {
const transporter = nodemailer.createTransport({
  host: "localhost",
  port: 1025,
  secure: false,
});

await transporter.sendMail({
  from: "test@local.com",
  to: "you@example.com",
  subject: "Test email",
  html: `
    <table cellspacing="0" cellpadding="0" border="0" width="100%">
      <tr>
        <td align="center">
          <table cellspacing="0" cellpadding="0" border="0" width="600">
            <tr>
              <td>
                <img 
                  src="https://hatrabbits.com/wp-content/uploads/2017/01/random.jpg" 
                  width="600"
                  alt="Hero image"
                  style="display: block; width: 100%; height: auto;"
                />
              </td>
            </tr>
            <tr>
              <td style="padding: 20px; text-align: center; font-size: 24px; color: white;">
                Hello, this is a test email
              </td>
            </tr>
            <tr>
              <td style="padding:0 20px 20px 20px;font-size:16px;line-height:1.5;font-family:Arial;color:#333;">
                This is a simple email template example. You can build marketing emails like this using HTML tables and inline CSS.
              </td>
            </tr>
            <tr>
              <td align="center" style="padding:20px;">
                <a href="#"
                   style="background:#ff0000;color:#ffffff;padding:12px 24px;
                   text-decoration:none;font-family:Arial;display:inline-block;">
                  Click Me
                </a>
              </td>
            </tr>
            <tr>
              <td style="padding:20px;font-size:12px;color:#777;font-family:Arial;text-align:center;background:#f9f9f9;">
                You are receiving this email because you signed up.<br/>
                Unsubscribe anytime.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  `,
})
};

sendEmail();