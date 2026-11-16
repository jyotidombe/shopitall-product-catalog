
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import type { Product } from '../types/product'
import {
  getProducts,
  getCategories,
  getProductById,
} from '../services/productService'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

function mockResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

const mockProduct = {
  id: 1,
  title: 'Test Product',
  price: 29.99,
  description: 'A test product',
  category: 'electronics',
  image: 'https://example.com/product.jpg',
  rating: { rate: 4.5, count: 10 },
  isVisited: false
} satisfies Product

describe('productService', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  describe('getProducts', () => {
    it('returns products when the request succeeds', async () => {
      vi.mocked(fetch).mockResolvedValue(
        mockResponse([mockProduct]),
      )

      const result = await getProducts()

      expect(result).toEqual([mockProduct])
      expect(fetch).toHaveBeenCalledWith(
        `${BASE_URL}/products`,
        { signal: undefined },
      )
    })

    it('throws an HTTP error when the server responds with 500', async () => {
      vi.mocked(fetch).mockResolvedValue(
        mockResponse({}, 500),
      )

      await expect(getProducts()).rejects.toThrow(
        'HTTP error:: 500',
      )
    })

    it('throws a network error when fetch fails', async () => {
      vi.mocked(fetch).mockRejectedValue(
        new TypeError('Failed to fetch'),
      )

      await expect(getProducts()).rejects.toThrow(
        'Network error: Unable to connect to the server',
      )
    })

    it('passes the AbortSignal to fetch', async () => {
      vi.mocked(fetch).mockResolvedValue(
        mockResponse([mockProduct]),
      )

      const controller = new AbortController()

      await getProducts(controller.signal)

      expect(fetch).toHaveBeenCalledWith(
        `${BASE_URL}/products`,
        { signal: controller.signal },
      )
    })

    it('propagates an abort error when the request is cancelled', async () => {
      const controller = new AbortController()
      controller.abort()

      const abortError = new DOMException(
        'The operation was aborted',
        'AbortError',
      )

      vi.mocked(fetch).mockRejectedValue(abortError)

      await expect(
        getProducts(controller.signal),
      ).rejects.toThrow(abortError)
    })
  })

  describe('getCategories', () => {
    it('returns categories when the request succeeds', async () => {
      const categories = ['electronics', 'jewelery']

      vi.mocked(fetch).mockResolvedValue(
        mockResponse(categories),
      )

      const result = await getCategories()

      expect(result).toEqual(categories)
      expect(fetch).toHaveBeenCalledWith(
        `${BASE_URL}/products/categories`,
        { signal: undefined },
      )
    })
  })

  describe('getProductById', () => {
    it('returns a product by its ID', async () => {
      vi.mocked(fetch).mockResolvedValue(
        mockResponse(mockProduct),
      )

      const result = await getProductById(1)

      expect(result).toEqual(mockProduct)
      expect(fetch).toHaveBeenCalledWith(
        `${BASE_URL}/products/1`,
        { signal: undefined },
      )
    })

    it('throws an HTTP error when the product is not found', async () => {
      vi.mocked(fetch).mockResolvedValue(
        mockResponse({}, 404),
      )

      await expect(getProductById(999)).rejects.toThrow(
        'PRODUCT_NOT_FOUND',
      )
    })
  })
})
