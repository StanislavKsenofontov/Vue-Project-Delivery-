<template>
  <div class="foodband-page">
    <Header @open-cart="isCartOpen = true" />
    
    <div class="container">
      <div class="restaurant-header">
        <h1>FoodBand</h1>
        <div class="restaurant-meta">
          <div class="rating">★<span>4.5</span></div>
          <span>От 450 ₽ • Европейская кухня</span>
        </div>
      </div>

      <div class="menu-grid">
        <div
          v-for="item in menuItems"
          :key="item.id"
          class="menu-item"
        >
          <div class="menu-image">
            <img :src="item.image" :alt="item.name" />
          </div>
          <div class="menu-info">
            <h3>{{ item.name }}</h3>
            <p>{{ item.description }}</p>
            <div class="menu-actions">
              <button class="btn-add-to-cart" @click="addToCart(item)">
                В корзину
              </button>
              <span class="price">{{ item.price }} ₽</span>
            </div>
          </div>
        </div>
      </div>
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

// Меню FoodBand
const menuItems = [
  {
    id: 1,
    name: 'Цезарь с курицей',
    price: 380,
    description: 'Курица, айсберг, сухарики, пармезан, соус',
    image: '/image/roll.jpg'
  },
  {
    id: 2,
    name: 'Паста Карбонара',
    price: 450,
    description: 'Спагетти, бекон, яйцо, пармезан, перец',
    image: '/image/roll.jpg'
  },
  {
    id: 3,
    name: 'Стейк Рибай 200г',
    price: 890,
    description: 'Мраморная говядина, соус песто, овощи',
    image: '/image/roll.jpg'
  },
  {
    id: 4,
    name: 'Говяжий бургер',
    price: 420,
    description: 'Котлета, булочка бриошь, сыр, лук, соус',
    image: '/image/roll.jpg'
  },
  {
    id: 5,
    name: 'Тирамису',
    price: 290,
    description: 'Классический итальянский десерт',
    image: '/image/roll.jpg'
  },
  {
    id: 6,
    name: 'Латте',
    price: 180,
    description: 'Эспрессо, молоко, пена',
    image: '/image/roll.jpg'
  }
]

// Pinia-корзина
const cart = useCartStore()
const isCartOpen = ref(false)

const addToCart = (item) => {
  cart.add(item)
}

const onCheckout = (total) => {
  alert(`✅ Заказ оформлен на ${total} ₽!\nСпасибо за покупку в FoodBand!`)
  cart.clear()
  isCartOpen.value = false
}
</script>

<style scoped>
/* Опционально: локальные стили, если нужно */
</style>