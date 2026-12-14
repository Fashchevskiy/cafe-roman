// Меню: картки страв, категорії, пошук, "сердечка" та вікно з додатками.
// Нову страву додавайте в список MENU.
(() => {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;

  // Власні фото: images/menu/<id>.jpg (якщо фото немає, показується малюнок)
  const MENU = [
    { id: "espresso",   cat: "Кава", name: "Еспресо", text: "Міцний і насичений", size: "30 мл", price: 45, icon: "small" },
    { id: "americano",  cat: "Кава", name: "Американо", text: "М'який смак", size: "200 мл", price: 55, icon: "cup" },
    { id: "cappuccino", cat: "Кава", name: "Капучино", text: "З ніжною пінкою", size: "250 мл", price: 75, icon: "cup", badge: "Хіт" },
    { id: "latte",      cat: "Кава", name: "Лате", text: "Багато молока", size: "300 мл", price: 85, icon: "glass" },
    { id: "raf",        cat: "Кава", name: "Раф ванільний", text: "Вершковий і солодкий", size: "300 мл", price: 95, icon: "glass", badge: "Нове" },
    { id: "cacao",      cat: "Напої", name: "Какао", text: "З маршмелоу", size: "300 мл", price: 80, icon: "cup" },
    { id: "tea",        cat: "Напої", name: "Чай листовий", text: "Чорний, зелений або трав'яний", size: "400 мл", price: 60, icon: "pot" },
    { id: "lemonade",   cat: "Напої", name: "Лимонад", text: "Домашній", size: "350 мл", price: 70, icon: "lemon" },
    { id: "croissant",  cat: "Десерти", name: "Круасан", text: "Масляний, свіжоспечений", size: "90 г", price: 65, icon: "croissant" },
    { id: "cheesecake", cat: "Десерти", name: "Чизкейк", text: "Класичний Нью-Йорк", size: "130 г", price: 120, icon: "cake", badge: "Хіт" },
    { id: "tiramisu",   cat: "Десерти", name: "Тірамісу", text: "З маскарпоне", size: "140 г", price: 130, icon: "cake" },
    { id: "bun",        cat: "Десерти", name: "Булочка з корицею", text: "Тепла, з глазур'ю", size: "110 г", price: 70, icon: "bun" }
  ];

  const EXTRAS = {
    "Кава":    [["Рослинне молоко", 20], ["Ванільний сироп", 15], ["Подвійний шот", 20]],
    "Напої":   [["Мед", 15], ["Лимон", 5], ["Імбир", 10]],
    "Десерти": [["Кулька морозива", 35], ["Шоколадний топінг", 15], ["Свіжі ягоди", 30]]
  };

  const ICONS = {
    small:  '<path d="M20 30h20v8a10 10 0 01-20 0zM40 32q9 1 0 10M14 52h32M26 22q-4-5 0-10M34 22q-4-5 0-10"/>',
    cup:    '<path d="M14 26h30v12a15 15 0 01-30 0zM44 29q12 1 0 14M10 58h40M23 19q-4-5 0-11M35 19q-4-5 0-11"/>',
    glass:  '<path d="M18 14h26l-4 44H22zM20 27h22M22 38q9 5 18 0"/>',
    pot:    '<path d="M16 28h28v16a12 12 0 01-12 12h-4a12 12 0 01-12-12zM44 32q14-2 8 12l-8 4M16 36L6 24M22 28q8-10 16 0M30 18v-4"/>',
    lemon:  '<path d="M18 22h24l-3 36H21zM34 22l8-16M20 34h20"/><circle cx="18" cy="20" r="9"/><path d="M18 11v18M9 20h18"/>',
    croissant: '<path d="M6 44q4-24 26-24t26 24q-10-10-18-6-8-4-16 0-8-4-18 6zM24 22l-4 18M40 22l4 18"/>',
    cake:   '<path d="M10 30l40-10v34H10zM10 30h40M10 42h40"/><circle cx="34" cy="17" r="5"/>',
    bun:    '<path d="M8 44q0-24 24-24t24 24q0 8-8 8H16q-8 0-8-8zM32 40q6 0 4-5-4-6-11-1-6 9 4 13 14 3 18-10"/>'
  };
  const icon = name => `<svg viewBox="0 0 64 64" aria-hidden="true">${ICONS[name]}</svg>`;

  let likes = load("romanLikes");
  let category = "all";
  const search = document.getElementById("search");      // є лише на сторінці меню
  const favorites = grid.hasAttribute("data-favorites");

  function picture(item) {
    const box = el("div", "dish-pic");
    box.innerHTML = icon(item.icon);
    const img = el("img");
    img.alt = item.name;
    img.onerror = () => img.remove();
    img.src = `images/menu/${item.id}.jpg`;
    box.append(img);
    return box;
  }

  function stepper() {
    const box = el("div", "stepper");
    const minus = el("button", "", "−"), count = el("span", "", 1), plus = el("button", "", "+");
    minus.type = plus.type = "button";
    minus.setAttribute("aria-label", "Менше");
    plus.setAttribute("aria-label", "Більше");
    box.value = 1;
    const set = v => { box.value = Math.min(20, Math.max(1, v)); count.textContent = box.value; box.onchange?.(); };
    minus.onclick = () => set(box.value - 1);
    plus.onclick = () => set(box.value + 1);
    box.append(minus, count, plus);
    return box;
  }

  function card(item) {
    const node = el("article", "dish");
    const pic = picture(item);
    pic.onclick = () => openDish(item);
    if (item.badge) pic.append(el("span", "tag", item.badge));

    const like = el("button", "like", "♥");
    like.setAttribute("aria-label", "Подобається");
    like.classList.toggle("on", likes.includes(item.id));
    like.onclick = event => {
      event.stopPropagation();
      likes = likes.includes(item.id) ? likes.filter(i => i !== item.id) : [...likes, item.id];
      save("romanLikes", likes);
      like.classList.toggle("on");
      updateFavCount();
      if (favorites) render();          // прибрана страва зникає зі сторінки
    };
    pic.append(like);

    const info = el("div", "dish-info");
    const more = el("button", "more", "Додатки →");
    more.onclick = () => openDish(item);
    const price = el("p", "price", item.price + " ₴");
    price.append(el("small", "", item.size));
    const count = stepper();
    const add = el("button", "btn", "В кошик");
    add.onclick = () => addToCart(item.name, item.price, count.value);
    const row = el("div", "dish-row");
    row.append(count, add);
    info.append(el("h3", "", item.name), el("p", "", item.text), more, price, row);
    node.append(pic, info);
    return node;
  }

  // ----- вікно страви -----
  const dialog = document.getElementById("dish-dialog");

  function openDish(item) {
    const close = el("button", "close", "✕");
    close.setAttribute("aria-label", "Закрити");
    close.onclick = () => dialog.close();
    const body = el("div", "dish-info");
    const extras = el("fieldset", "extras");
    extras.append(el("legend", "", "Додайте до смаку"));
    EXTRAS[item.cat].forEach(([name, price]) => {
      const label = el("label");
      const box = el("input");
      box.type = "checkbox";
      box.value = name;
      box.dataset.price = price;
      label.append(box, el("span", "", name), el("b", "", "+" + price + " ₴"));
      extras.append(label);
    });
    const count = stepper();
    const add = el("button", "btn");
    const chosen = () => [...extras.querySelectorAll("input:checked")];
    const unit = () => chosen().reduce((sum, b) => sum + Number(b.dataset.price), item.price);
    const update = () => add.textContent = "В кошик · " + unit() * count.value + " ₴";
    extras.onchange = count.onchange = update;
    add.onclick = () => {
      const names = chosen().map(b => b.value.toLowerCase());
      addToCart(item.name + (names.length ? " (" + names.join(", ") + ")" : ""), unit(), count.value);
      dialog.close();
    };
    update();
    const row = el("div", "dish-row");
    row.append(count, add);
    body.append(el("h3", "", item.name), el("p", "", item.text + " · " + item.size), extras, row);
    dialog.replaceChildren(close, picture(item), body);
    dialog.showModal();
  }
  // клік по затемненню закриває вікно
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

  // ----- категорії та пошук -----
  function render() {
    const query = search ? search.value.trim().toLowerCase() : "";
    const list = MENU.filter(i => (!favorites || likes.includes(i.id)) &&
                                  (category === "all" || i.cat === category) &&
                                  (i.name + " " + i.text).toLowerCase().includes(query));
    grid.replaceChildren(...list.map(card));
    if (!list.length) grid.append(el("p", "empty", favorites
      ? "Тут поки порожньо. Натисніть ♥ біля страви в меню."
      : "Нічого не знайшли. Спробуйте іншу назву."));
  }
  const catIcons = { all: "pot", "Кава": "cup", "Напої": "lemon", "Десерти": "cake" };
  document.querySelectorAll("[data-show]").forEach(button => {
    button.insertAdjacentHTML("afterbegin", icon(catIcons[button.dataset.show]));
    button.onclick = () => { category = button.dataset.show; setActive(button); render(); };
  });
  search?.addEventListener("input", render);
  render();
})();
