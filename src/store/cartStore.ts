import { defineStore } from "pinia";
import { computed, ref } from 'vue'

interface CartItem {
  productId: number;
  quantity: number;
}

export const useCartStore = defineStore('cartlist',()=>{
    const cartItems  = ref<CartItem[]>([]);

    const cartCount = computed(()=>
        cartItems.value.reduce((total, item) => total + item.quantity, 0)
    )

    function addToCart(productId:number){
        const existingItem = cartItems.value.find((item) => item.productId === productId)

        if(existingItem){
          existingItem.quantity++;
        } else{
            cartItems.value.push({productId, quantity : 1})
        }
    }

    function removeFromCart(productId:number){
       cartItems.value = cartItems.value.filter(item => item.productId !== productId);
    }

    function isIncart(productId:number){
        return cartItems.value.some(item => item.productId === productId);
    }

    function updateQuantity(productId: number, quantity: number) {
      if (quantity <= 0) {
        removeFromCart(productId);
        return;
      }

      const item = cartItems.value.find(
        item => item.productId === productId
      );

      if (item) {
        item.quantity = quantity;
      }
    }

    function clearCart() {
        cartItems.value = [];
    }

    return {
        cartItems,
        cartCount,
        addToCart,
        removeFromCart,
        isIncart,
        updateQuantity,
        clearCart
    }
})