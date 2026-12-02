// ===== 6 Real Pajama Items (Organized by Photos & Colors) =====
const productsData = [
  {
    id: 1,
    name: "بيجامة كحلية بتطريز قلب",
    colorKey: "blue",
    colorName: "أزرق داكن (كحلي)",
    colorHex: "#1c2836",
    fabricKey: "silk",
    fabricName: "حرير ساتان",
    price: 3500,
    oldPrice: 4200,
    image: "images/WhatsApp Image 2026-09-01 at 20.53.43.jpeg",
    description: "طقم بيجامة حرير ساتان فاخر باللون الكحلي الداكن مع حواشي بيضاء وتطريز رسمة قلب أنيقة على الجيب لمظهر يفيض بالرقة والأنوثة.",
    sizes: ["S", "M", "L", "XL"],
    badge: "الأكثر طلباً"
  },
  {
    id: 2,
    name: "بيجامة بيضاء عاجية أنيقة",
    colorKey: "white",
    colorName: "أبيض (عاجي)",
    colorHex: "#f5f0eb",
    fabricKey: "cotton",
    fabricName: "قطن ناعم",
    price: 2490,
    oldPrice: null,
    image: "images/WhatsApp Image 2026-09-01 at 20.53.43 (1).jpeg",
    description: "بيجامة باللون الأبيض العاجي الناصع بخامة قطنية ناعمة جداً مع حواشي سوداء رقيقة وتطريز قلب جذاب يمنحكِ أقصى درجات الراحة.",
    sizes: ["S", "M", "L"],
    badge: "جديد"
  },
  {
    id: 3,
    name: "بيجامة سوداء بتطريز Sunshine",
    colorKey: "black",
    colorName: "أسود ملكي",
    colorHex: "#121212",
    fabricKey: "silk",
    fabricName: "حرير ساتان",
    price: 3500,
    oldPrice: 4200,
    image: "images/WhatsApp Image 2026-09-01 at 20.53.43 (2).jpeg",
    description: "تصميم فاخر جداً باللون الأسود الملكي مع حواف بيضاء ناصعة وتطريز عبارة Sunshine على الجيب لإطلالة منزلية ساحرة.",
    sizes: ["M", "L", "XL"],
    badge: "الرُّقي المطلق"
  },
  {
    id: 4,
    name: "بيجامة حمراء عنابية حريرية",
    colorKey: "red",
    colorName: "أحمر عنابي",
    colorHex: "#7a1628",
    fabricKey: "silk",
    fabricName: "حرير ساتان",
    price: 3200,
    oldPrice: 4000,
    image: "images/WhatsApp Image 2026-09-01 at 20.53.43 (3).jpeg",
    description: "طقم شورت وبيجامة قصيرة باللون الأحمر العنابي الساحر مصنوع من الساتان الحريري اللامع الذي يمنحكِ الثقة والجاذبية.",
    sizes: ["S", "M", "L", "XL"],
    badge: "خصم 20%"
  },
  {
    id: 5,
    name: "بيجامة وردية مشجرة بنقوش زهرية",
    colorKey: "pink",
    colorName: "وردي زاهي",
    colorHex: "#e8a8b8",
    fabricKey: "velvet",
    fabricName: "مخمل فاخر",
    price: 2990,
    oldPrice: 3800,
    image: "images/WhatsApp Image 2026-09-01 at 20.53.44.jpeg",
    description: "بيجامة زهرية رائعة مطبوعة بنقوش ورقية ورقيقة باللون الوردي الهادئ، خامة مريحة تفيض بالأناقة والنعومة.",
    sizes: ["S", "M", "L"],
    badge: "الأكثر مبيعاً"
  },
  {
    id: 6,
    name: "بيجامة كحلية ملكية حريرية",
    colorKey: "blue",
    colorName: "أزرق داكن (كحلي)",
    colorHex: "#182333",
    fabricKey: "silk",
    fabricName: "حرير ساتان",
    price: 2790,
    oldPrice: 3500,
    image: "images/WhatsApp Image 2026-09-01 at 20.53.44 (1).jpeg",
    description: "طقم بيجامة كحلي ملكي فاخر بأكمام طويلة مع أزرار بيضاء وحواف مطرزة بعناية توفر لكِ الاسترخاء الكامل والنوم المريح.",
    sizes: ["S", "M", "L", "XL"],
    badge: "تشكيلة حصرية"
  }
];

// ===== Cart State =====
let cart = JSON.parse(localStorage.getItem('pajama_cart')) || [];
let activeQuickViewId = null;

// ===== DOM Elements Initialization =====
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(productsData);
  initSearchAndFilters();
  initCartEvents();
  initQuickViewModal();
  updateCartUI();
});

// ===== Render Products Grid =====
function renderProducts(products) {
  const grid = document.getElementById('products-grid');
  const noResults = document.getElementById('no-results');

  if (!grid) return;

  if (products.length === 0) {
    grid.innerHTML = '';
    if (noResults) noResults.style.display = 'block';
    return;
  }

  if (noResults) noResults.style.display = 'none';

  grid.innerHTML = products.map(product => `
    <div class="product-card" data-id="${product.id}">
      ${product.badge ? `<span class="product-badge hot">${product.badge}</span>` : ''}
      <div class="product-img-wrapper" title="اضغطي لمعاينة وتكبير الصورة بحجم واضح" data-id="${product.id}">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-actions-overlay">
          <button class="action-btn quick-view-btn" title="تكبير ومعاينة الصورة" data-id="${product.id}">
            <i class="fa-solid fa-magnifying-glass-plus"></i>
          </button>
          <button class="action-btn wishlist-btn" title="إضافة للمفضلة">
            <i class="fa-solid fa-heart"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${product.fabricName} • ${product.colorName}</div>
        <h3 class="product-title-clickable" data-id="${product.id}" style="cursor: pointer;">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        
        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.8rem;">
          <span style="font-size: 0.8rem; font-weight: 600; color: var(--clr-text-light);">اللون الأساسي:</span>
          <span class="color-dot active" style="background-color: ${product.colorHex}; cursor: default;"></span>
          <span style="font-size: 0.85rem; font-weight: 600; color: var(--clr-dark);">${product.colorName}</span>
        </div>

        <div class="product-sizes">
          ${product.sizes.map((size, idx) => `
            <button class="size-btn ${idx === 0 ? 'active' : ''}">${size}</button>
          `).join('')}
        </div>

        <div class="product-footer">
          <div class="product-price">
            <span class="current-price">${product.price.toLocaleString()} أوقية</span>
            ${product.oldPrice ? `<span class="old-price">${product.oldPrice.toLocaleString()} أوقية</span>` : ''}
          </div>
          <button class="add-to-cart-btn" data-id="${product.id}">
            <i class="fa-solid fa-cart-plus"></i> أضيفي للسلة
          </button>
        </div>
      </div>
    </div>
  `).join('');

  bindCardButtons();
}

function bindCardButtons() {
  // Make clicking product image or product title open large clear photo lightbox
  document.querySelectorAll('.product-img-wrapper, .product-title-clickable').forEach(el => {
    el.addEventListener('click', (e) => {
      // Don't trigger if clicked wishlist button
      if (e.target.closest('.wishlist-btn')) return;
      const id = parseInt(el.getAttribute('data-id'));
      openQuickView(id);
    });
  });

  // Size buttons toggle
  document.querySelectorAll('.product-card').forEach(card => {
    const sizes = card.querySelectorAll('.size-btn');
    sizes.forEach(sizeBtn => {
      sizeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sizes.forEach(s => s.classList.remove('active'));
        sizeBtn.classList.add('active');
      });
    });
  });

  // Add to cart buttons
  document.querySelectorAll('.add-to-cart-btn[data-id]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const productId = parseInt(btn.getAttribute('data-id'));
      const card = btn.closest('.product-card');
      const selectedSize = card ? card.querySelector('.size-btn.active')?.textContent || 'M' : 'M';

      addToCart(productId, selectedSize);

      btn.classList.add('added');
      btn.innerHTML = '<i class="fa-solid fa-check"></i> تمت الإضافة';
      setTimeout(() => {
        btn.classList.remove('added');
        btn.innerHTML = '<i class="fa-solid fa-cart-plus"></i> أضيفي للسلة';
      }, 1500);
    });
  });

  // Quick view buttons
  document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.getAttribute('data-id'));
      openQuickView(id);
    });
  });

  // Wishlist buttons
  document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const icon = btn.querySelector('i');
      if (!icon.classList.contains('active-heart')) {
        icon.classList.add('active-heart');
        icon.style.color = '#e87878';
        showToast('تمت إضافة المنتج إلى المفضلة ❤️');
      } else {
        icon.classList.remove('active-heart');
        icon.style.color = '';
        showToast('تمت إزالة المنتج من المفضلة');
      }
    });
  });
}

// ===== Realtime Search & Filters =====
function initSearchAndFilters() {
  const searchInput = document.getElementById('search-input');
  const colorFilter = document.getElementById('color-filter');
  const sizeFilter = document.getElementById('size-filter');
  const fabricFilter = document.getElementById('fabric-filter');

  function applyFilters() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const selectedColor = colorFilter ? colorFilter.value : 'all';
    const selectedSize = sizeFilter ? sizeFilter.value : 'all';
    const selectedFabric = fabricFilter ? fabricFilter.value : 'all';

    const filtered = productsData.filter(product => {
      const matchText = query === '' ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.colorName.toLowerCase().includes(query) ||
        product.fabricName.toLowerCase().includes(query);

      const matchColor = selectedColor === 'all' || product.colorKey === selectedColor;
      const matchSize = selectedSize === 'all' || product.sizes.includes(selectedSize);
      const matchFabric = selectedFabric === 'all' || product.fabricKey === selectedFabric;

      return matchText && matchColor && matchSize && matchFabric;
    });

    renderProducts(filtered);
  }

  if (searchInput) searchInput.addEventListener('input', applyFilters);
  if (colorFilter) colorFilter.addEventListener('change', applyFilters);
  if (sizeFilter) sizeFilter.addEventListener('change', applyFilters);
  if (fabricFilter) fabricFilter.addEventListener('change', applyFilters);
}

// ===== Cart Functions =====
function initCartEvents() {
  const cartToggleBtn = document.getElementById('cart-toggle-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartSidebar = document.getElementById('cart-sidebar');
  const checkoutBtn = document.getElementById('checkout-btn');

  function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  if (cartToggleBtn) cartToggleBtn.addEventListener('click', openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        showToast('سلتكِ فارغة حالياً 🛒');
        return;
      }
      showToast('شكراً لكِ! جاري التوجيه لصفحة الشراء... ✨');
      setTimeout(() => {
        cart = [];
        saveCart();
        updateCartUI();
        closeCart();
      }, 2000);
    });
  }
}

function addToCart(productId, size = 'M') {
  const product = productsData.find(p => p.id === productId);
  if (!product) return;

  const existingIndex = cart.findIndex(item => item.id === productId && item.size === size);

  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      colorName: product.colorName,
      size: size,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();
  triggerCartBump();
  showToast(`تمت إضافة "${product.name}" إلى السلة ✨`);
}

function removeFromCart(index) {
  const removed = cart[index];
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
  if (removed) showToast(`تمت إزالة "${removed.name}" من السلة`);
}

function updateQuantity(index, change) {
  if (cart[index]) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
      removeFromCart(index);
    } else {
      saveCart();
      updateCartUI();
    }
  }
}

function saveCart() {
  localStorage.setItem('pajama_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const cartContainer = document.getElementById('cart-items-container');
  const cartCountEl = document.getElementById('cart-count');
  const cartTotalPriceEl = document.getElementById('cart-total-price');

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cartCountEl) cartCountEl.textContent = totalCount;
  if (cartTotalPriceEl) cartTotalPriceEl.textContent = `${totalPrice.toLocaleString()} أوقية`;

  if (!cartContainer) return;

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon"><i class="fa-solid fa-bag-shopping"></i></div>
        <p style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.5rem;">سلتكِ فارغة حالياً</p>
        <p style="font-size: 0.85rem; color: var(--clr-text-muted);">أضيفي بيجامتكِ المفضلة من التشكيلة 🌸</p>
      </div>
    `;
    return;
  }

  cartContainer.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="cart-item-details">اللون: ${item.colorName} | المقاس: <strong>${item.size}</strong></div>
        <div class="cart-item-price">${(item.price * item.quantity).toLocaleString()} أوقية</div>
      </div>
      <div class="cart-item-controls">
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQuantity(${index}, 1)"><i class="fa-solid fa-plus"></i></button>
          <span class="qty-value">${item.quantity}</span>
          <button class="qty-btn" onclick="updateQuantity(${index}, -1)"><i class="fa-solid fa-minus"></i></button>
        </div>
        <button class="remove-item-btn" onclick="removeFromCart(${index})">حذف</button>
      </div>
    </div>
  `).join('');
}

function triggerCartBump() {
  const countBadge = document.getElementById('cart-count');
  if (countBadge) {
    countBadge.classList.add('bump');
    setTimeout(() => countBadge.classList.remove('bump'), 400);
  }
}

// ===== Large High-Res Image Modal Lightbox =====
function openQuickView(id) {
  const modalOverlay = document.getElementById('quickview-modal-overlay');
  const modalImg = document.getElementById('modal-img');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalPrice = document.getElementById('modal-price');
  const modalColorTag = document.getElementById('modal-color-tag');
  const modalSizes = document.getElementById('modal-sizes');

  const product = productsData.find(p => p.id === id);
  if (!product) return;

  activeQuickViewId = id;
  if (modalImg) {
    modalImg.src = product.image;
    modalImg.alt = product.name;
  }
  if (modalCategory) modalCategory.textContent = `${product.fabricName} • ${product.colorName}`;
  if (modalTitle) modalTitle.textContent = product.name;
  if (modalDesc) modalDesc.textContent = product.description;
  if (modalPrice) modalPrice.textContent = `${product.price.toLocaleString()} أوقية`;
  if (modalColorTag) modalColorTag.textContent = product.colorName;

  if (modalSizes) {
    modalSizes.innerHTML = product.sizes.map((s, idx) => `
      <button class="size-btn ${idx === 0 ? 'active' : ''}">${s}</button>
    `).join('');

    modalSizes.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modalSizes.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  if (modalOverlay) {
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function initQuickViewModal() {
  const modalOverlay = document.getElementById('quickview-modal-overlay');
  const closeBtn = document.getElementById('modal-close-btn');
  const modalAddBtn = document.getElementById('modal-add-btn');
  const modalSizes = document.getElementById('modal-sizes');

  function closeQuickView() {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  }

  if (closeBtn) closeBtn.addEventListener('click', closeQuickView);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeQuickView();
    });
  }

  if (modalAddBtn) {
    modalAddBtn.addEventListener('click', () => {
      if (!activeQuickViewId) return;
      const selectedSize = modalSizes ? modalSizes.querySelector('.size-btn.active')?.textContent || 'M' : 'M';

      addToCart(activeQuickViewId, selectedSize);
      closeQuickView();
    });
  }
}

// ===== Toast Notification =====
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
