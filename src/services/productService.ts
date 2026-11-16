import type { Product } from '../types/product'

const PRODUCT_BASE_URL = import.meta.env.VITE_API_BASE_URL

if (!PRODUCT_BASE_URL) {
  throw new Error('API base URL is not configured') // Check that VITE_API_BASE_URL is configured.
}

async function fetchApi<T>(url: string, signal?:AbortSignal): Promise<T> {
  let response: Response

  try {
    response = await fetch(url, { signal })
  } catch(error) {
    if (signal?.aborted) {
      throw error
    }
    
    throw new Error(
      'Network error: Unable to connect to the server'
    )
  }
  
  //First check 404, Since 404 is not an OK status, your custom 404 error will never execute.
  if(response.status == 404){
    throw new Error("PRODUCT_NOT_FOUND"); //Handle product not found
  }

  // Handle other HTTP errors
  if (!response.ok) {
    throw new Error(`HTTP error:: ${response.status}`)
  }
  
  // Read response body only once
  const text = await response.text(); //storing/reads the response body as text
  if (!text.trim()) {
    throw new Error('EMPTY_RESPONSE'); //Handle empty response
  }

  // Parse the already-read text
  try {
    return JSON.parse(text) as T
  } catch {
    throw new Error('Invalid JSON response from server')
  }
}

export function getProducts(signal?:AbortSignal): Promise<Product[]> {
  return fetchApi<Product[]>(`${PRODUCT_BASE_URL}/products`, signal)
}

export function getCategories(signal?:AbortSignal): Promise<string[]> {
  return fetchApi<string[]>(`${PRODUCT_BASE_URL}/products/categories`, signal);
}

export function getProductById(id: number, signal?:AbortSignal): Promise<Product> {
  return fetchApi<Product>(`${PRODUCT_BASE_URL}/products/${id}`, signal)
}