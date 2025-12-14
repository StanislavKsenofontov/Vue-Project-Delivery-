<template>
  <div class="pizza-burger-page">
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
          <button class="btn btn-cart" @click="openCart">Корзина</button>
        </div>
      </div>
    </header>

    <div class="container">
      <div class="restaurant-header">
        <h1>PizzaBurger</h1>
        <div class="restaurant-meta">
          <div class="rating">★<span>4.5</span></div>
          <span>От 350 ₽ • Пицца, бургеры, закуски</span>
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

    <footer>
      <div class="footer-content">
        <div class="logo">
          <router-link to="/" class="logo-link">
            <img src="/image/logo.png" alt="Delivery Food — Главная" />
            <span class="logo-text"></span>
          </router-link>
        </div>
        <div class="footer-links">
          <a href="#">Ресторанам</a>
          <a href="#">Курьерам</a>
          <a href="#">Пресс-центр</a>
          <a href="#">Контакты</a>
        </div>
        <div class="social-icons">
          <a href="#" class="social-icon"><i class="fab fa-instagram"></i></a>
          <a href="#" class="social-icon"><i class="fab fa-facebook-f"></i></a>
          <a href="#" class="social-icon"><i class="fab fa-vk"></i></a>
        </div>
      </div>
    </footer>

    <!-- Модальное окно корзины (заглушка — позже сделаем полноценным) -->
    <Teleport to="body">
      <div v-if="isCartOpen" class="modal-overlay" @click.self="closeCart">
        <div class="modal-content">
          <span class="modal-close" @click="closeCart">&times;</span>
          <h2 class="modal-title">Ваша корзина</h2>
          <div v-if="cartItems.length === 0">
            Корзина пуста
          </div>
          <div v-else>
            <div v-for="item in cartItems" :key="item.id" class="cart-item">
              {{ item.name }} × {{ item.quantity }} = {{ item.price * item.quantity }} ₽
            </div>
            <div class="cart-total">
              Итого: {{ total }} ₽
            </div>
            <button
              v-if="cartItems.length > 0"
              class="btn-checkout"
              @click="checkout"
            >
              Оформить заказ
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Меню — вынесено в реактивные данные (лучше, чем data-атрибуты)
const menuItems = [
  {
    id: 1,
    name: 'Бургер BBQ',
    price: 420,
    description: 'Говяжья котлета, соус BBQ, лук, салат, булочка',
    image: '/image/roll.jpg'
  },
  {
    id: 2,
    name: 'Чизбургер Двойной',
    price: 380,
    description: '2 котлеты, 2 сыра, маринованные огурцы',
    image: '/image/roll.jpg'
  },
  {
    id: 3,
    name: 'Пицца-бургер гибрид',
    price: 520,
    description: 'Пицца в форме бургера: сыр, пепперони, соус',
    image: '/image/roll.jpg'
  },
  {
    id: 4,
    name: 'Картошка по-деревенски',
    price: 180,
    description: 'Запечённая с травами и чесноком',
    image: '/image/roll.jpg'
  },
  {
    id: 5,
    name: 'Наггетсы (6 шт)',
    price: 220,
    description: 'Куриные наггетсы, соус на выбор',
    image: '/image/roll.jpg'
  },
  {
    id: 6,
    name: 'Кола 0,5л',
    price: 120,
    description: 'Газированный напиток',
    image: '/image/roll.jpg'
  }
]

// Корзина
const cartItems = ref([])
const isCartOpen = ref(false)

// Методы
const addToCart = (item) => {
  const existing = cartItems.value.find(i => i.id === item.id)
  if (existing) {
    existing.quantity += 1
  } else {
    cartItems.value.push({ ...item, quantity: 1 })
  }
}

const openCart = () => {
  isCartOpen.value = true
}

const closeCart = () => {
  isCartOpen.value = false
}

const total = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
})

const checkout = () => {
  alert(`Заказ оформлен на ${total.value} ₽!\nСпасибо за покупку 🍔`)
  cartItems.value = []
  closeCart()
}
</script>

<style scoped>
/* Можно оставить пустым — стили уже подключены глобально */
/* Но если нужны локальные — добавьте сюда */
</style>