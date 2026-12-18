// The shop's questions and answers. The landing page and the help centre
// both list them, so they can't drift apart.

import type { ReactNode } from 'react'
import Link from '@/components/AppLink'
import { Icon } from '@/components/ui'
import { ROUTES } from '@/lib/routes'
import { WHATSAPP_NUMBER } from '@/lib/constants'
import s from './home.module.css'

// Answers describe what the shop does today; no delivery times or guarantees.
export const FAQS: [string, ReactNode][] = [
  ['How does BuySub work?', 'Pick a subscription and pay in Naira. Our team sets it up and sends you the access details, and you can follow the order from your account.'],
  ['Do I need a dollar card?', 'No. Every price is in Naira and you pay in Naira, so you can get services that usually need a foreign card.'],
  ['How can I pay?', 'By card or bank transfer at checkout, with your BuySub wallet balance, or by placing your order on WhatsApp. Checkout shows the options open at the time.'],
  ['How do I get my subscription?', 'Once your payment is confirmed, our team sets up the subscription and sends you the access details. Your account shows where each order is.'],
  ['Does my plan renew by itself?', 'No. Your account shows when each plan ends, and you can renew it from there when you’re ready.'],
  ['What if something goes wrong?', <>Open the order in your account and choose Get help, or <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className={s.textLink}>message us on WhatsApp</a>. A person on our team will reply.</>],
  ['Can I earn with BuySub?', <>Yes. Stores and creators can join the <Link href={ROUTES.partner.programme} className={s.textLink}>partner programme</Link> and earn commission on orders placed through their link.</>],
]

export function FaqList() {
  return (
    <div className={s.faqs}>
      {FAQS.map(([q, a]) => (
        <details key={q} className={s.faq}>
          <summary className={s.q}>{q}<Icon name="plus" size={18} /></summary>
          <p className={s.a}>{a}</p>
        </details>
      ))}
    </div>
  )
}
