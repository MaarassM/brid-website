import nodemailer from "nodemailer";

export function createTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export async function sendContactEmail(data: {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
}) {
  const transport = createTransport();

  await transport.sendMail({
    from: `"BRID Web" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_EMAIL,
    replyTo: data.email,
    subject: `Novi upit s web stranice — ${data.name}`,
    html: `
      <h2>Novi upit s web stranice</h2>
      <p><strong>Ime:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      ${data.phone ? `<p><strong>Telefon:</strong> ${data.phone}</p>` : ""}
      ${data.service ? `<p><strong>Usluga:</strong> ${data.service}</p>` : ""}
      <p><strong>Poruka:</strong></p>
      <p>${data.message.replace(/\n/g, "<br>")}</p>
    `,
  });
}

export async function sendCareerEmail(data: {
  name: string;
  email: string;
  phone?: string;
  position: string;
  message: string;
  cv?: { filename: string; content: Buffer };
}) {
  const transport = createTransport();

  const attachments = data.cv
    ? [{ filename: data.cv.filename, content: data.cv.content }]
    : [];

  await transport.sendMail({
    from: `"BRID Web" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_EMAIL,
    replyTo: data.email,
    subject: `Prijava za posao — ${data.position} — ${data.name}`,
    html: `
      <h2>Nova prijava za posao</h2>
      <p><strong>Pozicija:</strong> ${data.position}</p>
      <p><strong>Ime:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      ${data.phone ? `<p><strong>Telefon:</strong> ${data.phone}</p>` : ""}
      <p><strong>Poruka:</strong></p>
      <p>${data.message.replace(/\n/g, "<br>")}</p>
      ${data.cv ? "<p><em>Životopis u prilogu.</em></p>" : ""}
    `,
    attachments,
  });
}
