/* =======================
   script.js — Food Order App
   ======================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------
     DATA: Menu items (images included)
     --------------------------- */
 const FOODS = [
  { id: 'm_biryani', name: 'Chicken Biryani', cat: 'popular', price: 220, img: 'images/Chicken Biryani.jpeg', popular: 120, desc: 'Fragrant basmati with tender chicken & spices.' },
  { id: 'm_paneer', name: 'Paneer Butter Masala', cat: 'meals', price: 180, img: 'images/Paneer Butter Masala.jpeg', popular: 95, desc: 'Creamy paneer curry served with naan.' },
  { id: 'm_65', name: 'Chicken 65', cat: 'snacks', price: 160, img: 'images/chicken 65.jpeg', popular: 110, desc: 'Spicy, deep-fried starter — restaurant classic.' },

  { id: 'p_margherita', name: 'Margherita Pizza', cat: 'pizza', price: 320, img: 'images/Margherita Pizza.jpeg', popular: 140, desc: 'Fresh basil, tomato & mozzarella.' },
  { id: 'p_bbq', name: 'BBQ Chicken Pizza', cat: 'pizza', price: 420, img: 'images/bpq.jpeg', popular: 122, desc: 'Smoky BBQ sauce, chicken & onions.' },
  { id: 'p_pepperoni', name: 'Pepperoni Pizza', cat: 'pizza', price: 380, img: 'images/pizza3.jpeg', popular: 130, desc: 'Classic pepperoni & cheese.' },

  { id: 'b_chicken', name: 'Chicken Burger', cat: 'burgers', price: 150, img: 'images/Chicken Burger.jpeg', popular: 135, desc: 'Juicy patty, lettuce & special sauce.' },
  { id: 'b_double', name: 'Double Patty Burger', cat: 'burgers', price: 230, img: 'images/Double Patty Burger.jpeg', popular: 90, desc: 'Two patties, extra cheese & smoke.' },
  { id: 'b_veg', name: 'Veg Burger', cat: 'burgers', price: 120, img: 'images/Veg Burger.jpeg', popular: 80, desc: 'Crispy veg patty with fresh veggies.' },

  { id: 's_fries', name: 'French Fries', cat: 'snacks', price: 90, img: 'images/French Fries.jpeg', popular: 200, desc: 'Crispy salted fries.' },
  { id: 's_nachos', name: 'Loaded Nachos', cat: 'snacks', price: 170, img: 'images/Loaded Nachos.jpeg', popular: 75, desc: 'Cheesy nachos with salsa & jalapeno.' },
  { id: 's_samosa', name: 'Samosa', cat: 'snacks', price: 40, img: 'images/Samosa.jpeg', popular: 60, desc: 'Crispy pastry filled with spiced potatoes.' },

  { id: 'c_hakka', name: 'Hakka Noodles', cat: 'chinese', price: 150, img: 'images/Hakka Noodles.jpeg', popular: 115, desc: 'Wok tossed noodles with veg & sauces.' },
  { id: 'c_manchurian', name: 'Chicken Manchurian', cat: 'chinese', price: 190, img: 'images/Chicken Manchurian.jpeg', popular: 105, desc: 'Spicy & tangy chicken morsels.' },

  { id: 'i_vegthali', name: 'Veg Thali', cat: 'meals', price: 200, img: 'images/Veg Thali.jpeg', popular: 95, desc: 'Rice, dal, sabzi, roti & salad.' },
  { id: 'i_chickenthali', name: 'Chicken Thali', cat: 'meals', price: 280, img: 'images/Chicken Thali.jpeg', popular: 140, desc: 'Hearty non-veg thali with sides.' },

  { id: 'd_gulab', name: 'Gulab Jamun', cat: 'desserts', price: 70, img: 'images/Gulab Jamun.jpeg', popular: 65, desc: 'Soft syrupy dumplings.' },
  { id: 'd_mousse', name: 'Chocolate Mousse', cat: 'desserts', price: 120, img: 'images/Chocolate Mousse.jpeg', popular: 75, desc: 'Light & rich chocolate delight.' },

  { id: 'j_mango', name: 'Mango Juice', cat: 'juices', price: 80, img: 'images/Mango Juice.jpeg', popular: 130, desc: 'Fresh ripe mango juice.' },
  { id: 'j_watermelon', name: 'Watermelon Juice', cat: 'juices', price: 70, img: 'images/Watermelon Juice.jpeg', popular: 85, desc: 'Cool & refreshing.' },

  { id: 'b_coke', name: 'Coca Cola', cat: 'drinks', price: 40, img: 'images/Coca Cola.jpeg', popular: 150, desc: 'Chilled soda.' },
  { id: 'b_mojito', name: 'Virgin Mojito', cat: 'drinks', price: 120, img: 'images/Virgin Mojito.jpeg', popular: 90, desc: 'Minty fresh mocktail.' },

  { id: 'sf_fishfry', name: 'Fish Fry', cat: 'seafood', price: 230, img: 'images/Fish Fry.jpeg', popular: 60, desc: 'Crispy coastal fish fry.' },
  { id: 'sf_prawn', name: 'Prawn Biryani', cat: 'seafood', price: 350, img: 'images/Prawn Biryani.jpeg', popular: 45, desc: 'Aromatic biryani with prawns.' }
];



  /* ---------------------------
     DOM references
     --------------------------- */
  const foodContainer = document.getElementById('foodContainer');
  const categories = document.querySelectorAll('.category');
  const searchBar = document.getElementById('searchBar');
  const themeToggle = document.getElementById('themeToggle');
  const cartBtn = document.getElementById('cartBtn');

  const cartSidebar = document.getElementById('cartSidebar');
  const closeCart = document.getElementById('closeCart');
  const overlay = document.getElementById('overlay');

  const cartItemsEl = document.getElementById('cartItems');
  const subtotalEl = document.getElementById('subtotal');
  const gstEl = document.getElementById('gst');
  const grandTotalEl = document.getElementById('grandTotal');

  const placeOrderBtn = document.querySelector('.place-order-btn');

  /* ---------------------------
     STATE
     --------------------------- */
  let activeCategory = 'all';
  let query = '';
  let cart = JSON.parse(localStorage.getItem('foodApp_cart') || '[]');

  /* ---------------------------
     RENDER MENU
     --------------------------- */
  function renderMenu() {
    // filter by category & search
    let items = FOODS.filter(item => {
      if (activeCategory !== 'all' && item.cat !== activeCategory) return false;
      if (query && !item.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });

    // sort by popular desc primarily
    items.sort((a,b) => b.popular - a.popular);

    // create cards
    foodContainer.innerHTML = items.map(item => {
      return `
        <div class="food-card" data-id="${item.id}">
          <img src="${item.img}" alt="${escapeHtml(item.name)}">
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.desc)}</p>
          <p style="font-weight:700;color:#ff4d4d">₹${item.price}</p>
          <button class="add-to-cart" data-id="${item.id}">Add to Cart</button>
        </div>
      `;
    }).join('');

    attachCardEvents();
  }

  // safe escape for text nodes
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /* ---------------------------
     CARD INTERACTIONS
     --------------------------- */
  function attachCardEvents() {
    // add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.dataset.id;
        const item = FOODS.find(f => f.id === id);
        if (!item) return;

        // flying image animation
        const card = btn.closest('.food-card');
        const img = card.querySelector('img');
        animateFlyToCart(img, cartBtn);

        // update cart state
        const found = cart.find(c => c.id === id);
        if (found) found.qty++;
        else cart.push({ id: item.id, name: item.name, price: item.price, img: item.img, qty: 1 });
        saveCart();
        renderCart();
      });
    });

    // tilt effect (simple)
    document.querySelectorAll('.food-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-6px) rotateX(${ -y * 6 }deg) rotateY(${ x * 6 }deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ---------------------------
     FLYING IMAGE ANIMATION (native fallback)
     --------------------------- */
  function animateFlyToCart(imgEl, targetEl) {
    if (!imgEl || !targetEl) return;
    const imgRect = imgEl.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();

    const clone = imgEl.cloneNode(true);
    clone.style.position = 'fixed';
    clone.style.left = imgRect.left + 'px';
    clone.style.top = imgRect.top + 'px';
    clone.style.width = imgRect.width + 'px';
    clone.style.height = imgRect.height + 'px';
    clone.style.zIndex = 9999;
    clone.style.borderRadius = '8px';
    clone.style.pointerEvents = 'none';
    document.body.appendChild(clone);

    const dx = targetRect.left + targetRect.width/2 - (imgRect.left + imgRect.width/2);
    const dy = targetRect.top + targetRect.height/2 - (imgRect.top + imgRect.height/2);

    const anim = clone.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.18)`, opacity: 0.6 }
    ], {
      duration: 700,
      easing: 'cubic-bezier(.2,.8,.2,1)'
    });

    anim.onfinish = () => clone.remove();

    // small pulse on cart
    targetEl.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 220 });
  }

  /* ---------------------------
     CATEGORY & SEARCH
     --------------------------- */
  categories.forEach(catEl => {
    catEl.addEventListener('click', () => {
      categories.forEach(c => c.classList.remove('active'));
      catEl.classList.add('active');
      activeCategory = catEl.dataset.category || 'all';
      renderMenu();
    });
  });

  searchBar.addEventListener('input', () => {
    query = searchBar.value.trim();
    renderMenu();
  });

  /* ---------------------------
     CART UI & LOGIC
     --------------------------- */
  function renderCart() {
    cartItemsEl.innerHTML = '';

    if (!cart.length) {
      cartItemsEl.innerHTML = `<div style="padding:18px;color:#888;text-align:center">Your cart is empty</div>`;
      updateTotals();
      return;
    }

    cart.forEach((it, idx) => {
      const row = document.createElement('div');
      row.className = 'cart-row';
      row.innerHTML = `
        <div style="display:flex;gap:10px;align-items:center">
          <img src="${it.img}" alt="${escapeHtml(it.name)}" style="width:70px;height:70px;object-fit:cover;border-radius:8px">
        </div>
        <div style="padding-left:8px;">
          <div style="font-weight:700">${escapeHtml(it.name)}</div>
          <div style="color:#666;font-size:13px">₹${it.price} each</div>
        </div>
        <div style="display:flex;gap:6px;align-items:center;justify-content:center">
          <div class="qty-controls">
            <button class="qty-btn dec" data-idx="${idx}">-</button>
            <span style="min-width:20px;text-align:center">${it.qty}</span>
            <button class="qty-btn inc" data-idx="${idx}">+</button>
          </div>
        </div>
        <div style="text-align:right">
          <div style="font-weight:700;color:#ff4d4d">₹${it.price * it.qty}</div>
          <div style="margin-top:6px"><button class="remove-btn" data-idx="${idx}">Remove</button></div>
        </div>
      `;
      cartItemsEl.appendChild(row);
    });

    // attach qty & remove events
    cartItemsEl.querySelectorAll('.qty-btn.inc').forEach(b => {
      b.addEventListener('click', () => {
        const i = +b.dataset.idx;
        cart[i].qty++;
        saveCart();
        renderCart();
      });
    });
    cartItemsEl.querySelectorAll('.qty-btn.dec').forEach(b => {
      b.addEventListener('click', () => {
        const i = +b.dataset.idx;
        cart[i].qty--;
        if (cart[i].qty <= 0) cart.splice(i,1);
        saveCart();
        renderCart();
      });
    });
    cartItemsEl.querySelectorAll('.remove-btn').forEach(b => {
      b.addEventListener('click', () => {
        const i = +b.dataset.idx;
        cart.splice(i,1);
        saveCart();
        renderCart();
      });
    });

    updateTotals();
  }

  function updateTotals() {
    const subtotal = cart.reduce((s, it) => s + it.price * it.qty, 0);
    const delivery = cart.length ? 40 : 0;
    const gst = Math.round(subtotal * 0.05);
    const grand = subtotal + delivery + gst;

    subtotalEl.textContent = subtotal;
    gstEl.textContent = gst;
    grandTotalEl.textContent = grand;
  }

  function saveCart() {
    localStorage.setItem('foodApp_cart', JSON.stringify(cart));
  }

  /* ---------------------------
     CART OPEN / CLOSE
     --------------------------- */
  cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('cart-open');
    overlay.classList.add('show');
  });
  closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('cart-open');
    overlay.classList.remove('show');
  });
  overlay.addEventListener('click', () => {
    cartSidebar.classList.remove('cart-open');
    overlay.classList.remove('show');
  });

  placeOrderBtn.addEventListener('click', () => {
    if (!cart.length) {
      alert('Your cart is empty — add some tasty food first 🍔');
      return;
    }
    // place order simulation
    alert('🎉 Order placed successfully! Thank you.');
    cart = [];
    saveCart();
    renderCart();
    cartSidebar.classList.remove('cart-open');
    overlay.classList.remove('show');
  });

  /* ---------------------------
     THEME TOGGLE (dark/light preserve)
     --------------------------- */
  function applyTheme(theme) {
    if (theme === 'dark') document.body.classList.add('dark');
    else document.body.classList.remove('dark');
  }
  const savedTheme = localStorage.getItem('foodApp_theme') || 'light';
  applyTheme(savedTheme);
  themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('foodApp_theme', isDark ? 'dark' : 'light');
  });

  /* ---------------------------
     UTIL & INIT
     --------------------------- */
  function init() {
    // default first category active
    const first = document.querySelector('.category[data-category="all"]');
    if (first) {
      categories.forEach(c => c.classList.remove('active'));
      first.classList.add('active');
      activeCategory = 'all';
    }

    renderMenu();
    renderCart();
  }

  init();

});
