/**
 * Khurram Car Deck (khurramcardeck.pk) - Core Application Logic
 * State Management, Vehicle Fitment Filter, Sound Configurator, Comparison Matrix, Cart & WhatsApp Checkout
 */

// Global Application State
const AppState = {
  activeVehicle: JSON.parse(localStorage.getItem('kcd_vehicle')) || null,
  activeCategory: 'all',
  searchQuery: '',
  sortBy: 'featured',
  cart: JSON.parse(localStorage.getItem('kcd_cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('kcd_wishlist')) || [],
  compareList: JSON.parse(localStorage.getItem('kcd_compare')) || [],
  configurator: {
    panel: 'kd-panel-ts18-4-64',
    speaker: 'kd-spk-carbon-65',
    subwoofer: 'kd-sub-underseat-10',
    accessory: 'kd-acc-fascia-canbus-kit',
    discount: 12
  },
  checkoutPaymentMethod: 'cod', // 'cod' or 'bank_transfer'
  whatsappNumber: '923001234567' // Official Support Line
};

// Initialize Application on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  initVehicleSelector();
  renderVehicleFitmentBar();
  renderProducts();
  renderTikTokReels();
  initConfigurator();
  renderReviews();
  initFAQ();
  initSearchAutocomplete();
  updateCartBadge();
  updateCompareBadge();
  updateWishlistBadge();
  renderCompareDrawer();
  
  // Sticky Header Scroll Effect
  window.addEventListener('scroll', () => {
    const header = document.querySelector('.site-header');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
});

/* ==========================================================================
   Vehicle Fitment Selector Logic
   ========================================================================== */
function initVehicleSelector() {
  const makeSelect = document.getElementById('select-make');
  const modelSelect = document.getElementById('select-model');
  const yearSelect = document.getElementById('select-year');
  const btnCheckFitment = document.getElementById('btn-check-fitment');

  if (!makeSelect) return;

  // Populate Makes
  makeSelect.innerHTML = '<option value="">Select Car Make</option>';
  VEHICLES_DATABASE.forEach(v => {
    const opt = document.createElement('option');
    opt.value = v.make;
    opt.textContent = v.make;
    makeSelect.appendChild(opt);
  });

  // On Make Change -> Populate Models
  makeSelect.addEventListener('change', (e) => {
    const selectedMake = e.target.value;
    modelSelect.innerHTML = '<option value="">Select Model</option>';
    yearSelect.innerHTML = '<option value="">Select Year</option>';
    modelSelect.disabled = !selectedMake;
    yearSelect.disabled = true;

    if (selectedMake) {
      const vehicleData = VEHICLES_DATABASE.find(v => v.make === selectedMake);
      if (vehicleData) {
        vehicleData.models.forEach(m => {
          const opt = document.createElement('option');
          opt.value = m.name;
          opt.textContent = m.name;
          modelSelect.appendChild(opt);
        });
      }
    }
  });

  // On Model Change -> Populate Years
  modelSelect.addEventListener('change', (e) => {
    const selectedMake = makeSelect.value;
    const selectedModel = e.target.value;
    yearSelect.innerHTML = '<option value="">Select Year</option>';
    yearSelect.disabled = !selectedModel;

    if (selectedMake && selectedModel) {
      const vehicleData = VEHICLES_DATABASE.find(v => v.make === selectedMake);
      if (vehicleData) {
        const modelData = vehicleData.models.find(m => m.name === selectedModel);
        if (modelData) {
          modelData.years.forEach(yr => {
            const opt = document.createElement('option');
            opt.value = yr;
            opt.textContent = yr;
            yearSelect.appendChild(opt);
          });
        }
      }
    }
  });

  // On Submit Fitment Filter
  btnCheckFitment.addEventListener('click', () => {
    const make = makeSelect.value;
    const model = modelSelect.value;
    const year = yearSelect.value;

    if (!make || !model) {
      showToast('Please select at least Car Make and Model', 'info');
      return;
    }

    AppState.activeVehicle = { make, model, year: year || 'All Years' };
    localStorage.setItem('kcd_vehicle', JSON.stringify(AppState.activeVehicle));
    
    renderVehicleFitmentBar();
    renderProducts();
    showToast(`Guaranteed fitment activated for ${make} ${model}!`, 'success');

    // Smooth scroll to catalog
    const catalogElem = document.getElementById('catalog-section');
    if (catalogElem) {
      catalogElem.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

function renderVehicleFitmentBar() {
  const bar = document.getElementById('vehicle-fitment-bar');
  const infoText = document.getElementById('fitment-bar-vehicle-name');
  if (!bar || !infoText) return;

  if (AppState.activeVehicle) {
    bar.classList.add('active');
    infoText.textContent = `${AppState.activeVehicle.make} ${AppState.activeVehicle.model} (${AppState.activeVehicle.year})`;
  } else {
    bar.classList.remove('active');
  }
}

function resetVehicleFilter() {
  AppState.activeVehicle = null;
  localStorage.removeItem('kcd_vehicle');
  renderVehicleFitmentBar();
  renderProducts();
  showToast('Vehicle filter cleared. Showing all products.', 'info');
}

/* ==========================================================================
   Product Catalog Rendering & Filtering
   ========================================================================== */
function filterCategory(category, element) {
  AppState.activeCategory = category;
  
  // Update active tab button style
  document.querySelectorAll('.cat-tab-btn').forEach(btn => btn.classList.remove('active'));
  if (element) element.classList.add('active');

  renderProducts();
}

function sortProducts(sortBy) {
  AppState.sortBy = sortBy;
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  let filtered = [...PRODUCTS_DATA];

  // Category Filter
  if (AppState.activeCategory !== 'all') {
    filtered = filtered.filter(p => p.category === AppState.activeCategory);
  }

  // Search Filter
  if (AppState.searchQuery.trim()) {
    const q = AppState.searchQuery.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.shortDesc.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  // Active Vehicle Fitment Filter
  if (AppState.activeVehicle) {
    const make = AppState.activeVehicle.make;
    filtered = filtered.filter(p => !p.compatibleMakes || p.compatibleMakes.includes(make));
  }

  // Sorting
  if (AppState.sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (AppState.sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (AppState.sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // Render HTML
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
        <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="margin: 0 auto 15px; color: var(--primary-red);">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <h3 style="color: #fff; margin-bottom: 8px;">No products found matching your filter</h3>
        <p>Try switching categories or clearing vehicle fitment.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(product => {
    const isWishlisted = AppState.wishlist.includes(product.id);
    const isCompared = AppState.compareList.includes(product.id);
    const hasVehicleMatch = AppState.activeVehicle ? true : false;

    return `
      <div class="product-card" id="prod-${product.id}">
        <div class="product-badge-wrap">
          ${product.badge ? `<span class="badge-tag badge-bestseller">${product.badge}</span>` : ''}
          ${hasVehicleMatch ? `<span class="badge-tag badge-fitment">✓ 100% Fits ${AppState.activeVehicle.model}</span>` : ''}
        </div>

        <button class="product-wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist('${product.id}')" title="Save to Wishlist">
          <svg width="18" height="18" fill="${isWishlisted ? '#ff2d46' : 'none'}" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
        </button>

        <div class="product-img-wrap">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <div class="quick-view-overlay">
            <button class="btn-quick-view" onclick="openQuickView('${product.id}')">Quick View & Specs</button>
          </div>
        </div>

        <div class="product-card-body">
          <div class="product-rating-row">
            <span class="stars">★★★★★</span>
            <span><strong>${product.rating}</strong> (${product.reviewsCount})</span>
          </div>

          <h3 class="product-title" onclick="openQuickView('${product.id}')" style="cursor: pointer;">${product.name}</h3>

          <div class="product-specs-chips">
            ${product.tags.slice(0, 3).map(tag => `<span class="spec-chip">${tag}</span>`).join('')}
          </div>

          <div class="product-card-footer">
            <div class="product-price-block">
              <span class="price-current">Rs. ${product.price.toLocaleString()}</span>
              ${product.originalPrice ? `<span class="price-original">Rs. ${product.originalPrice.toLocaleString()}</span>` : ''}
            </div>

            <div class="card-action-btns">
              <label class="btn-compare-check" title="Add to Compare">
                <input type="checkbox" ${isCompared ? 'checked' : ''} onchange="toggleCompare('${product.id}', this.checked)">
                <span>Compare</span>
              </label>
              <button class="btn-add-cart" onclick="addToCart('${product.id}')" title="Add to Cart">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/* ==========================================================================
   Live Search Autocomplete
   ========================================================================== */
function initSearchAutocomplete() {
  const searchInput = document.getElementById('main-search-input');
  const dropdown = document.getElementById('search-results-dropdown');

  if (!searchInput || !dropdown) return;

  searchInput.addEventListener('input', (e) => {
    const val = e.target.value.trim().toLowerCase();
    AppState.searchQuery = val;

    if (val.length < 2) {
      dropdown.classList.remove('active');
      dropdown.innerHTML = '';
      renderProducts();
      return;
    }

    const matches = PRODUCTS_DATA.filter(p => 
      p.name.toLowerCase().includes(val) ||
      p.shortDesc.toLowerCase().includes(val) ||
      p.tags.some(t => t.toLowerCase().includes(val))
    ).slice(0, 5);

    if (matches.length > 0) {
      dropdown.innerHTML = matches.map(p => `
        <div class="search-item" onclick="openQuickView('${p.id}'); document.getElementById('search-results-dropdown').classList.remove('active');">
          <img src="${p.image}" alt="${p.name}">
          <div class="search-item-info">
            <h4>${p.name}</h4>
            <span class="search-price">Rs. ${p.price.toLocaleString()}</span>
          </div>
        </div>
      `).join('');
      dropdown.classList.add('active');
    } else {
      dropdown.innerHTML = '<div style="padding: 12px 16px; font-size: 0.82rem; color: var(--text-muted);">No products matching query</div>';
      dropdown.classList.add('active');
    }

    renderProducts();
  });

  // Close dropdown on outside click
  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.remove('active');
    }
  });
}

/* ==========================================================================
   TikTok Viral Reels Showcase
   ========================================================================== */
function renderTikTokReels() {
  const container = document.getElementById('tiktok-reels-grid');
  if (!container) return;

  container.innerHTML = TIKTOK_REELS_DATA.map(reel => `
    <div class="tiktok-card" onclick="openReelModal('${reel.id}')">
      <div class="tiktok-thumb-wrap">
        <img src="${reel.thumbnail}" alt="${reel.title}">
        <div class="tiktok-overlay-grad"></div>
        <div class="tiktok-play-btn">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
        <div class="tiktok-stats-bar">
          <span class="video-badge">${reel.videoBadge}</span>
          <span class="views-count">👁 ${reel.views}</span>
        </div>
        <div class="tiktok-card-content">
          <div class="tiktok-car-tag">${reel.car}</div>
          <h4 class="tiktok-card-title">${reel.title}</h4>
          <span class="btn-view-setup">View Installed Setup →</span>
        </div>
      </div>
    </div>
  `).join('');
}

function openReelModal(reelId) {
  const reel = TIKTOK_REELS_DATA.find(r => r.id === reelId);
  if (!reel) return;

  const modal = document.getElementById('reel-modal-backdrop');
  const title = document.getElementById('reel-modal-title');
  const car = document.getElementById('reel-modal-car');
  const desc = document.getElementById('reel-modal-desc');
  const tag = document.getElementById('reel-modal-product-tag');

  if (title) title.textContent = reel.title;
  if (car) car.textContent = `Vehicle: ${reel.car}`;
  if (desc) desc.textContent = reel.description;
  if (tag) tag.textContent = `Installed Product: ${reel.productTag}`;

  if (modal) modal.classList.add('active');
}

function closeReelModal() {
  const modal = document.getElementById('reel-modal-backdrop');
  if (modal) modal.classList.remove('active');
}

/* ==========================================================================
   "Build Your Sound System" Configurator Logic
   ========================================================================== */
function initConfigurator() {
  selectPresetPackage('stage2');
}

function selectPresetPackage(stageKey) {
  const pkg = SOUND_SYSTEM_PACKAGES[stageKey];
  if (!pkg) return;

  // Update tabs UI
  document.querySelectorAll('.preset-pkg-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById(`pkg-btn-${stageKey}`);
  if (activeBtn) activeBtn.classList.add('active');

  // Assign items
  AppState.configurator.panel = pkg.items.find(id => id.startsWith('kd-panel')) || 'kd-panel-ts18-4-64';
  AppState.configurator.speaker = pkg.items.find(id => id.startsWith('kd-spk')) || 'kd-spk-carbon-65';
  AppState.configurator.subwoofer = pkg.items.find(id => id.startsWith('kd-sub')) || 'kd-sub-underseat-10';
  AppState.configurator.accessory = pkg.items.find(id => id.startsWith('kd-acc')) || 'kd-acc-fascia-canbus-kit';
  AppState.configurator.discount = pkg.discountPercent;

  renderConfiguratorUI();
}

function updateConfigItem(categoryKey, productId) {
  AppState.configurator[categoryKey] = productId;
  renderConfiguratorUI();
}

function renderConfiguratorUI() {
  // Update selection borders on choices
  ['panel', 'speaker', 'subwoofer', 'accessory'].forEach(cat => {
    const selectedId = AppState.configurator[cat];
    document.querySelectorAll(`.config-choice-${cat}`).forEach(card => {
      if (card.dataset.id === selectedId) {
        card.classList.add('selected');
      } else {
        card.classList.remove('selected');
      }
    });
  });

  // Calculate pricing & update summary list
  const selectedProductIds = [
    AppState.configurator.panel,
    AppState.configurator.speaker,
    AppState.configurator.subwoofer,
    AppState.configurator.accessory
  ].filter(Boolean);

  const selectedProducts = selectedProductIds.map(id => PRODUCTS_DATA.find(p => p.id === id)).filter(Boolean);

  const subtotal = selectedProducts.reduce((sum, p) => sum + p.price, 0);
  const discountAmount = Math.round(subtotal * (AppState.configurator.discount / 100));
  const finalTotal = subtotal - discountAmount;

  const listElem = document.getElementById('config-selected-list');
  if (listElem) {
    listElem.innerHTML = selectedProducts.map(p => `
      <li class="config-selected-item">
        <span class="item-name">• ${p.name}</span>
        <span class="item-price">Rs. ${p.price.toLocaleString()}</span>
      </li>
    `).join('');
  }

  const subtotalElem = document.getElementById('config-calc-subtotal');
  const discountElem = document.getElementById('config-calc-discount');
  const totalElem = document.getElementById('config-calc-total');

  if (subtotalElem) subtotalElem.textContent = `Rs. ${subtotal.toLocaleString()}`;
  if (discountElem) discountElem.textContent = `- Rs. ${discountAmount.toLocaleString()} (${AppState.configurator.discount}% OFF)`;
  if (totalElem) totalElem.textContent = `Rs. ${finalTotal.toLocaleString()}`;
}

function addBundleToCart() {
  const selectedProductIds = [
    AppState.configurator.panel,
    AppState.configurator.speaker,
    AppState.configurator.subwoofer,
    AppState.configurator.accessory
  ].filter(Boolean);

  selectedProductIds.forEach(id => {
    const existing = AppState.cart.find(c => c.productId === id);
    if (existing) {
      existing.qty += 1;
    } else {
      AppState.cart.push({ productId: id, qty: 1 });
    }
  });

  localStorage.setItem('kcd_cart', JSON.stringify(AppState.cart));
  updateCartBadge();
  showToast('Custom Sound System Package added to cart with Bundle Discount!', 'success');
  openCartDrawer();
}

/* ==========================================================================
   Comparison System Logic
   ========================================================================== */
function toggleCompare(productId, isChecked) {
  if (isChecked) {
    if (AppState.compareList.length >= 4) {
      showToast('You can compare up to 4 items simultaneously', 'info');
      renderProducts();
      return;
    }
    if (!AppState.compareList.includes(productId)) {
      AppState.compareList.push(productId);
    }
  } else {
    AppState.compareList = AppState.compareList.filter(id => id !== productId);
  }

  localStorage.setItem('kcd_compare', JSON.stringify(AppState.compareList));
  updateCompareBadge();
  renderCompareDrawer();
}

function removeFromCompare(productId) {
  AppState.compareList = AppState.compareList.filter(id => id !== productId);
  localStorage.setItem('kcd_compare', JSON.stringify(AppState.compareList));
  updateCompareBadge();
  renderCompareDrawer();
  renderProducts();
}

function clearCompare() {
  AppState.compareList = [];
  localStorage.removeItem('kcd_compare');
  updateCompareBadge();
  renderCompareDrawer();
  renderProducts();
}

function updateCompareBadge() {
  const badge = document.getElementById('compare-count-badge');
  if (badge) badge.textContent = AppState.compareList.length;
}

function renderCompareDrawer() {
  const bar = document.getElementById('compare-drawer-bar');
  const container = document.getElementById('compare-bar-items');
  if (!bar || !container) return;

  if (AppState.compareList.length > 0) {
    bar.classList.add('active');
    const items = AppState.compareList.map(id => PRODUCTS_DATA.find(p => p.id === id)).filter(Boolean);

    container.innerHTML = items.map(p => `
      <div class="compare-item-preview">
        <img src="${p.image}" alt="${p.name}">
        <span>${p.name}</span>
        <button class="btn-remove-compare" onclick="removeFromCompare('${p.id}')">×</button>
      </div>
    `).join('');
  } else {
    bar.classList.remove('active');
  }
}

function openComparisonModal() {
  if (AppState.compareList.length < 2) {
    showToast('Select at least 2 products to compare', 'info');
    return;
  }

  const modal = document.getElementById('comparison-modal-backdrop');
  const tableWrap = document.getElementById('comparison-table-content');
  if (!modal || !tableWrap) return;

  const items = AppState.compareList.map(id => PRODUCTS_DATA.find(p => p.id === id)).filter(Boolean);

  tableWrap.innerHTML = `
    <table class="comparison-table">
      <thead>
        <tr>
          <th>Specification</th>
          ${items.map(p => `<th>${p.name}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Price</strong></td>
          ${items.map(p => `<td style="color: var(--cyber-cyan); font-weight: 800; font-family: var(--font-mono);">Rs. ${p.price.toLocaleString()}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Display / Screen</strong></td>
          ${items.map(p => `<td>${p.specs.screen || 'N/A'}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Processor & RAM</strong></td>
          ${items.map(p => `<td>${p.specs.cpu || 'N/A'} | ${p.specs.ramRom || 'N/A'}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Apple CarPlay & Android Auto</strong></td>
          ${items.map(p => `<td>${p.specs.carplay || 'N/A'}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Audio DSP Equalizer</strong></td>
          ${items.map(p => `<td>${p.specs.dsp || p.specs.crossover || 'N/A'}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Power / Output Rating</strong></td>
          ${items.map(p => `<td>${p.specs.power || p.specs.powerOutput || 'N/A'}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>360 Camera Support</strong></td>
          ${items.map(p => `<td>${p.specs.cameraSupport || p.specs.cameras || 'Supported'}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Official Warranty</strong></td>
          ${items.map(p => `<td style="color: var(--whatsapp-green); font-weight: 700;">${p.specs.warranty || '1 Year'}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Action</strong></td>
          ${items.map(p => `
            <td>
              <button class="btn-primary" style="padding: 8px 16px; font-size: 0.82rem;" onclick="addToCart('${p.id}'); closeComparisonModal();">Add to Cart</button>
            </td>
          `).join('')}
        </tr>
      </tbody>
    </table>
  `;

  modal.classList.add('active');
}

function closeComparisonModal() {
  const modal = document.getElementById('comparison-modal-backdrop');
  if (modal) modal.classList.remove('active');
}

/* ==========================================================================
   Product Quick View Modal
   ========================================================================== */
function openQuickView(productId) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('quickview-modal-backdrop');
  const imgElem = document.getElementById('qv-product-img');
  const titleElem = document.getElementById('qv-product-title');
  const priceElem = document.getElementById('qv-product-price');
  const descElem = document.getElementById('qv-product-desc');
  const specsTable = document.getElementById('qv-specs-table');
  const featsList = document.getElementById('qv-features-list');
  const btnAddToCart = document.getElementById('qv-btn-addcart');
  const btnWhatsApp = document.getElementById('qv-btn-whatsapp');

  if (imgElem) imgElem.src = product.image;
  if (titleElem) titleElem.textContent = product.name;
  if (priceElem) priceElem.textContent = `Rs. ${product.price.toLocaleString()}`;
  if (descElem) descElem.textContent = product.fullDesc;

  if (specsTable) {
    specsTable.innerHTML = Object.entries(product.specs).map(([key, val]) => `
      <tr>
        <td style="text-transform: capitalize;">${key.replace(/([A-Z])/g, ' $1')}</td>
        <td>${val}</td>
      </tr>
    `).join('');
  }

  if (featsList) {
    featsList.innerHTML = product.features.map(f => `<li>✓ ${f}</li>`).join('');
  }

  if (btnAddToCart) {
    btnAddToCart.onclick = () => {
      addToCart(product.id);
      closeQuickView();
    };
  }

  if (btnWhatsApp) {
    const vehicleText = AppState.activeVehicle ? ` for my ${AppState.activeVehicle.make} ${AppState.activeVehicle.model} (${AppState.activeVehicle.year})` : '';
    const message = encodeURIComponent(`Assalam o Alaikum Khurram Car Deck! I am interested in ordering/inquiring about: "${product.name}" (Price: Rs. ${product.price.toLocaleString()})${vehicleText}. Please guide me on installation and COD delivery.`);
    btnWhatsApp.href = `https://wa.me/${AppState.whatsappNumber}?text=${message}`;
  }

  if (modal) modal.classList.add('active');
}

function closeQuickView() {
  const modal = document.getElementById('quickview-modal-backdrop');
  if (modal) modal.classList.remove('active');
}

/* ==========================================================================
   Shopping Cart & WhatsApp Checkout System
   ========================================================================== */
function addToCart(productId) {
  const existing = AppState.cart.find(c => c.productId === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    AppState.cart.push({ productId, qty: 1 });
  }

  localStorage.setItem('kcd_cart', JSON.stringify(AppState.cart));
  updateCartBadge();
  showToast('Item added to your shopping cart!', 'success');
  renderCartDrawer();
}

function updateCartQty(productId, delta) {
  const item = AppState.cart.find(c => c.productId === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    AppState.cart = AppState.cart.filter(c => c.productId !== productId);
  }

  localStorage.setItem('kcd_cart', JSON.stringify(AppState.cart));
  updateCartBadge();
  renderCartDrawer();
}

function removeCartItem(productId) {
  AppState.cart = AppState.cart.filter(c => c.productId !== productId);
  localStorage.setItem('kcd_cart', JSON.stringify(AppState.cart));
  updateCartBadge();
  renderCartDrawer();
  showToast('Item removed from cart', 'info');
}

function updateCartBadge() {
  const totalCount = AppState.cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById('cart-count-badge');
  if (badge) badge.textContent = totalCount;
}

function openCartDrawer() {
  renderCartDrawer();
  const backdrop = document.getElementById('cart-drawer-backdrop');
  const drawer = document.getElementById('cart-drawer');
  if (backdrop && drawer) {
    backdrop.classList.add('active');
    drawer.classList.add('active');
  }
}

function closeCartDrawer() {
  const backdrop = document.getElementById('cart-drawer-backdrop');
  const drawer = document.getElementById('cart-drawer');
  if (backdrop && drawer) {
    backdrop.classList.remove('active');
    drawer.classList.remove('active');
  }
}

function renderCartDrawer() {
  const container = document.getElementById('cart-items-container');
  const subtotalElem = document.getElementById('cart-drawer-subtotal');
  const totalElem = document.getElementById('cart-drawer-total');
  const btnWhatsApp = document.getElementById('cart-whatsapp-order-btn');

  if (!container) return;

  if (AppState.cart.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px 10px; color: var(--text-muted);">
        <p style="font-size: 1.1rem; color: #fff; margin-bottom: 8px;">Your shopping cart is empty</p>
        <p style="font-size: 0.85rem;">Browse our Android screens & sound packages to get started.</p>
      </div>
    `;
    if (subtotalElem) subtotalElem.textContent = 'Rs. 0';
    if (totalElem) totalElem.textContent = 'Rs. 0';
    return;
  }

  let subtotal = 0;
  container.innerHTML = AppState.cart.map(item => {
    const p = PRODUCTS_DATA.find(prod => prod.id === item.productId);
    if (!p) return '';
    const itemTotal = p.price * item.qty;
    subtotal += itemTotal;

    return `
      <div class="cart-item-row">
        <img src="${p.image}" alt="${p.name}">
        <div class="cart-item-info">
          <h4>${p.name}</h4>
          <span class="item-unit-price">Rs. ${p.price.toLocaleString()}</span>
          <div class="cart-qty-ctrls">
            <button class="btn-qty" onclick="updateCartQty('${p.id}', -1)">-</button>
            <span style="font-weight: 700; font-size: 0.9rem;">${item.qty}</span>
            <button class="btn-qty" onclick="updateCartQty('${p.id}', 1)">+</button>
          </div>
        </div>
        <button class="btn-item-delete" onclick="removeCartItem('${p.id}')" title="Remove">✕</button>
      </div>
    `;
  }).join('');

  if (subtotalElem) subtotalElem.textContent = `Rs. ${subtotal.toLocaleString()}`;
  if (totalElem) totalElem.textContent = `Rs. ${subtotal.toLocaleString()}`;

  // WhatsApp Order Direct Generation
  if (btnWhatsApp) {
    const itemsList = AppState.cart.map(item => {
      const p = PRODUCTS_DATA.find(prod => prod.id === item.productId);
      return p ? `• ${p.name} (Qty: ${item.qty}) = Rs. ${(p.price * item.qty).toLocaleString()}` : '';
    }).join('\n');

    const vehicleText = AppState.activeVehicle ? `\n🚗 Vehicle: ${AppState.activeVehicle.make} ${AppState.activeVehicle.model} (${AppState.activeVehicle.year})` : '';

    const orderMsg = encodeURIComponent(
      `Assalam o Alaikum Khurram Car Deck!\nI want to place an order from your website:\n\n🛒 Order Items:\n${itemsList}${vehicleText}\n\n💰 Total: Rs. ${subtotal.toLocaleString()}\n🚚 Delivery: Cash on Delivery (COD)\n\nPlease confirm my order.`
    );
    btnWhatsApp.href = `https://wa.me/${AppState.whatsappNumber}?text=${orderMsg}`;
  }
}

/* ==========================================================================
   Checkout Modal (COD & Bank Transfer Discount)
   ========================================================================== */
function openCheckoutModal() {
  if (AppState.cart.length === 0) {
    showToast('Your cart is empty. Add products to checkout.', 'info');
    return;
  }
  closeCartDrawer();

  const modal = document.getElementById('checkout-modal-backdrop');
  const citySelect = document.getElementById('checkout-city');

  // Populate Cities
  if (citySelect && citySelect.options.length <= 1) {
    PAKISTAN_CITIES.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      citySelect.appendChild(opt);
    });
  }

  updateCheckoutSummary();
  if (modal) modal.classList.add('active');
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkout-modal-backdrop');
  if (modal) modal.classList.remove('active');
}

function selectPaymentMethod(method) {
  AppState.checkoutPaymentMethod = method;
  document.querySelectorAll('.payment-option-card').forEach(c => c.classList.remove('active'));
  const card = document.getElementById(`pay-card-${method}`);
  if (card) card.classList.add('active');
  updateCheckoutSummary();
}

function updateCheckoutSummary() {
  let subtotal = AppState.cart.reduce((sum, item) => {
    const p = PRODUCTS_DATA.find(prod => prod.id === item.productId);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  let discount = 0;
  if (AppState.checkoutPaymentMethod === 'bank_transfer') {
    discount = Math.round(subtotal * 0.04); // 4% discount for bank transfer / jazzcash
  }

  const finalTotal = subtotal - discount;

  const subtotalElem = document.getElementById('checkout-summary-subtotal');
  const discountElem = document.getElementById('checkout-summary-discount');
  const totalElem = document.getElementById('checkout-summary-total');

  if (subtotalElem) subtotalElem.textContent = `Rs. ${subtotal.toLocaleString()}`;
  if (discountElem) discountElem.textContent = discount > 0 ? `- Rs. ${discount.toLocaleString()} (4% Online Discount)` : 'Rs. 0';
  if (totalElem) totalElem.textContent = `Rs. ${finalTotal.toLocaleString()}`;
}

function submitOrder(e) {
  e.preventDefault();

  const name = document.getElementById('checkout-name').value.trim();
  const phone = document.getElementById('checkout-phone').value.trim();
  const city = document.getElementById('checkout-city').value;
  const address = document.getElementById('checkout-address').value.trim();

  if (!name || !phone || !city || !address) {
    showToast('Please fill all delivery details', 'info');
    return;
  }

  let subtotal = AppState.cart.reduce((sum, item) => {
    const p = PRODUCTS_DATA.find(prod => prod.id === item.productId);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  let discount = AppState.checkoutPaymentMethod === 'bank_transfer' ? Math.round(subtotal * 0.04) : 0;
  let finalTotal = subtotal - discount;

  const itemsList = AppState.cart.map(item => {
    const p = PRODUCTS_DATA.find(prod => prod.id === item.productId);
    return p ? `• ${p.name} (Qty: ${item.qty}) = Rs. ${(p.price * item.qty).toLocaleString()}` : '';
  }).join('\n');

  const vehicleText = AppState.activeVehicle ? `\n🚗 Vehicle: ${AppState.activeVehicle.make} ${AppState.activeVehicle.model} (${AppState.activeVehicle.year})` : '';
  const paymentText = AppState.checkoutPaymentMethod === 'bank_transfer' ? '💳 Bank Transfer / JazzCash (4% Discount Applied)' : '💵 Cash on Delivery (COD)';

  const orderSlip = encodeURIComponent(
    `🚀 *NEW ORDER - KHURRAM CAR DECK*\n\n👤 *Customer:* ${name}\n📞 *Phone:* ${phone}\n📍 *City:* ${city}\n🏠 *Address:* ${address}${vehicleText}\n\n🛒 *Items Ordered:*\n${itemsList}\n\n💰 *Subtotal:* Rs. ${subtotal.toLocaleString()}\n🎁 *Discount:* Rs. ${discount.toLocaleString()}\n🔥 *Final Total Payable:* Rs. ${finalTotal.toLocaleString()}\n📌 *Payment Method:* ${paymentText}\n\nPlease confirm dispatch!`
  );

  // Clear cart
  AppState.cart = [];
  localStorage.removeItem('kcd_cart');
  updateCartBadge();
  closeCheckoutModal();

  showToast('Order placed successfully! Redirecting to WhatsApp...', 'success');

  setTimeout(() => {
    window.open(`https://wa.me/${AppState.whatsappNumber}?text=${orderSlip}`, '_blank');
  }, 800);
}

/* ==========================================================================
   Wishlist
   ========================================================================== */
function toggleWishlist(productId) {
  if (AppState.wishlist.includes(productId)) {
    AppState.wishlist = AppState.wishlist.filter(id => id !== productId);
    showToast('Removed from saved wishlist', 'info');
  } else {
    AppState.wishlist.push(productId);
    showToast('Saved to wishlist!', 'success');
  }

  localStorage.setItem('kcd_wishlist', JSON.stringify(AppState.wishlist));
  updateWishlistBadge();
  renderProducts();
}

function updateWishlistBadge() {
  const badge = document.getElementById('wishlist-count-badge');
  if (badge) badge.textContent = AppState.wishlist.length;
}

/* ==========================================================================
   Customer Reviews & FAQ Accordion
   ========================================================================== */
function renderReviews() {
  const container = document.getElementById('customer-reviews-grid');
  if (!container) return;

  container.innerHTML = CUSTOMER_REVIEWS.map(r => `
    <div class="review-card">
      <div class="review-header">
        <div>
          <h4 class="reviewer-name">${r.name}</h4>
          <span class="reviewer-city">📍 ${r.city}</span>
        </div>
        <span class="stars">★★★★★</span>
      </div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-footer">
        <span class="review-car-tag">🚘 ${r.car}</span>
        <span class="verified-badge">✓ Verified Buyer</span>
      </div>
    </div>
  `).join('');
}

function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        items.forEach(i => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
      });
    }
  });
}

/* ==========================================================================
   Toast Notification System
   ========================================================================== */
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span>${type === 'success' ? '✓' : 'ℹ'}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'fadeIn 0.3s ease reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
