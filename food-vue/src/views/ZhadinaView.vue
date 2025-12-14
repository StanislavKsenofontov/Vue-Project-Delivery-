<template>
  <div class="zhadina-page">
    <!-- Шапка (вынесена) -->
    <Header @open-cart="isCartOpen = true" />

    <!-- Контент -->
    <div class="container">
      <div class="restaurant-header">
        <h1>Жадина-пицца</h1>
        <div class="restaurant-meta">
          <div class="rating">★<span>4.5</span></div>
          <span>От 399 ₽ • Пицца</span>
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
              <span class="price">{{ item.price === 0 ? 'Бесплатно' : item.price + ' ₽' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Подвал (вынесен) -->
    <Footer />

    <!-- Модальное окно (вынесено) -->
    <CartModal
      :is-open="isCartOpen"
      :items="cartItems"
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

// Меню Жадины
const menuItems = [
  {
    id: 1,
    name: 'Жадная',
    price: 499,
    description: 'Мини-пицца, моцарелла, колбаса, томат',
    image: '/image/roll.jpg'
  },
  {
    id: 2,
    name: 'Мини-Пепперони',
    price: 450,
    description: '25 см, пепперони, моцарелла',
    image: '/image/roll.jpg'
  },
  {
    id: 3,
    name: 'Эконом-Маргарита',
    price: 399,
    description: 'Томат, сыр, базилик',
    image: '/image/roll.jpg'
  },
  {
    id: 4,
    name: 'Двойная Сырная',
    price: 520,
    description: 'Моцарелла, чеддер, пармезан',
    image: '/image/roll.jpg'
  },
  {
    id: 5,
    name: 'Овощная Лайт',
    price: 420,
    description: 'Болгарский перец, лук, шампиньоны',
    image: '/image/roll.jpg'
  },
  {
    id: 6,
    name: 'Соус в подарок',
    price: 0,
    description: 'Чесночный или барбекю (к заказу от 800₽)',
    image: '/image/roll.jpg'
  }
]

// Корзина (локальная на странице — позже можно перенести в Pinia)
const cartItems = ref([])

// Открытие корзины
const isCartOpen = ref(false)

// Добавление в корзину
const addToCart = (item) => {
  const existing = cartItems.value.find(i => i.id === item.id)
  if (existing) {
    existing.quantity += 1
  } else {
    cartItems.value.push({ ...item, quantity: 1 })
  }
}

// Обработка оформления заказа
const onCheckout = (total) => {
  alert(`🍕 Заказ оформлен на ${total} ₽!\nСпасибо за покупку в Жадине!`)
  cartItems.value = []
}
</script>

<style scoped>
/* Опционально: можно добавить локальные стили, если нужно */
</style>