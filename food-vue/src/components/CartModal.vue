<!-- src/components/CartModal.vue -->
<template>
  <Teleport to="body">
    <div v-if="props.isOpen" class="modal-overlay" @click.self="emit('close')">
      <div class="modal-content">
        <div class="modal-header">
          <h2>Ваш заказ</h2>
          <button @click="emit('close')" class="close-btn">✕</button>
        </div>

        <div v-if="!props.items || props.items.length === 0" class="empty-cart">
          Корзина пуста 😔
        </div>

        <div v-else class="cart-items">
          <div v-for="item in props.items" :key="item.id" class="cart-item">
            <div class="item-info">
              <span class="item-name">{{ item.name }}</span>
              <span class="item-meta">{{ item.price }} ₽</span>
            </div>

            <div class="quantity-controls">
              <button
                @click="decrement(item)"
                class="qty-btn"
                :disabled="item.quantity <= 1"
              >
                –
              </button>
              <span class="qty-value">{{ item.quantity }}</span>
              <button @click="increment(item)" class="qty-btn">+</button>
            </div>

            <span class="item-total">{{ item.price * item.quantity }} ₽</span>
          </div>
        </div>

        <div class="order-total">
          <span>Итого:</span>
          <strong class="total-amount">{{ props.total }} ₽</strong>
        </div>

        <div class="modal-footer">
          <button @click="emit('close')" class="btn-secondary">Назад</button>
          <button
            @click="emit('checkout', props.total)"
            class="btn-primary"
            :disabled="!props.items || props.items.length === 0"
          >
            Оформить заказ
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()

// 🔥 Правильный способ — defineProps и defineEmits (без импорта!)
const props = defineProps({
  isOpen: { type: Boolean, default: false },
  items: { type: Array, default: () => [] },
  total: { type: Number, default: 0 }
})

const emit = defineEmits(['close', 'checkout'])

const increment = (item) => {
  const existing = cart.items.find(i => i.id === item.id)
  if (existing) existing.quantity += 1
}

const decrement = (item) => {
  const existing = cart.items.find(i => i.id === item.id)
  if (existing && existing.quantity > 1) {
    existing.quantity -= 1
  } else {
    cart.items = cart.items.filter(i => i.id !== item.id)
  }
}
</script>

<!-- стили — оставь как у тебя -->
<style scoped>
/* ... твои стили без изменений ... */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
/* ... и всё остальное ... */
</style>