import type { Product } from '../types/product'

// Example product search tool
export async function searchProducts(
  query: string
): Promise<Product[]> {

  const response = await fetch(
    `https://fakestoreapi.com/products`
  )

  if (!response.ok) {
    throw new Error('Unable to fetch products')
  }

  const products: Product[] = await response.json()

  return products.filter(product =>
    product.title.toLowerCase().includes(
      query.toLowerCase()
    )
  )
}

// Filter products by budget
export async function filterProducts(
  maxPrice: number,
  category?: string
): Promise<Product[]> {

  const response = await fetch(
    'https://fakestoreapi.com/products'
  )

  if (!response.ok) {
    throw new Error('Unable to fetch products')
  }

  const products: Product[] = await response.json()

  return products.filter(product => {
    const matchesPrice = product.price <= maxPrice

    const matchesCategory =
      !category || product.category === category

    return matchesPrice && matchesCategory
  })
}

// Get product details
export async function getProductDetails(
  productId: number
): Promise<Product | null> {

  const response = await fetch(
    `https://fakestoreapi.com/products/${productId}`
  )

  if (!response.ok) {
    if (response.status === 404) return null

    throw new Error('Unable to fetch product details')
  }

  return response.json()
}