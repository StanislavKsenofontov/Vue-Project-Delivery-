<!-- src/components/Header.vue -->
<template>
  <header>
    <div class="header-content">
      <div class="logo">
        <router-link to="/" class="logo-link">
          <img src="/image/logo.png" alt="Delivery Food — Главная" />
          <span class="logo-text"></span>
        </router-link>
      </div>
      <div class="header-buttons">
        <button class="btn btn-login">Войти</button>
        <button class="btn btn-cart" @click="$emit('open-cart')">
          Корзина
          <span v-if="cartCount > 0" class="cart-count">{{ cartCount }}</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'
import { computed } from 'vue'

defineEmits(['open-cart'])

const cart = useCartStore()
const cartCount = computed(() => cart.count)
</script>

<style scoped>
.cart-count {
  background: #e53935;
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 0.8rem;
  margin-left: 5px;
}
</style>