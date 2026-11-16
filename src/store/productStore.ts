import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Product } from '../types/product'
import {
  getCategories,
  getProducts,
} from '../services/productService'

export const useProductStore = defineStore('product', () => {
  const products = ref<Product[]>([])
  const categories = ref<string[]>([])
  const searchQuery = ref('')
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const hasLoaded = ref(false)

  let catalogController: AbortController | null

  async function loadCatalog() {
    if(isLoading.value || hasLoaded.value) return

    const controller = new AbortController();
    catalogController = controller;

    isLoading.value = true
    error.value = null

    try{
        const [productsData, categoriesData] = await Promise.all([
            getProducts(controller.signal),
            getCategories(controller.signal)
        ])

        // Don't update the store if this request was cancelled
        // or has been replaced by a newer request.
        if (
          controller.signal.aborted ||
          catalogController !== controller
        ) {
          return
        }

        products.value = productsData
        categories.value = categoriesData

        hasLoaded.value = true

    } catch(err) {
      if(controller.signal.aborted){
        console.log('Catalog request cancelled:', err)
        return
      } 
      error.value = 'Failed to load products'
    } finally {

      if(catalogController === controller) {
        catalogController = null
        isLoading.value = false
      } 
    }
  }

  function cancelCatalogLoad() {
    catalogController?.abort()
  }

  
  function markAsVisited(id:number){
    const product = products.value.find(item => item.id === id);

    if(product){
      product.isVisited = true;
    }
  }

  const normalizedSearchQuery = computed(() => searchQuery.value.trim().toLowerCase())

  const filteredProducts = computed(() => {
    if (!normalizedSearchQuery.value) {
      return products.value
    }

    return products.value.filter(product =>
      product.title.toLowerCase().includes(normalizedSearchQuery.value)
    )
  })

  const sortedProducts = computed(() => {
    return [...filteredProducts.value].sort((a, b) => b.rating.rate - a.rating.rate)
  })

  const groupedProducts = computed(() =>
    categories.value.map((category) => ({
      category,
      products: sortedProducts .value.filter(
        (product) => product.category === category,
      ),
    })),
  )

  return {
    products,
    categories,
    searchQuery,
    loadCatalog,
    cancelCatalogLoad,
    filteredProducts,
    groupedProducts,
    isLoading,
    error,
    hasLoaded,
    markAsVisited
  }
})