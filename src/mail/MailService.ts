import { mailTransporter } from "../config/mail";
import ejs from "ejs";
import path from "path";

export class MailService {
  /**
   * Sends an email using EJS template
   */
  static async sendTemplateMail(
    to: string,
    subject: string,
    templateName: string,
    data: Record<string, any>,
    fromPrefix: string
  ) {
    const templatePath = path.join(
      __dirname,
      "templates",
      `${templateName}.ejs`
    );

    const html = await ejs.renderFile(templatePath, data);

    return mailTransporter.sendMail({
      from: `"${fromPrefix}" <${process.env.SMTP_FROM}>`,
      to,
      subject,
      html,
    });
  }

  /**
   * Send simple email without template
   */
  static async sendMail(to: string, subject: string, html: string) {
    return mailTransporter.sendMail({
      from: `"MyVesha" <${process.env.SMTP_FROM}>`,
      to,
      subject,
      html,
    });
  }
}
