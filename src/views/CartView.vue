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
    <!-- Shopping Cart -->
  <div v-else class="cart-container">
    <h2>Shopping Cart</h2>

    <div class="cart-content">

      <!-- Cart Items -->
      <div class="cart-items">
        <div
          class="cart-item"
          v-for="item in cartProducts"
          :key="item.id"
        >
          <img :src="item.image" :alt="item.title" />

          <div class="product-info">
            <h3>{{ item.title }}</h3>
            <p>Price: ₹{{ item.price }}</p>
          </div>

          <div class="quantity">
            <button
              @click="cartStore.updateQuantity(item.id, item.quantity - 1)"
              :disabled="item.quantity <= 1"
            >
              -
            </button>

            <span>{{ item.quantity }}</span>

            <button
              @click="cartStore.updateQuantity(item.id, item.quantity + 1)"
            >
              +
            </button>
          </div>

          <button
            class="remove"
            @click="cartStore.removeFromCart(item.id)"
          >
            Remove
          </button>
        </div>
      </div>

      <!-- Order Summary (Outside v-for) -->
      <div class="cart-summary">
        <h2>Order Summary</h2>

        <div>
          <span>Subtotal</span>
          <span>₹{{ cartTotal }}</span>
        </div>

        <div>
          <span>Shipping</span>
          <span>Free</span>
        </div>

        <div class="total">
          <span>Total</span>
          <span>₹{{ cartTotal }}</span>
        </div>

        <button class="checkout">
          Proceed to Checkout
        </button>
      </div>

    </div>
  </div>
</template>