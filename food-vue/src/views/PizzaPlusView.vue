<!-- src/views/PizzaPlusView.vue -->
<template>
  <div class="pizza-plus-page">
    <Header @open-cart="isCartOpen = true" />
    <div class="container">
      <h1>Пицца Плюс — заглушка</h1>
      <p>Здесь будет ваше меню. Пришлите HTML — я сделаю готовый компонент.</p>
    </div>
    <Footer />
    <CartModal
      :is-open="isCartOpen"
      :items="cart.items"
      @close="isCartOpen = false"
      @checkout="onCheckout"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import CartModal from '@/components/CartModal.vue'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
const isCartOpen = ref(false)

const onCheckout = (total) => {
  alert(`✅ Заказ оформлен на ${total} ₽!`)
  cart.clear()
  isCartOpen.value = false
}
</script>

<style scoped>
/* Можно оставить пустым — стили глобальные */
</style>