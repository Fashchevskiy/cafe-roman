// Кошик і відгуки зберігаються в браузері (localStorage).
// Пізніше ці функції заміните на запити до вашого бекенду.
function load(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; }
  catch (e) { return []; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch (e) { console.warn("Не вдалося зберегти дані", e); }
}
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

let cart = load("romanCart");

function updateBadge() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".badge").forEach(b => b.textContent = count);
}

// ===== Меню: кнопки "В кошик" =====
document.querySelectorAll("[data-name]").forEach(button => {
  button.addEventListener("click", () => {
    const { name, price } = button.dataset;
    const item = cart.find(i => i.name === name);
    if (item) item.qty++;
    else cart.push({ name, price: Number(price), qty: 1 });
    save("romanCart", cart);
    updateBadge();
    button.textContent = "Додано ✓";
    setTimeout(() => button.textContent = "В кошик", 900);
  });
});

// ===== Кошик =====
const cartList = document.getElementById("cart-list");

function changeQty(item, delta) {
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i !== item);
  save("romanCart", cart);
  renderCart();
}

function renderCart() {
  cartList.replaceChildren();
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    const row = el("div", "cart-row");
    const qty = el("div", "qty");
    const minus = el("button", "", "−");
    const plus = el("button", "", "+");
    const remove = el("button", "remove", "✕");
    minus.onclick = () => changeQty(item, -1);
    plus.onclick = () => changeQty(item, 1);
    remove.onclick = () => changeQty(item, -item.qty);
    qty.append(minus, el("span", "", item.qty), plus);
    row.append(el("strong", "", item.name), qty,
               el("span", "price", item.price * item.qty + " ₴"), remove);
    cartList.append(row);
  });
  if (!cart.length) cartList.append(el("p", "empty", "Кошик порожній. Загляньте в меню ☕"));
  document.getElementById("total").textContent = "Разом: " + total + " ₴";
  document.getElementById("order").hidden = !cart.length;
  updateBadge();
}

if (cartList) {
  renderCart();
  document.getElementById("order").addEventListener("click", () => {
    cart = [];
    save("romanCart", cart);
    renderCart();
    alert("Дякуємо! Це демо: замовлення поки нікуди не надсилається.");
  });
}

// ===== Відгуки =====
const reviewForm = document.getElementById("review-form");

function addReviewCard(review) {
  const card = el("article", "card");
  card.append(el("div", "stars", "★".repeat(review.rating) + "☆".repeat(5 - review.rating)),
              el("h3", "", review.name), el("p", "", review.text));
  document.getElementById("reviews").prepend(card);
}

if (reviewForm) {
  const reviews = load("romanReviews");
  reviews.forEach(addReviewCard);
  reviewForm.addEventListener("submit", event => {
    event.preventDefault();
    const review = {
      name: reviewForm.elements.author.value.trim(),
      rating: Number(reviewForm.elements.rating.value),
      text: reviewForm.elements.text.value.trim()
    };
    if (!review.name || !review.text) return;
    reviews.push(review);
    save("romanReviews", reviews);
    addReviewCard(review);
    reviewForm.reset();
  });
}

updateBadge();
