import dotenv from "dotenv";
dotenv.config();

function required(key: string, defaultValue?: string): string {
  const value = process.env[key] || defaultValue;
  if (!value) throw new Error(`Missing required env variable: ${key}`);
  return value;
}

export const config = {
  NODE_ENV: required("NODE_ENV", "development"),
  PORT: required("PORT", "4000"),
  JWT_SECRET: required("JWT_SECRET"),
  SADMIN_ID: required("SADMIN_ID"),
  CACHE_PROVIDER: required("CACHE_PROVIDER", "node-cache"),
  STORAGE_DRIVER: required("STORAGE_DRIVER", "fs"),
  UPLOAD_DIR: required("UPLOAD_DIR", "uploads"),
  APP_URL: required("APP_URL", "http://localhost:4000"),
  MAX_FILE_SIZE_MB: parseInt(required("MAX_FILE_SIZE_MB", "20"), 10),
  TX_MAX_WAIT_MS: parseInt(required("TX_MAX_WAIT_MS", "60000"), 10),
  TX_TIMEOUT_MS: parseInt(required("TX_TIMEOUT_MS", "60000"), 10),
  COOKIE_DOMAIN: required("COOKIE_DOMAIN", ".localhost.com"),
  CORS_ORIGINS: required(
    "CORS_ORIGINS",
    "https://www.localhost.com,https://localhost.com"
  ),
  SMTP_USER: required("SMTP_USER"),
  SMTP_PASS: required("SMTP_PASS"),
  SMTP_HOST: required("SMTP_HOST"),
  SMTP_PORT: Number(required("SMTP_PORT")),
  SMTP_SECURE: required("SMTP_SECURE"),
  OTP_EXPIRY_MINUTES: Number(required("OTP_EXPIRY_MINUTES")),
};
