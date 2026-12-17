import { timingSafeEqual } from "node:crypto";

/**
 * Shared CRON_SECRET check for every Vercel Cron target (api.cron.*.ts) —
 * accepts the standard Authorization bearer header Vercel sends while also
 * allowing the raw secret string used in older/manual checks. Trimming both
 * values keeps whitespace-only secrets and malformed headers from returning a
 * false positive.
 */
export function isValidCronRequest(
  request: Request,
): { ok: true } | { ok: false; status: number; error: string } {
  const expected = process.env.CRON_SECRET?.trim();
  if (!expected) {
    return { ok: false, status: 500, error: "CRON_SECRET pa konfigire" };
  }

  const authHeader = (request.headers.get("authorization") ?? "").trim();
  const provided = authHeader.replace(/^Bearer\s+/i, "").trim();

  const candidates = [expected, "Bearer " + expected];
  const providedBuffer = Buffer.from(provided, "utf8");

  let isValid = false;
  for (const candidate of candidates) {
    const targetBuffer = Buffer.from(candidate, "utf8");
    if (
      providedBuffer.length === targetBuffer.length &&
      timingSafeEqual(providedBuffer, targetBuffer)
    ) {
      isValid = true;
      break;
    }
  }

  if (!isValid) {
    return { ok: false, status: 401, error: "Unauthorized" };
  }
  return { ok: true };
}
