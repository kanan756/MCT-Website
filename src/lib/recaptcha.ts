/**
 * Shared server-side Google reCAPTCHA v2 verification helper.
 * Used across Contact, Careers Application, and Blog Comment forms.
 */
export async function verifyRecaptchaToken(
  token: unknown
): Promise<{ valid: boolean; error?: string }> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    console.log(
      "[Notice] RECAPTCHA_SECRET_KEY not configured; skipping server-side reCAPTCHA check."
    );
    return { valid: true };
  }

  if (!token || typeof token !== "string" || token.trim().length === 0) {
    return { valid: false, error: "Please complete the reCAPTCHA verification." };
  }

  try {
    const params = new URLSearchParams({
      secret,
      response: token.trim(),
    });

    const verifyRes = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
        cache: "no-store",
      }
    );

    if (!verifyRes.ok) {
      return {
        valid: false,
        error: "Could not verify reCAPTCHA. Please try again.",
      };
    }

    const verifyData = (await verifyRes.json()) as {
      success?: boolean;
      "error-codes"?: string[];
    };

    if (!verifyData.success) {
      console.warn(
        "reCAPTCHA verification failed:",
        verifyData["error-codes"] || []
      );
      return {
        valid: false,
        error: "reCAPTCHA verification failed. Please try again.",
      };
    }

    return { valid: true };
  } catch (err) {
    console.error("Error verifying reCAPTCHA token:", err);
    return {
      valid: false,
      error: "Could not verify reCAPTCHA. Please try again.",
    };
  }
}
