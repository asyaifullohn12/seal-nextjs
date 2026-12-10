import "server-only";

const action = "application";
const dummyKey = /^[123]x0{10,}/;

export function applicationTurnstile() {
  const siteKey = process.env.TURNSTILE_SITE_KEY?.trim();
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  const hosted = process.env.VERCEL === "1";

  if (!siteKey && !secret && !hosted) return { state: "disabled" } as const;
  if (
    !siteKey ||
    !secret ||
    (hosted && (dummyKey.test(siteKey) || dummyKey.test(secret)))
  ) {
    return { state: "unavailable" } as const;
  }

  return {
    state: "enabled",
    widget: { siteKey, action },
    secret,
    test: !hosted && dummyKey.test(siteKey) && dummyKey.test(secret),
  } as const;
}

export async function verifyApplicationChallenge(
  token: string,
  hostname: string,
  config: Extract<ReturnType<typeof applicationTurnstile>, { state: "enabled" }>,
) {
  if (!token || token.length > 2048) return false;
  if (config.test && token !== "XXXX.DUMMY.TOKEN.XXXX") return false;

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: new URLSearchParams({ secret: config.secret, response: token }),
      cache: "no-store",
      signal: AbortSignal.timeout(5_000),
    },
  );
  if (!response.ok) throw new Error("Turnstile verification unavailable.");
  const result = (await response.json()) as {
    success?: boolean;
    hostname?: string;
    action?: string;
    "error-codes"?: string[];
  };
  if (
    result["error-codes"]?.some((code) =>
      ["internal-error", "missing-input-secret", "invalid-input-secret"].includes(code),
    )
  ) {
    throw new Error("Turnstile verification unavailable.");
  }
  if (result.success !== true) return false;
  return config.test
    ? result.hostname === "example.com" && result.action === undefined
    : result.hostname === hostname && result.action === config.widget.action;
}
