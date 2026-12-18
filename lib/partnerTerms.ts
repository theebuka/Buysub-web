// The partner programme terms. The application shows them in a dialog and
// /terms includes them as its second part.

import { CONTACT_EMAIL, WHATSAPP_NUMBER } from './constants'

export const PARTNER_TERMS_DATES = 'Effective January 2025. Last updated 9 October 2026.'

// From the 4-step form. Clause 2 updated 9 October 2026 for the short form:
// CAC registration is optional, and payout details plus the AML declaration
// are required before a payout rather than at application.
export const PARTNER_TERMS: [string, string][] = [
  ['1. Introduction', 'These Terms & Conditions ("Agreement") govern your participation in the BuySub Partner Program ("Program"). By submitting a Partner Application, you agree to be bound by this Agreement in full. BuySub reserves the right to amend these terms at any time with reasonable notice to active partners.'],
  ['2. Eligibility', 'To qualify for the Program, you must: (a) operate a legitimate retail or online business in Nigeria, such as a gadget store, whether or not it is registered with the Corporate Affairs Commission (CAC); (b) if your business is registered with the CAC, provide accurate registration details when asked; (c) not be engaged in any activity that violates Nigerian law or BuySub\'s policies; and (d) receive formal approval from BuySub following review of your application. Before receiving any payout, you must provide valid payout details and confirm the anti-money-laundering declaration in clause 8.'],
  ['3. Partner Obligations', 'As a Partner, you agree to: (a) accurately represent BuySub products and services to customers; (b) not misrepresent pricing, availability, or features; (c) refrain from spam or deceptive marketing; (d) promptly notify BuySub of complaints; (e) comply with all applicable Nigerian consumer protection and data privacy laws; and (f) keep your account credentials confidential.'],
  ['4. Commission & Payouts', 'Partners earn a commission on qualifying sales. Commission rates are communicated at onboarding and may be revised with 30 days\' notice. Payouts are processed on the elected schedule. BuySub reserves the right to withhold payment pending fraud investigation. Commissions are forfeited on reversed or refunded orders.'],
  ['5. Prohibited Activities', 'Partners must not: (a) sell or transfer subscription credentials; (b) facilitate unauthorized account sharing; (c) offer unauthorized discounts; (d) engage in money laundering; or (e) disparage BuySub in any public forum.'],
  ['6. Intellectual Property', 'BuySub grants a limited, non-exclusive, revocable licence to use BuySub\'s name, logo, and approved materials solely for promoting the Program.'],
  ['7. Data & Privacy', 'You agree to handle customer data in accordance with Nigeria\'s Data Protection Act 2023. Customer data obtained through the Program may not be used for any other purpose.'],
  ['8. AML Compliance', 'Partners confirm they are not subject to any sanctions and that funds are from legitimate sources. BuySub may terminate immediately and report suspicious activity to NFIU where required by law.'],
  ['9. Term & Termination', 'BuySub may suspend or terminate participation immediately for material breach, complaints, or fraud. You may terminate with 14 days\' notice. Outstanding commissions are paid within 30 days.'],
  ['10. Limitation of Liability', 'BuySub\'s total liability shall not exceed commissions paid in the three months preceding the claim.'],
  ['11. Governing Law', 'This Agreement is governed by Nigerian law. Disputes are subject to the exclusive jurisdiction of Lagos State courts.'],
  ['12. Contact', `For questions, contact BuySub via WhatsApp at +${WHATSAPP_NUMBER} or by email at ${CONTACT_EMAIL}.`],
]
