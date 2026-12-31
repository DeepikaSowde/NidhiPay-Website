// Sends the "Book a free demo" form to the NidhiPay lead system, so it shows
// on the sales dashboard. VITE_LEADS_API_URL (build time) can point it at
// another server.
const API_URL = (
  import.meta.env.VITE_LEADS_API_URL ||
  "https://nidhipay.yazhsey.in/api"
).replace(/\/+$/, "");

const TIMEOUT_MS = 90 * 1000;
const UNREACHABLE =
  "We couldn't send your request. Please check your internet and try again, or WhatsApp us on +91 73731 14666.";

// Where the visitor came from. Read once when the site opens, because the ad
// link's utm_* values are gone after moving to the form page.
const readAdSource = () => {
  const params = new URLSearchParams(window.location.search);
  const utm = {};
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "fbclid",
    "gclid",
  ]) {
    const value = params.get(key);
    if (value) utm[key] = value;
  }
  const referrer = document.referrer;
  if (referrer && !referrer.startsWith(window.location.origin)) {
    utm.referrer = referrer;
  }
  let source = utm.utm_source || "";
  if (!source && (utm.fbclid || /facebook|instagram|fb\.com/i.test(referrer))) {
    source = "facebook";
  }
  if (!source && (utm.gclid || /google\./i.test(referrer))) source = "google";
  return { source, utm };
};

const adSource = readAdSource();

// The lead server may be asleep; wake it while the visitor fills the form.
export const wakeLeadServer = () => {
  fetch(`${API_URL}/health`).catch(() => {});
};

// Saves the request for the sales team, who call back. No email is sent.
export const submitDemoRequest = async (form) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    let response;
    try {
      response = await fetch(`${API_URL}/public/demo/requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          name: form.fullName.trim(),
          company: form.companyName.trim(),
          mobile: form.mobile,
          email: form.email.trim(),
          city: form.city.trim(),
          consent: form.consent,
          website: form.website,
          callback: true,
          source: adSource.source,
          utm: adSource.utm,
          details: {
            preferredDate: form.preferredDate,
            preferredTime: form.preferredTime,
            currentManagement: form.currentManagement,
            businessType: form.businessType,
            hearAbout: form.hearAbout,
            message: form.additionalInfo.trim(),
          },
        }),
      });
    } catch {
      throw new Error(UNREACHABLE);
    }

    const data = await response.json().catch(() => null);
    if (!response.ok) {
      throw new Error(
        response.status < 500 && data?.error ? data.error : UNREACHABLE
      );
    }
    if (!data?.status) throw new Error(UNREACHABLE);
    return data;
  } finally {
    clearTimeout(timer);
  }
};
