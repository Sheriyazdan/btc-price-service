import dotenv from "dotenv";

dotenv.config();

function getEnvVar(key: string): string {
  const value = process.env[key];
  if (!value || value.trim() === "") {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function parseNumber(key: string): number {
  const value = getEnvVar(key);
  const parsed = Number(value);
  if (isNaN(parsed)) {
    throw new Error(
      `Environment variable ${key} must be a number, but got "${value}"`
    );
  }
  return parsed;
}

export const env = {
  PORT: parseNumber("PORT"),
  UPDATE_INTERVAL: parseNumber("UPDATE_INTERVAL"),
  FEE_PERCENTAGE: parseNumber("FEE_PERCENTAGE"),
};
