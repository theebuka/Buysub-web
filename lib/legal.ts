// The privacy policy and terms (app/privacy, app/terms) are drafts until
// someone with the authority to approve them has read them. Until then
// production answers 404 for both and links to them stay hidden.
//
// To publish: set LEGAL_APPROVED to true, and put the approval date in each
// page's "Last updated". To review on a Pages preview first, set
// NEXT_PUBLIC_LEGAL_PREVIEW=1 for the Preview environment only.

export const LEGAL_APPROVED = false

/** Whether /privacy and /terms are shown on this build. */
export const LEGAL_LIVE =
  LEGAL_APPROVED || process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_LEGAL_PREVIEW === '1'
