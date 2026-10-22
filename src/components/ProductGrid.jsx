import ProductCard from './ProductCard'

export default function ProductGrid({ products, columns = 3, compact = false }) {
  const gridClass =
    columns === 2
      ? 'sm:grid-cols-2'
      : columns === 4
        ? 'sm:grid-cols-2 lg:grid-cols-4'
        : 'sm:grid-cols-2 lg:grid-cols-3'

  return (
    <div className={`grid gap-6 sm:gap-7 ${gridClass}`}>
      {products.map((product, index) => (
        <ProductCard key={product.slug} product={product} index={index} compact={compact} />
      ))}
    </div>
  )
}
