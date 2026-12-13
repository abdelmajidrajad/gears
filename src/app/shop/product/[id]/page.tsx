import { notFound } from 'next/navigation'
import { MOCK_PRODUCTS } from '@/src/features/eshop/data/products'
import { getProductById } from '@/src/features/eshop/data/lookup'
import { ProductPage } from '@/src/features/eshop/components/product/ProductPage'

type Params = { id: string }

export async function generateStaticParams(): Promise<Params[]> {
    return MOCK_PRODUCTS.map((p) => ({ id: p.id }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<Params>
}) {
    const { id } = await params
    const product = getProductById(id)
    if (!product) return {}
    return {
        title: `${product.titleAr} | أكاديمية غراس العلم`,
        description: product.descAr,
    }
}

export default async function ProductRoute({
    params,
}: {
    params: Promise<Params>
}) {
    const { id } = await params
    const product = getProductById(id)
    if (!product) notFound()
    return <ProductPage product={product} />
}