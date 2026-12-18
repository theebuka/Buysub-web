import { notFound } from 'next/navigation'
import Link from '@/components/AppLink'
import { LEGAL_APPROVED, legalLive } from '@/lib/legal'
import LegalPage, { type Section } from '@/components/legal/LegalPage'
import { ROUTES } from '@/lib/routes'
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '@/lib/constants'

// Written from what the shop, the API and the partner programme actually
// collect and where it goes. Change it when that changes: a new provider, a
// new cookie, a new kind of data.

// Rendered per request so an unapproved draft answers a real 404, not the
// not-found page with a 200 (which is what a prerendered notFound() gives).
export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Privacy policy · BuySub',
  description: 'What BuySub collects, why, who it is shared with, and your rights under the Nigeria Data Protection Act.',
}

const email = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

const SECTIONS: Section[] = [
  {
    id: 'who', title: '1. Who we are',
    body: [
      'BuySub sells access to digital subscriptions, priced and paid in Naira. This policy explains what personal data we collect when you use buysub.ng, app.buysub.ng and partner.buysub.ng, or order from us on WhatsApp, and what we do with it.',
      <>We decide how your data is used, so we are responsible for it under the Nigeria Data Protection Act 2023. Questions about this policy go to {email}.</>,
    ],
  },
  {
    id: 'collect', title: '2. What we collect',
    body: [
      'What you give us:',
      { list: [
        'Your account: name, email address, phone number and, if you choose to, your gender. Your password is stored by our sign-in provider in a form we can’t read.',
        'Your orders: what you buy, the plan and price, the currency you viewed it in, promo codes, the email or details a service needs to set up your subscription, and the access details we send you.',
        'Your wallet: top-ups, refunds, credits and what you spend.',
        'Messages: support conversations, reviews you post, and anything you tell us on WhatsApp or in the live chat.',
        'If you apply to be a partner: your store name, contact details, where you sell, business details if you have them, payout details (a bank account or a crypto wallet address) and your anti-money-laundering declaration.',
      ] },
      'What we collect as you use the site:',
      { list: [
        'Your cart and saved items, kept in your browser and, when you’re signed in, on your account.',
        'When you open a partner’s link: the partner’s code, your IP address, your browser, the page you came from and the page you landed on.',
        'Technical data our hosting provider logs with every request, such as IP address, browser and device type, and the pages requested.',
      ] },
      'Payments: card and bank payments are made on our payment provider’s page. We receive the payment’s status and reference, never your full card number or your bank login.',
    ],
  },
  {
    id: 'use', title: '3. How we use it',
    body: [
      { list: [
        'To set up and deliver what you order, and to show you its status in your account.',
        'To take payments, run your wallet, and give refunds and credits.',
        'To answer you when you contact us.',
        'To send messages about your account and orders, such as order updates, sign-in and password emails, and renewal reminders before a plan ends.',
        'To credit partners for orders placed through their links and to pay their commission.',
        'To keep the service secure: to prevent fraud and abuse, and to investigate payments that are disputed.',
        'To meet our legal obligations, such as keeping transaction records.',
      ] },
      'We rely on our contract with you for the first five, on our legitimate interest in a secure service for the sixth, and on the law for the last. We don’t sell your data, and we don’t use it for advertising.',
    ],
  },
  {
    id: 'share', title: '4. Who we share it with',
    body: [
      'Only with the providers that help us run BuySub, and only what each needs:',
      { list: [
        'Supabase: our database and sign-in.',
        'Cloudflare: hosting and security for our websites and API.',
        'Paystack and Bachs: card and bank payments.',
        'Resend: the emails we send you.',
        'Tawk.to: the live chat on our public pages.',
        'WhatsApp (Meta): if you order or talk to us on WhatsApp.',
        'The subscription’s service, when setting up your subscription needs details such as your email address.',
      ] },
      'A partner sees that an order came through their link, with its reference, total and their commission. They don’t see your name or contact details.',
      'We may also share data when the law requires it, or to protect our customers or BuySub from fraud.',
      'Some of these providers store data outside Nigeria. We use providers that protect it to the standard the Data Protection Act requires.',
    ],
  },
  {
    id: 'cookies', title: '5. Cookies and storage in your browser',
    body: [
      'We use a small number of cookies and browser storage, all needed for the site to work:',
      { list: [
        'Your sign-in session, so you stay signed in.',
        'Your cart, saved items, chosen currency and light or dark theme.',
        'A partner’s referral code, for 30 days after you open their link, so their referral counts if you order.',
      ] },
      'We don’t use advertising or tracking cookies. The live chat, run by Tawk.to, sets its own cookies when it loads. You can clear cookies in your browser at any time, but you’ll be signed out and your cart may empty.',
    ],
  },
  {
    id: 'keep', title: '6. How long we keep it',
    body: [
      'We keep your account data while your account is open. Records of orders, payments, wallet transactions and partner payouts are kept for as long as the law requires us to keep financial records, even after an account is closed. Referral click records are kept while they are needed to settle commission.',
    ],
  },
  {
    id: 'rights', title: '7. Your rights',
    body: [
      'Under the Nigeria Data Protection Act 2023 you can ask us to:',
      { list: [
        'Tell you what data we hold about you and give you a copy.',
        'Correct data that is wrong. You can change your name and phone number yourself in your account settings.',
        'Delete your data, unless we have to keep it by law.',
        'Stop or limit how we use it, or send it to you in a form you can pass to another service.',
      ] },
      <>Email {email} from the address on your account, or <Link href={ROUTES.account.support}>write to us from your account</Link>. We’ll reply within 30 days. If you’re not satisfied with our answer, you can complain to the Nigeria Data Protection Commission.</>,
    ],
  },
  {
    id: 'security', title: '8. Security',
    body: [
      'Data travels to and from BuySub encrypted, access to it is limited to the people who need it to serve you, and passwords are never stored in a readable form. No service can promise perfect security, so please keep your password to yourself and tell us straight away if you think someone else has used your account.',
    ],
  },
  {
    id: 'children', title: '9. Children',
    body: ['BuySub is for people aged 18 and over. We don’t knowingly collect data from children. If you believe a child has given us their data, contact us and we’ll delete it.'],
  },
  {
    id: 'changes', title: '10. Changes to this policy',
    body: ['When we change this policy we’ll update the date at the top of this page, and tell you by email or in your account if the change affects how we use your data.'],
  },
  {
    id: 'contact', title: '11. Contact us',
    body: [<>Email {email}, or message us on <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</>],
  },
]

export default function PrivacyPage() {
  if (!legalLive('privacy')) notFound()
  return <LegalPage draft={!LEGAL_APPROVED.privacy} title="Privacy policy" updated="18 December 2026" sections={SECTIONS} />
}
