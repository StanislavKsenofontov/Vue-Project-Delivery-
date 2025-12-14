// src/main.js

// 1. Глобальные стили
import './assets/main.css'

// 2. Основные зависимости
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia } from 'pinia'

// 3. Корневой компонент
import App from './App.vue'

// 4. Импорт страниц (View-компонентов)
import HomeView from './views/HomeView.vue'
import ZhadinaView from './views/ZhadinaView.vue'
import TanukiView from './views/TanukiView.vue'
import PizzaBurgerView from './views/PizzaBurgerView.vue'
import PizzaPlusView from './views/PizzaPlusView.vue'
import TochkaEdaView from './views/TochkaEdaView.vue'
import FoodBandView from './views/FoodBandView.vue'

// 5. Настройка маршрутов
const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/zhadina', name: 'Zhadina', component: ZhadinaView },
  { path: '/tanuki', name: 'Tanuki', component: TanukiView },
  { path: '/pizzaburger', name: 'PizzaBurger', component: PizzaBurgerView },
  { path: '/pizzaplus', name: 'PizzaPlus', component: PizzaPlusView },
  { path: '/tochkaeda', name: 'TochkaEda', component: TochkaEdaView },
  { path: '/foodband', name: 'FoodBand', component: FoodBandView }
]

// 6. Создание экземпляров
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

const pinia = createPinia()
const app = createApp(App)

// 7. Подключение плагинов
app.use(router)
app.use(pinia)

// 8. Запуск приложения
app.mount('#app')