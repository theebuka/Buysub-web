// ============================================================
// BUYSUB — Site header → catalog messages
// ============================================================
// On a catalog page (the shop, a category) the header's search and Browse menu
// update the catalog in place with these window events, keeping scroll,
// quick view and loaded state. Anywhere else they navigate to the catalog
// URL. The cart has its own store (setCartDrawer in lib/cart.ts).

export const SHOP_EVENTS = {
  openSearch: 'bs:open-search',   // opens the header's search palette
  search: 'bs:shop-search',       // detail: { q: string }
  category: 'bs:shop-category',   // detail: { category: string }
} as const

// ShopPage says when it's mounted. The address can't tell: the shop is "/"
// on app.buysub.ng, and "/" is the landing page on buysub.ng.
let catalogMounted = false
export const markCatalog = (on: boolean) => { catalogMounted = on }
const onCatalog = () => typeof window !== 'undefined' && catalogMounted

function send(name: string, detail: any, fallbackUrl: string) {
  if (onCatalog()) {
    window.dispatchEvent(new CustomEvent(name, { detail }))
    window.scrollTo({ top: 0 })
  } else {
    window.location.href = fallbackUrl
  }
}

export const shop = {
  openSearch: () => window.dispatchEvent(new Event(SHOP_EVENTS.openSearch)),
  search: (q: string) => send(SHOP_EVENTS.search, { q }, `/?q=${encodeURIComponent(q)}`),
  category: (category: string) => send(SHOP_EVENTS.category, { category }, category === 'all' ? '/' : `/c/${encodeURIComponent(category)}`),
}
