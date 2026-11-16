<script setup lang="ts">
import { useCartStore } from '../store/cartStore'

const cartStore = useCartStore();

</script>
<template>
    <router-link to="/cart" class="favorite-link"
    aria-label="View your cart">
        <span class="cart-icon" aria-hidden="true">&#128722</span>
        <span
        v-if="cartStore.cartCount > 0"
        class="cart-count"
        aria-label="Items in cart"
        >
        {{ cartStore.cartCount }}
        </span>
    </router-link>
</template>