import { notFound } from 'next/navigation'
import Link from '@/components/AppLink'
import { LEGAL_APPROVED, legalLive } from '@/lib/legal'
import LegalPage, { type Section } from '@/components/legal/LegalPage'
import { ROUTES } from '@/lib/routes'
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '@/lib/constants'

// Written from how refunds work in the API: a rejected order's wallet part
// comes back on its own (cancel_rejected_order), card and bank money comes
// back as a wallet credit (source 'refund'), and overpaid, paid-twice and
// short payments are flagged for a person (payment_flags). Keep it in step
// with terms section 9 and the partner terms' clause on refunded orders.

// Rendered per request so an unapproved draft answers a real 404.
export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Refund policy · BuySub',
  description: 'When BuySub refunds an order, how much, and how the money comes back to you.',
}

const email = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
const whatsapp = <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>

const SECTIONS: Section[] = [
  {
    id: 'summary', title: '1. In short',
    body: [
      'If we can’t deliver what you paid for, or it stops working during the time you paid for through no fault of yours, you get your money back for what you didn’t get. Refunds go to your BuySub wallet, and you can spend them on any order.',
    ],
  },
  {
    id: 'when', title: '2. When you get a refund',
    body: [
      { list: [
        <><strong>We can’t fulfil your order.</strong> For example, the service stops offering the plan, or we can’t set it up. You get back everything you paid for that order.</>,
        <><strong>We cancel your order before it’s delivered.</strong> You get back everything you paid for it. Any part you paid from your wallet goes back to your wallet straight away.</>,
        <><strong>Your subscription stops working through no fault of yours</strong>, and we can’t fix it or replace it. You get back the part of the price for the time you haven’t had.</>,
        <><strong>You paid twice, or paid more than the order total.</strong> You get back the extra.</>,
        <><strong>Your bank transfer came in short.</strong> We’ll contact you to either pay the difference or have what you sent refunded. Your order isn’t set up until it’s settled.</>,
      ] },
    ],
  },
  {
    id: 'not', title: '3. When we don’t refund',
    body: [
      { list: [
        'You change your mind after we’ve sent your access details.',
        'The subscription stopped working because the rules in our terms were broken, for example the access details were shared beyond what the plan allows, or the settings of a shared account were changed.',
        'A service changes its own product, features or prices during your plan, but your subscription keeps working.',
        'The time you paid for has ended. Plans don’t renew by themselves, so you’re never charged for a renewal you didn’t ask for.',
      ] },
    ],
  },
  {
    id: 'how', title: '4. How you get your money back',
    body: [
      'Refunds are made to your BuySub wallet, not to your card or bank account. You’ll get a notification when the money is in, and you can see it in your wallet’s history. Your wallet balance can pay for all or part of any order.',
      'Once we approve a refund, it reaches your wallet within three days.',
    ],
  },
  {
    id: 'ask', title: '5. How to ask for a refund',
    body: [
      <><Link href={ROUTES.account.orders}>Open the order in your account</Link> and choose Get help, message us on {whatsapp}, or email {email}. Tell us the order reference and what went wrong. A person on our team will reply.</>,
      'Please contact us before disputing a payment with your bank. While a payment is disputed we may pause the order and any subscription delivered for it, and a dispute usually takes longer to settle than a refund from us.',
    ],
  },
  {
    id: 'partners', title: '6. Orders from a partner’s link',
    body: [
      <>If an order placed through a partner’s link is refunded, the partner doesn’t earn commission on it. See the <Link href={`${ROUTES.terms}#partners`}>partner programme terms</Link>.</>,
    ],
  },
  {
    id: 'rights', title: '7. Your rights',
    body: [
      <>This policy is part of our <Link href={ROUTES.terms}>terms</Link>. Nothing in it takes away rights you have under the Federal Competition and Consumer Protection Act.</>,
    ],
  },
]

export default function RefundsPage() {
  if (!legalLive('refunds')) notFound()
  return <LegalPage draft={!LEGAL_APPROVED.refunds} title="Refund policy" updated="18 December 2026" sections={SECTIONS} />
}
