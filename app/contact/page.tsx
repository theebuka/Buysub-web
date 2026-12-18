import { ButtonLink, Card, Icon, PageHeader, WhatsAppGlyph } from '@/components/ui'
import { ROUTES } from '@/lib/routes'
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '@/lib/constants'
import s from '../help/help.module.css'

// Replaces Framer's contact page, whose form sent messages to Framer and
// whose phone number was a placeholder.

export const metadata = {
  title: 'Contact us · BuySub',
  description: 'Reach BuySub on WhatsApp or by email, or write to us from your account.',
}

export default function ContactPage() {
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi BuySub, ')}`
  return (
    <div className={s.page}>
      <PageHeader
        crumbs={[{ label: 'Help centre', href: ROUTES.help }, { label: 'Contact us' }]}
        title="Contact us"
        description="WhatsApp is quickest. If it’s about an order, have its reference ready."
      />

      <Card className={s.hero}>
        <div className={s.heroIcon}><WhatsAppGlyph size={24} /></div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 className={s.heroTitle}>Chat with us on WhatsApp</h2>
          <p className={s.heroText}>Orders, payments, delivery and renewals, answered by a person on our team.</p>
        </div>
        <ButtonLink href={wa} external iconRight="external">Start a chat</ButtonLink>
      </Card>

      <div className={s.grid}>
        <Card className={s.topic}>
          <span className={s.topicIcon}><Icon name="message" size={20} /></span>
          <h3 className={s.topicTitle}>Email</h3>
          <p className={s.topicText}>For anything that isn’t urgent, including partnerships and press. We reply by email.</p>
          <ButtonLink href={`mailto:${CONTACT_EMAIL}`} variant="secondary" size="md">{CONTACT_EMAIL}</ButtonLink>
        </Card>
        <Card className={s.topic}>
          <span className={s.topicIcon}><Icon name="receipt" size={20} /></span>
          <h3 className={s.topicTitle}>About an order</h3>
          <p className={s.topicText}>Write to us from your account and the conversation stays with your order history.</p>
          <ButtonLink href={ROUTES.account.support} variant="secondary" size="md" iconRight="arrowRight">Write to us</ButtonLink>
        </Card>
        <Card className={s.topic}>
          <span className={s.topicIcon}><Icon name="help" size={20} /></span>
          <h3 className={s.topicTitle}>Quick answers</h3>
          <p className={s.topicText}>Delivery, payment and renewal questions, answered in the help centre.</p>
          <ButtonLink href={ROUTES.faq} variant="secondary" size="md" iconRight="arrowRight">Read the FAQs</ButtonLink>
        </Card>
      </div>
    </div>
  )
}
