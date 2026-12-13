import { ProductCard } from '../shop/ProductCard'
import type { Product } from '../../types'

export function RelatedProducts({ products }: { products: Product[] }) {
    if (products.length === 0) return null

    return (
        <section
            data-visual="product-related"
            className="flex flex-col gap-4"
            aria-labelledby="related-title"
        >
            <div className="flex items-center gap-3">
                <h2
                    id="related-title"
                    className="md-typescale-title-large font-bold text-ink"
                >
                    منتجات ذات صلة
                </h2>
                <span className="h-px flex-1 bg-divider" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    )
}