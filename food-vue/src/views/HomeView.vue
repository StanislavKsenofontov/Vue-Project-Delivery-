<template>
  <div class="home-page">
    <!-- Шапка -->
    <header>
      <div class="header-content">
        <div class="logo">
          <router-link to="/" class="logo-link">
            <img src="/image/logo.png" alt="Delivery Food — Главная" />
          </router-link>
        </div>
        <div class="header-buttons">
          <button class="btn btn-login">Войти</button>
          <button class="btn btn-cart">Корзина</button>
        </div>
      </div>
    </header>

    <!-- Контент -->
    <div class="container">
      <div class="banner">
        <div class="banner-text">
          <h1>Онлайн-сервис доставки еды на дом</h1>
          <p>Блюда из любимого ресторана привезет курьер в перчатках, маске и с антисептиком</p>
        </div>
        <div class="banner-image">
          <img src="/image/banner.png" alt="Свежие продукты" />
        </div>
      </div>

      <main>
        <h2 class="section-title">Рестораны</h2>
        <div class="search-bar">
          <input type="text" class="search-input" placeholder="Поиск блюд и ресторанов" />
        </div>
        <div class="restaurants-grid">
          <!-- 1. Пицца плюс -->
          <router-link to="/pizzaplus" class="restaurant-link">
            <div class="restaurant-card">
              <div class="restaurant-image">
                <img src="/image/1 eda.avif" alt="Пицца плюс" />
              </div>
              <div class="restaurant-info">
                <div class="restaurant-name">Пицца плюс</div>
                <div class="restaurant-meta">
                  <div class="rating">★ <span>4.5</span></div>
                  <span>От 900 ₽ • Пицца</span>
                  <span class="delivery-time">50 мин</span>
                </div>
              </div>
            </div>
          </router-link>

          <!-- 2. Тануки -->
          <router-link to="/tanuki" class="restaurant-link">
            <div class="restaurant-card">
              <div class="restaurant-image">
                <img src="/image/2 eda.jpg" alt="Тануки" />
              </div>
              <div class="restaurant-info">
                <div class="restaurant-name">Тануки</div>
                <div class="restaurant-meta">
                  <div class="rating">★ <span>4.5</span></div>
                  <span>От 900 ₽ • Пицца и суши</span>
                  <span class="delivery-time">50 мин</span>
                </div>
              </div>
            </div>
          </router-link>

          <!-- 3. FoodBand -->
          <router-link to="/foodband" class="restaurant-link">
            <div class="restaurant-card">
              <div class="restaurant-image">
                <img src="/image/3 eda.webp" alt="FoodBand" />
              </div>
              <div class="restaurant-info">
                <div class="restaurant-name">FoodBand</div>
                <div class="restaurant-meta">
                  <div class="rating">★ <span>4.5</span></div>
                  <span>От 900 ₽ • Европейская кухня</span>
                  <span class="delivery-time">45 мин</span>
                </div>
              </div>
            </div>
          </router-link>

          <!-- 4. Жадина-пицца -->
          <router-link to="/zhadina" class="restaurant-link">
            <div class="restaurant-card">
              <div class="restaurant-image">
                <img src="/image/4 eda.webp" alt="Жадина-пицца" />
              </div>
              <div class="restaurant-info">
                <div class="restaurant-name">Жадина-пицца</div>
                <div class="restaurant-meta">
                  <div class="rating">★ <span>4.5</span></div>
                  <span>От 600 ₽ • Пицца</span>
                  <span class="delivery-time">40 мин</span>
                </div>
              </div>
            </div>
          </router-link>

          <!-- 5. Точка еды -->
          <router-link to="/tochkaeda" class="restaurant-link">
            <div class="restaurant-card">
              <div class="restaurant-image">
                <img src="/image/5 eda.avif" alt="Точка еды" />
              </div>
              <div class="restaurant-info">
                <div class="restaurant-name">Точка еды</div>
                <div class="restaurant-meta">
                  <div class="rating">★ <span>4.5</span></div>
                  <span>От 400 ₽ • Комплексы</span>
                  <span class="delivery-time">35 мин</span>
                </div>
              </div>
            </div>
          </router-link>

          <!-- 6. PizzaBurger -->
          <router-link to="/pizzaburger" class="restaurant-link">
            <div class="restaurant-card">
              <div class="restaurant-image">
                <img src="/image/6 eda.jpg" alt="PizzaBurger" />
              </div>
              <div class="restaurant-info">
                <div class="restaurant-name">PizzaBurger</div>
                <div class="restaurant-meta">
                  <div class="rating">★ <span>4.5</span></div>
                  <span>От 800 ₽ • Пицца, бургеры</span>
                  <span class="delivery-time">55 мин</span>
                </div>
              </div>
            </div>
          </router-link>
        </div>
      </main>
    </div>

    <!-- Подвал -->
    <footer>
      <div class="footer-content">
        <div class="logo">
          <router-link to="/" class="logo-link">
            <img src="/image/logo.png" alt="Delivery Food — Главная" />
            <span class="logo-text">Delivery Food</span>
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
  </div>
</template>

<script setup>
// Пока пусто — позже добавим логику входа/поиска
</script>

<style scoped>
/* Можно оставить пустым — стили подключены глобально */
</style>