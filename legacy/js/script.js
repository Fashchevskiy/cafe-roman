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

// Виділяє натиснуту вкладку
function setActive(button) {
  button.parentElement.querySelectorAll(".tab")
    .forEach(t => t.classList.toggle("active", t === button));
}

// Коротке повідомлення внизу екрана
let toastTimer;
function toast(message) {
  let box = document.querySelector(".toast");
  if (!box) {
    box = el("div", "toast");
    box.setAttribute("role", "status");
    document.body.append(box);
  }
  box.textContent = message;
  box.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("show"), 1800);
}

let cart = load("romanCart");

function updateBadge() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".badge").forEach(b => b.textContent = count);
}

// ===== Додавання в кошик (викликається з menu.js) =====
function addToCart(name, price, count = 1) {
  const item = cart.find(i => i.name === name);
  if (item) item.qty += count;
  else cart.push({ name, price, qty: count });
  save("romanCart", cart);
  updateBadge();
  toast(name + " — у кошику");
  document.querySelectorAll(".badge").forEach(b => {
    b.classList.remove("bump");
    void b.offsetWidth;            // перезапуск анімації
    b.classList.add("bump");
  });
}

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
  if (!cart.length) cartList.append(el("p", "empty", "Кошик порожній. Загляньте в меню."));
  document.getElementById("total").textContent = "Разом: " + total + " ₴";
  ["order", "where", "total"].forEach(id => document.getElementById(id).hidden = !cart.length);
  updateBadge();
}

if (cartList) {
  renderCart();
  let where = "У залі";
  document.querySelectorAll("[data-where]").forEach(button => {
    button.addEventListener("click", () => {
      where = button.dataset.where;
      setActive(button);
    });
  });

  // Замість alert показуємо "чек"
  document.getElementById("order").addEventListener("click", () => {
    const receipt = document.getElementById("receipt");
    const lines = cart.map(i => el("p", "", i.name + " × " + i.qty + " — " + i.price * i.qty + " ₴"));
    const total = document.getElementById("total").textContent;
    receipt.replaceChildren(el("h3", "", "Дякуємо!"), ...lines,
      el("strong", "", total + " · " + where),
      el("small", "", "Це демо: замовлення поки нікуди не надсилається."));
    receipt.hidden = false;
    cart = [];
    save("romanCart", cart);
    renderCart();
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
    counter.textContent = "0 / 500";
    toast("Дякуємо за відгук!");
  });
  const counter = document.getElementById("counter");
  reviewForm.elements.text.addEventListener("input", event => {
    counter.textContent = event.target.value.length + " / 500";
  });
}

// ===== Про нас: вкладки =====
document.querySelectorAll("[data-tab]").forEach(button => {
  button.addEventListener("click", () => {
    setActive(button);
    document.querySelectorAll("[data-panel]").forEach(panel => {
      panel.hidden = panel.dataset.panel !== button.dataset.tab;
    });
  });
});

// ===== Про нас: чи відчинено зараз =====
const statusLine = document.getElementById("status");
if (statusLine) {
  const hour = new Date().getHours();
  const open = hour >= 8 && hour < 21;
  statusLine.textContent = open ? "Зараз відчинено" : "Зараз зачинено, чекаємо з 08:00";
  statusLine.classList.toggle("open", open);
}

// Лічильник вподобаних страв у шапці
function updateFavCount() {
  const count = load("romanLikes").length;
  document.querySelectorAll(".fav-count").forEach(n => n.textContent = count);
}

updateFavCount();
updateBadge();
