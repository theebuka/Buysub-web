// A legal page: title, date, contents and numbered sections. Server-rendered,
// shared by /privacy and /terms.

import type { ReactNode } from 'react'
import { PageHeader } from '@/components/ui'
import { ROUTES } from '@/lib/routes'
import s from './legal.module.css'

/** A paragraph, or a bulleted list. */
export type Block = ReactNode | { list: ReactNode[] }
export type Section = { id: string; title: string; body: Block[] }

const isList = (b: Block): b is { list: ReactNode[] } => typeof b === 'object' && b !== null && 'list' in b

export function Sections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map(sec => (
        <section key={sec.id} id={sec.id} className={s.section}>
          <h2>{sec.title}</h2>
          {sec.body.map((b, i) => isList(b)
            ? <ul key={i}>{b.list.map((li, j) => <li key={j}>{li}</li>)}</ul>
            : <p key={i}>{b}</p>)}
        </section>
      ))}
    </>
  )
}

export default function LegalPage({ title, updated, intro, sections, contents, children, draft }: {
  title: string
  /** Not yet approved: shown only in development and previews (lib/legal.ts). */
  draft?: boolean
  updated: string
  intro?: ReactNode
  sections: Section[]
  /** Extra entries for "On this page", e.g. a second part rendered as children. */
  contents?: { id: string; title: string }[]
  children?: ReactNode
}) {
  const toc = [...sections.map(x => ({ id: x.id, title: x.title })), ...(contents || [])]
  return (
    <div className={s.page}>
      {draft && <p className={s.draft} role="note">Draft for review. Not published: production returns 404 until it is approved in lib/legal.ts.</p>}
      <PageHeader crumbs={[{ label: 'Help centre', href: ROUTES.help }, { label: title }]} title={title} />
      <p className={s.updated}>Last updated {updated}</p>
      {intro && <p className={s.intro}>{intro}</p>}
      <nav className={s.contents} aria-label="On this page">
        <h2>On this page</h2>
        <ul>{toc.map(x => <li key={x.id}><a href={`#${x.id}`}>{x.title}</a></li>)}</ul>
      </nav>
      <Sections sections={sections} />
      {children}
    </div>
  )
}
