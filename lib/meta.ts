// The Meta pixel id, shared by the browser snippet and the server-side
// Conversions API call so both report to the same place.
//
// Not a secret: it is visible in the page source of every site that runs a
// pixel, and Meta identifies the ad account by it rather than authenticating
// with it. The ACCESS TOKEN that goes with it is a secret and lives only in
// an environment variable — see META_CAPI_TOKEN in app/actions.ts.
//
// Changed 2026-12-22 from 663031569543244, which belonged to a different ad
// account and was reporting into the wrong place.
export const META_PIXEL_ID = "29590202763924528"

/**
 * One id shared by the browser event and the server event for the same
 * action, so Meta counts it once.
 *
 * Without it the pixel's Lead and the Conversions API's Lead look like two
 * separate conversions, every form submission is counted twice, and the
 * algorithm optimises against inflated numbers. Meta's deduplication needs
 * the pair to agree on `event_name` AND this id.
 */
export function newEventId(): string {
  // randomUUID needs a secure context; a form page is one, but a stale http
  // preview or an old browser is not, and losing the id silently would break
  // deduplication rather than fail loudly.
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID()
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`
}
