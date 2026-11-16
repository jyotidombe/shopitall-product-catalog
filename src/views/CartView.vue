<script setup lang="ts">
import { computed } from 'vue';
import { useCartStore } from '../store/cartStore';
import { useProductStore } from '../store/productStore';

const cartStore = useCartStore();
const productStore = useProductStore();

const cartProducts = computed(() =>
    cartStore.cartItems.map(item => {
        const product = productStore.products.find(product => 
            product.id === item.productId
        );

        return product ? {...product, quantity: item.quantity } : null
    }).filter(item => item !== null)
);

const cartTotal = computed(()=>
    cartProducts.value.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )
);

</script>
<template>
  <div v-if="cartProducts.length === 0" class="empty-state">
    <div class="empty-state-icon">
      <img src="../assets/empty-cart.png" alt="Empty cart" />
    </div>
    <h2>Your cart is empty</h2>
    <p>Add products you like and find them here later.</p>
    <RouterLink to="/" class="action-button">
        Explore products
    </RouterLink>
  </div>
  <div v-for="item in cartProducts" :key="item.id">
    <h3>{{ item.title }}</h3>
    <p>Price: {{ item.price }}</p>

    <button
      @click="cartStore.updateQuantity(item.id, item.quantity - 1)"
    >
      −
    </button>

    <span>{{ item.quantity }}</span>

    <button
      @click="cartStore.updateQuantity(item.id, item.quantity + 1)"
    >
      +
    </button>

    <button @click="cartStore.removeFromCart(item.id)">
      Remove
    </button>
  </div>

  <h3 v-if="cartProducts.length">Total: {{ cartTotal }}</h3>
</template>