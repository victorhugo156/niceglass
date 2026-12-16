import { notFound } from "next/navigation"
import { cataloguePieces } from "@/lib/catalogue"


export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = cataloguePieces.find((item) => item.id === slug)

  return (
    <>
      {
        product ? (
          <div>
            <h1>{product.name}</h1>
            <p>{product.priceLabel}</p>
          </div>

        )
          :
          (
            notFound()
          )
      }
    </>


  )

}