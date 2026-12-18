import { notFound } from 'next/navigation'
import Link from '@/components/AppLink'
import { LEGAL_APPROVED, legalLive } from '@/lib/legal'
import LegalPage, { type Section } from '@/components/legal/LegalPage'
import { ROUTES } from '@/lib/routes'
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '@/lib/constants'
import { PARTNER_TERMS, PARTNER_TERMS_DATES } from '@/lib/partnerTerms'
import s from '@/components/legal/legal.module.css'

// Part one: using BuySub and buying from it. Part two: the partner
// programme terms (lib/partnerTerms.ts), which the application also shows.

// Rendered per request so an unapproved draft answers a real 404, not the
// not-found page with a 200 (which is what a prerendered notFound() gives).
export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Terms · BuySub',
  description: 'The terms for buying from BuySub and for the BuySub partner programme.',
}

const email = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

const SECTIONS: Section[] = [
  {
    id: 'about', title: '1. About these terms',
    body: [
      'These terms apply when you use buysub.ng, app.buysub.ng or partner.buysub.ng, create a BuySub account, or order from us, including on WhatsApp. By doing any of these you agree to them. If you don’t agree, please don’t use BuySub.',
      <>How we handle your personal data is explained in our <Link href={ROUTES.privacy}>privacy policy</Link>. If you join the partner programme, the <a href="#partners">partner programme terms</a> below apply as well.</>,
    ],
  },
  {
    id: 'service', title: '2. What BuySub does',
    body: [
      'BuySub sells access to subscriptions from other companies’ digital services, priced and paid in Naira. After you pay, our team sets up the subscription and sends you the access details.',
      'The services, their names and their logos belong to their owners. BuySub is not affiliated with or endorsed by them unless we say so. Each service runs on its own terms, and you agree to follow them when you use it.',
    ],
  },
  {
    id: 'account', title: '3. Your account',
    body: [
      { list: [
        'You must be 18 or over to create an account or order.',
        'Give us accurate details and keep them up to date, especially your email address and phone number: that’s where your access details and order updates go.',
        'Keep your password to yourself. You’re responsible for what happens on your account. Tell us straight away if you think someone else has used it.',
        'One email address is one account, whether you shop, partner with us, or both.',
      ] },
    ],
  },
  {
    id: 'orders', title: '4. Orders and prices',
    body: [
      { list: [
        'Prices are in Naira and include the plan length shown. Prices in other currencies are a guide only, converted at our own rates; you are always charged in Naira.',
        'Prices can change. The price shown at checkout when you place the order is the one you pay.',
        'An order is accepted once your payment is confirmed. If we can’t fulfil an order, for example because a service stops offering the plan, we’ll tell you and refund it in full.',
        'Promo codes have their own conditions, shown when you apply them. We may cancel a code that is being misused.',
      ] },
    ],
  },
  {
    id: 'payment', title: '5. Payment',
    body: [
      'You can pay by card or bank transfer through our payment providers, with your BuySub wallet, or by ordering on WhatsApp. Checkout shows the options open at the time. Any payment processing fee is shown on the payment page before you pay.',
      'If a payment is disputed or reversed, we may pause the order and any subscription delivered for it until it is settled.',
    ],
  },
  {
    id: 'delivery', title: '6. Delivery',
    body: [
      'Once your payment is confirmed, our team sets up your subscription and sends you the access details. The product page shows the usual delivery time where we can give one; some take longer when a service needs extra steps. Your account shows where each order is.',
    ],
  },
  {
    id: 'using', title: '7. Using your subscription',
    body: [
      { list: [
        'Use it for yourself or your household, within the service’s own rules.',
        'Don’t resell it, or share the access details beyond what the plan allows.',
        'Some plans are a place on an account shared with other customers. The product page says when a plan works that way. On those, don’t change the account’s password, email, payment details, profiles or settings, and don’t remove other members.',
      ] },
      'If you break these rules we may end the subscription without a refund, and suspend your account.',
    ],
  },
  {
    id: 'renewals', title: '8. Renewals',
    body: ['Plans don’t renew by themselves and we never charge you automatically. Your account shows when each plan ends, and we may remind you before it does. To keep a plan, renew it from your account.'],
  },
  {
    id: 'problems', title: '9. If something goes wrong',
    body: [
      <>If your subscription isn’t delivered, or stops working during the time you paid for through no fault of yours, <Link href={ROUTES.account.orders}>open the order in your account</Link> and choose Get help, or message us on <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>. We’ll fix it, replace it, or refund the time you haven’t had.</>,
      <>Refunds go to your BuySub wallet, where you can spend them on your next order.{legalLive('refunds') ? <> Our <Link href={ROUTES.refunds}>refund policy</Link> sets out when and how much.</> : null} Nothing in these terms takes away rights you have under the Federal Competition and Consumer Protection Act.</>,
    ],
  },
  {
    id: 'wallet', title: '10. Your wallet',
    body: [
      { list: [
        'Your wallet holds Naira from top-ups, refunds and credits from BuySub, and you can spend it at checkout.',
        'A wallet balance is not a bank account and doesn’t earn interest.',
        'We may freeze a wallet while we look into fraud or a disputed payment, and we’ll tell you if we do.',
      ] },
    ],
  },
  {
    id: 'conduct', title: '11. Fair use',
    body: [
      'Don’t use BuySub to break the law, to defraud us or anyone else, to pay with a card or account that isn’t yours, or to interfere with the site. Don’t post reviews that are false, offensive or about something other than the product. We may remove content, cancel orders and suspend accounts that break these rules.',
    ],
  },
  {
    id: 'liability', title: '12. Our responsibility to you',
    body: [
      'We take reasonable care to deliver what you order. We are not responsible for changes a service makes to its own product or terms, or for losses we couldn’t reasonably have foreseen. Our total responsibility for an order is limited to what you paid for it. Nothing in these terms limits a responsibility that the law doesn’t allow us to limit.',
    ],
  },
  {
    id: 'changes', title: '13. Changes, law and disputes',
    body: [
      'We may update these terms. The date at the top of this page shows the latest version, and the version in force when you place an order applies to that order.',
      'These terms are governed by the laws of the Federal Republic of Nigeria. If we can’t settle a disagreement together, the courts of Lagos State will decide it.',
    ],
  },
  {
    id: 'contact', title: '14. Contact us',
    body: [<>Email {email}, message us on <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>, or <Link href={ROUTES.contact}>see all the ways to reach us</Link>.</>],
  },
]

export default function TermsPage() {
  if (!legalLive('terms')) notFound()
  return (
    <LegalPage draft={!LEGAL_APPROVED.terms} title="Terms" updated="18 December 2026" sections={SECTIONS}
      contents={[{ id: 'partners', title: 'Partner programme terms' }]}>
      <h2 id="partners" className={s.part}>Partner programme terms</h2>
      <p className={s.updated}>{PARTNER_TERMS_DATES}</p>
      {PARTNER_TERMS.map(([title, body]) => (
        <section key={title} className={s.section}>
          <h3>{title}</h3>
          <p>{body}</p>
        </section>
      ))}
    </LegalPage>
  )
}
