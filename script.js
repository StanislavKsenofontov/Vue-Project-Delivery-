// Хранилище корзины (можно заменить на localStorage позже)
let cart = [];

// Получаем элементы
const menuGrid = document.getElementById('menu-grid');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');

// Добавление в корзину
menuGrid.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-add-to-cart')) {
        const itemEl = e.target.closest('.menu-item');
        const name = itemEl.dataset.name;
        const price = parseInt(itemEl.dataset.price);
        const desc = itemEl.dataset.desc;

        // Добавляем в корзину
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name, price, desc, quantity: 1 });
        }

        alert(`«${name}» добавлен в корзину`);
    }
});

// Открытие/закрытие корзины
const modal = document.getElementById('cart-modal');
const openBtn = document.getElementById('open-cart-btn');
const closeBtn = document.getElementById('close-cart-btn');

openBtn.addEventListener('click', renderCart);
closeBtn.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});

// Рендер корзины
function renderCart() {
    modal.style.display = 'flex';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-basket fa-2x" style="color: #ccc; margin-bottom: 10px;"></i>
                <p>Корзина пуста</p>
                <p>Добавьте блюда из меню</p>
            </div>
        `;
        cartTotalElement.textContent = '';
        checkoutBtn.style.display = 'none';
        return;
    }

    // Рендерим товары
    let html = '';
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-desc">${item.desc}</div>
                    <div>× ${item.quantity} × ${item.price} ₽ = ${itemTotal} ₽</div>
                </div>
                <button class="cart-remove" data-index="${index}">Удалить</button>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = html;
    cartTotalElement.innerHTML = `<strong>Итого: ${total} ₽</strong>`;
    checkoutBtn.style.display = 'block';

    // Удаление из корзины
    document.querySelectorAll('.cart-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index);
            cart.splice(index, 1);
            renderCart(); // перерисовываем
        });
    });
}

// Оформление заказа (заглушка)
checkoutBtn.addEventListener('click', () => {
    alert(`Заказ на сумму ${cart.reduce((sum, i) => sum + i.price * i.quantity, 0)} ₽ оформлен!`);
    cart = [];
    renderCart();
});