<script setup lang="ts">
import { RouterLink } from 'vue-router';
import type { Product } from '../types/product';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';

const wishlist = useWishlistStore();
const cartStore = useCartStore();

defineProps<{
  product: Product;
}>()

function toggleWishlist(productId: number) {
  wishlist.toggleWishlist(productId);
}

function addToCart(productId: number){
   cartStore.addToCart(productId);
}
</script>

<template>
  <RouterLink
    :to="`/products/${product.id}`"
    class="product-card"
    :aria-label="`View ${product.title}`"
  >
    <div class="product-image">
      <p v-if="product.isVisited" class="is-visited">Already Viewed</p>
      <img
        :src="product.image"
        :alt="product.title"
        loading="lazy"
      />

       <!-- Favorite button -->
      <button
        type="button"
        class="favorite-btn"
        :aria-label="
          wishlist.isWishlisted(product.id)
            ? 'Remove from wishlist'
            : 'Add to wishlist'
        "
        :aria-pressed="wishlist.isWishlisted(product.id)"
        @click.prevent.stop="toggleWishlist(product.id)"
      >
        <span aria-hidden="true">
          {{ wishlist.isWishlisted(product.id) ? '&#9829' : '&#9825' }}
        </span>
      </button>
    </div>

    <div class="product-info">
      <p class="product-category">{{ product.category }}</p>

      <h3>{{ product.title }}</h3>

      <div class="product-meta">
        <span class="rating">
          <span aria-hidden="true">&#9733;</span>
          {{ product.rating.rate.toFixed(1) }}
        </span>

        <span class="review-count">
          ({{ product.rating.count }})
        </span>

        <span class="product-price">
          {{ product.price.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD'
          }) }}
        </span>
      </div>
      <button type="button" @click.prevent.stop="addToCart(product.id)" class="action-button addToCart-button">Add to Cart</button>
    </div>
  </RouterLink>
</template>