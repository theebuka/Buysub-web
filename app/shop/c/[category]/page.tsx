import ShopPage from '@/components/shop/ShopPage'
import { categoryLabel } from '@/lib/format'

type Params = { params: Promise<{ category: string }> }

export async function generateMetadata(props: Params) {
  const params = await props.params
  const c = decodeURIComponent(params.category).toLowerCase()
  return {
    title: `${categoryLabel(c)} subscriptions · BuySub`,
    description: `Buy ${categoryLabel(c).toLowerCase()} subscriptions in Naira on BuySub.`,
  }
}

export default async function Page(props: Params) {
  const params = await props.params
  return <ShopPage initialCategory={decodeURIComponent(params.category)} />
}
