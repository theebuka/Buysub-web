// The legal pages (app/privacy, app/terms, app/refunds) go live one by one,
// once someone with the authority to approve each has read it. Until then
// production answers 404 for that page and links to it stay hidden;
// development, and previews with NEXT_PUBLIC_LEGAL_PREVIEW=1 (set for the
// Preview environment only), show it with a draft note.
//
// To publish one: set it to true here and put the approval date in the
// page's "Last updated". Privacy, terms and refunds approved 18 December 2026.

export const LEGAL_APPROVED = {
  privacy: true,
  terms: true,
  refunds: true,
} as const

export type LegalDoc = keyof typeof LEGAL_APPROVED

const PREVIEW = process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_LEGAL_PREVIEW === '1'

/** Whether this page is shown on this build. */
export const legalLive = (doc: LegalDoc) => LEGAL_APPROVED[doc] || PREVIEW
