import { afterEach, describe, expect, it } from "vitest";
import { isValidCronRequest } from "../cron-auth.server";

describe("isValidCronRequest", () => {
  afterEach(() => {
    delete process.env.CRON_SECRET;
  });

  it("accepts the standard Bearer authorization header", () => {
    process.env.CRON_SECRET = "cron-secret";

    const request = new Request("https://example.com/api/cron", {
      headers: { authorization: "Bearer cron-secret" },
    });

    expect(isValidCronRequest(request)).toEqual({ ok: true });
  });

  it("accepts the raw secret value for local/manual checks", () => {
    process.env.CRON_SECRET = "cron-secret";

    const request = new Request("https://example.com/api/cron", {
      headers: { authorization: "cron-secret" },
    });

    expect(isValidCronRequest(request)).toEqual({ ok: true });
  });

  it("treats a whitespace-only secret as missing", () => {
    process.env.CRON_SECRET = "   ";

    const request = new Request("https://example.com/api/cron", {
      headers: { authorization: "Bearer cron-secret" },
    });

    expect(isValidCronRequest(request)).toEqual({
      ok: false,
      status: 500,
      error: "CRON_SECRET pa konfigire",
    });
  });

  it("rejects invalid headers without throwing", () => {
    process.env.CRON_SECRET = "cron-secret";

    const request = new Request("https://example.com/api/cron", {
      headers: { authorization: "Bearer wrong-secret" },
    });

    expect(isValidCronRequest(request)).toEqual({ ok: false, status: 401, error: "Unauthorized" });
  });
});
