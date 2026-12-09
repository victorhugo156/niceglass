
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import LeafProjection from '@/components/LeafProjection'
import { ETSY_SHOP_URL } from '@/lib/site'


export default function StorefrontLayout({ children, }: { children: React.ReactNode }) {
  return (
    <>
      <LeafProjection />
      <div className="page">
        <Header />
        {children}
        <Footer etsyShopUrl={ETSY_SHOP_URL} />
      </div>
    </>
  )
}