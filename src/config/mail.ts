import nodemailer from "nodemailer";
import SMTPTransport from "nodemailer/lib/smtp-transport";
import { config } from "./env";

export const mailTransporter = nodemailer.createTransport({
  host: config.SMTP_HOST,
  port: config.SMTP_PORT,
  secure: config.SMTP_SECURE === "TRUE",
  auth: {
    user: config.SMTP_USER,
    pass: config.SMTP_PASS,
  },
} as SMTPTransport.Options);
