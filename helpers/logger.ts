/**
 * LOGGER
 * Console par messages print karta hai
 * info  = normal kaam ho raha hai
 * warn  = kuch unexpected
 * error = kuch toot gaya
 */

type LogLevel = "info" | "warn" | "error";

export function log(level: LogLevel, message: string): void {
  const time   = new Date().toISOString();
  const prefix = `[${time}] [${level.toUpperCase()}]`;
  if (level === "info")  console.log(`${prefix} ${message}`);
  if (level === "warn")  console.warn(`${prefix} ${message}`);
  if (level === "error") console.error(`${prefix} ${message}`);
}