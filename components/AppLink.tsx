'use client'

// next/link, with the href turned into its address on this host
// (lib/surface.ts): on admin.buysub.ng "/admin/orders" renders as "/orders",
// and a shop link renders as https://app.buysub.ng/…. Import this as Link
// everywhere instead of next/link.

import NextLink from 'next/link'
import { forwardRef, type ComponentProps } from 'react'
import { useHref } from '@/lib/routePath'

type Props = ComponentProps<typeof NextLink>

const Link = forwardRef<HTMLAnchorElement, Props>(function Link({ href, ...rest }, ref) {
  const toHref = useHref()
  return <NextLink ref={ref} href={typeof href === 'string' ? toHref(href) : href} {...rest} />
})

export default Link
