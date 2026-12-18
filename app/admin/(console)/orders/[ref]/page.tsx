import { OrderDetail } from '../../../_components/OrderDetail'

export const metadata = { title: 'Order · BuySub admin' }

export default async function Page(props: { params: Promise<{ ref: string }> }) {
  const params = await props.params
  return <OrderDetail orderRef={decodeURIComponent(params.ref)} />
}
