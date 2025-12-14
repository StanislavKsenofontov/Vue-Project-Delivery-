<!-- src/components/Footer.vue -->
<template>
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
</template>