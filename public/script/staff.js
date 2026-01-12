let currentOrder = [];
let orderType = null;
let currentCategory = 'all';
let selectedPaymentMethod = null;

/* ===================== PRODUCT CATALOG ===================== */
const productCatalog = [
  { name: 'Korean Spicy Bulgogi (Pork)', price: 158, category: 'Rice', image: 'korean_spicy_bulgogi.png', stock: 100, unit: 'pcs' },
  { name: 'Korean Salt and Pepper (Pork)', price: 158, category: 'Rice', image: 'korean_salt_pepper_pork.png', stock: 100, unit: 'pcs' },
  { name: 'Crispy Pork Lechon Kawali', price: 158, category: 'Rice', image: 'lechon_kawali.png', stock: 100, unit: 'pcs' },
  { name: 'Cream Dory Fish Fillet', price: 138, category: 'Rice', image: 'cream_dory.png', stock: 100, unit: 'pcs' },
  { name: 'Buttered Honey Chicken', price: 128, category: 'Rice', image: 'buttered_honey_chicken.png', stock: 100, unit: 'pcs' },
  { name: 'Buttered Spicy Chicken', price: 128, category: 'Rice', image: 'buttered_spicy_chicken.png', stock: 100, unit: 'pcs' },
  { name: 'Chicken Adobo', price: 128, category: 'Rice', image: 'chicken_adobo.png', stock: 100, unit: 'pcs' },
  { name: 'Pork Shanghai', price: 128, category: 'Rice', image: 'pork_shanghai.png', stock: 100, unit: 'pcs' },

  // Hot Sizzlers
  { name: 'Sizzling Pork Sisig', price: 168, category: 'Sizzling', image: 'pork_sisig.png', stock: 100, unit: 'pcs' },
  { name: 'Sizzling Liempo', price: 168, category: 'Sizzling', image: 'liempo.png', stock: 100, unit: 'pcs' },
  { name: 'Sizzling Porkchop', price: 148, category: 'Sizzling', image: 'porkchop.png', stock: 100, unit: 'pcs' },
  { name: 'Sizzling Fried Chicken', price: 148, category: 'Sizzling', image: 'fried_chicken.png', stock: 100, unit: 'pcs' },

  // Party Tray
  { name: 'Pancit Bihon (S)', price: 300, category: 'Party', image: 'pancit_bihon_small.png', stock: 100, unit: 'trays' },
  { name: 'Pancit Bihon (M)', price: 500, category: 'Party', image: 'pancit_bihon_medium.png', stock: 100, unit: 'trays' },
  { name: 'Pancit Bihon (L)', price: 700, category: 'Party', image: 'pancit_bihon_large.png', stock: 100, unit: 'trays' },
  { name: 'Pancit Canton (S)', price: 300, category: 'Party', image: 'pancit_canton_small.png', stock: 100, unit: 'trays' },
  { name: 'Pancit Canton (M)', price: 500, category: 'Party', image: 'pancit_canton_medium.png', stock: 100, unit: 'trays' },
  { name: 'Pancit Canton (L)', price: 700, category: 'Party', image: 'pancit_canton_large.png', stock: 100, unit: 'trays' },
  { name: 'Spaghetti (S)', price: 400, category: 'Party', image: 'spaghetti_small.png', stock: 100, unit: 'trays' },
  { name: 'Spaghetti (M)', price: 700, category: 'Party', image: 'spaghetti_medium.png', stock: 100, unit: 'trays' },
  { name: 'Spaghetti (L)', price: 1000, category: 'Party', image: 'spaghetti_large.png', stock: 100, unit: 'trays' },

  // Drinks
  { name: 'Cucumber Lemonade (Glass)', price: 38, category: 'Drink', image: 'cucumber_lemonade.png', stock: 100, unit: 'glasses' },
  { name: 'Cucumber Lemonade (Pitcher)', price: 108, category: 'Drink', image: 'cucumber_lemonade_pitcher.png', stock: 100, unit: 'pitchers' },
  { name: 'Blue Lemonade (Glass)', price: 38, category: 'Drink', image: 'blue_lemonade.png', stock: 100, unit: 'glasses' },
  { name: 'Blue Lemonade (Pitcher)', price: 108, category: 'Drink', image: 'blue_lemonade_pitcher.png', stock: 100, unit: 'pitchers' },
  { name: 'Red Tea (Glass)', price: 38, category: 'Drink', image: 'red_tea.png', stock: 100, unit: 'glasses' },
  { name: 'Soda (Mismo)', price: 28, category: 'Drink', image: 'soda_mismo.png', stock: 100, unit: 'bottles' },
  { name: 'Soda 1.5L', price: 118, category: 'Drink', image: 'soda_1.5liter.png', stock: 100, unit: 'bottles' },

  // Coffee
  { name: 'Cafe Americano Tall', price: 88, category: 'Cafe', image: 'cafe_americano_tall.png', stock: 100, unit: 'cups' },
  { name: 'Cafe Americano Grande', price: 108, category: 'Cafe', image: 'cafe_americano_grande.png', stock: 100, unit: 'cups' },
  { name: 'Cafe Latte Tall', price: 108, category: 'Cafe', image: 'cafe_latte_tall.png', stock: 100, unit: 'cups' },
  { name: 'Cafe Latte Grande', price: 128, category: 'Cafe', image: 'cafe_latte_grande.png', stock: 100, unit: 'cups' },
  { name: 'Caramel Macchiato Tall', price: 108, category: 'Cafe', image: 'caramel_macchiato_tall.png', stock: 100, unit: 'cups' },
  { name: 'Caramel Macchiato Grande', price: 128, category: 'Cafe', image: 'caramel_macchiato_grande.png', stock: 100, unit: 'cups' },

  // Milk Tea
  { name: 'Milk Tea Regular HC', price: 68, category: 'Milk', image: 'Milktea_regular.png', stock: 100, unit: 'cups' },
  { name: 'Milk Tea Regular MC', price: 88, category: 'Milk', image: 'Milktea_regular_MC.png', stock: 100, unit: 'cups' },
  { name: 'Matcha Green Tea HC', price: 78, category: 'Milk', image: 'Matcha_greentea_HC.png', stock: 100, unit: 'cups' },
  { name: 'Matcha Green Tea MC', price: 88, category: 'Milk', image: 'Matcha_greentea_MC.png', stock: 100, unit: 'cups' },

  // Frappe
  { name: 'Matcha Green Tea HC', price: 108, category: 'Frappe', image: 'Matcha_greentea_HC.png', stock: 100, unit: 'cups' },
  { name: 'Matcha Green Tea MC', price: 138, category: 'Frappe', image: 'Matcha_greentea_HC.png', stock: 100, unit: 'cups' },
  { name: 'Cookies & Cream HC', price: 98, category: 'Frappe', image: 'Cookies_&Cream_HC.png', stock: 100, unit: 'cups' },
  { name: 'Cookies & Cream MC', price: 128, category: 'Frappe', image: 'Cookies_&Cream_HC.png', stock: 100, unit: 'cups' },
  { name: 'Strawberry & Cream HC', price: 180, category: 'Frappe', image: 'Strawberr_Cream_frappe_HC.png', stock: 100, unit: 'cups' },
  { name: 'Mango cheese cake HC', price: 180, category: 'Frappe', image: 'Mango_cheesecake_HC.png', stock: 100, unit: 'cups' },
 
  // Snacks & Appetizer
  { name: 'Cheesy Nachos', price: 88, category: 'Snack & Appetizer', image: 'cheesy_nachos.png', stock: 100, unit: 'servings' },
  { name: 'Nachos Supreme', price: 108, category: 'Snack & Appetizer', image: 'nachos_supreme.png', stock: 100, unit: 'servings' },
  { name: 'French fries', price: 58, category: 'Snack & Appetizer', image: 'french_fries.png', stock: 100, unit: 'servings' },
  { name: 'Clubhouse Sandwich', price: 118, category: 'Snack & Appetizer', image: 'club_house_sandwich.png', stock: 100, unit: 'sandwiches' },
  { name: 'Fish and Fries', price: 128, category: 'Snack & Appetizer', image: 'fish_fries.png', stock: 100, unit: 'servings' },
  { name: 'Cheesy Dynamite Lumpia', price: 88, category: 'Snack & Appetizer', image: 'Cheesy_dynamite.png', stock: 100, unit: 'pieces' },
  { name: 'Lumpiang Shanghai', price: 88, category: 'Snack & Appetizer', image: 'lumpiang_shanghai.png', stock: 100, unit: 'pieces' },

  // Budget Meals served with Rice
  { name: 'Fried Chicken', price: 78, category: 'Budget Meals Served with Rice', image: 'fried_chicken_Meal.png', stock: 100, unit: 'meals' },
  { name: 'Buttered Honey Chicken', price: 78, category: 'Budget Meals Served with Rice', image: 'buttered_honey_chicken.png', stock: 100, unit: 'meals' },
  { name: 'Buttered Spicy Chicken', price: 78, category: 'Budget Meals Served with Rice', image: 'buttered_spicy_chicken.png', stock: 100, unit: 'meals' },
  { name: 'Tinapa Rice', price: 108, category: 'Budget Meals Served with Rice', image: 'Tinapa_fried_rice.png', stock: 100, unit: 'meals' },
  { name: 'Tuyo Pesto', price: 108, category: 'Budget Meals Served with Rice', image: 'Tuyo_pesto.png', stock: 100, unit: 'meals' },
  { name: 'Fried Rice', price: 128, category: 'Budget Meals Served with Rice', image: 'fried_rice.png', stock: 100, unit: 'servings' },
  { name: 'Plain Rice', price: 18, category: 'Budget Meals Served with Rice', image: 'plain_rice.png', stock: 100, unit: 'bowls' },

  // Specialties
  { name: 'Sinigang (PORK)', price: 188, category: 'Specialties', image: 'sinigang_pork.png', stock: 100, unit: 'servings' },
  { name: 'Sinigang (Shrimp)', price: 178, category: 'Specialties', image: 'sinigang_shrimp.png', stock: 100, unit: 'servings' },
  { name: 'Paknet (Pakbet w/ Bagnet)', price: 188, category: 'Specialties', image: 'paknet.png', stock: 100, unit: 'servings' },
  { name: 'Buttered Shrimp', price: 108, category: 'Specialties', image: 'buttered_shrimp.png', stock: 100, unit: 'servings' },
  { name: 'Special Bulalo (good for 2-3 Persons)', price: 128, category: 'Specialties', image: 'Special_Bulalo.png', stock: 100, unit: 'pots' },
  { name: 'Special Bulalo Buy 1 Take 1 (good for 6-8 Persons)', price: 18, category: 'Specialties', image: 'Special_Bulalo_buy1_take1.png', stock: 100, unit: 'pots' }
];

/* ===================== SEARCH FUNCTIONALITY ===================== */
function searchFood(searchTerm) {
  const container = document.getElementById('menuContainer');
  if (!container) return;
  
  if (!searchTerm.trim()) {
    renderMenu();
    return;
  }
  
  const term = searchTerm.toLowerCase().trim();
  
  // Filter products based on search term
  const filteredProducts = productCatalog.filter(product => {
    // Search in name
    if (product.name.toLowerCase().includes(term)) return true;
    
    // Search in category
    if (product.category.toLowerCase().includes(term)) return true;
    
    return false;
  });
  
  // Clear container
  container.innerHTML = '';
  
  // If no results found
  if (filteredProducts.length === 0) {
    container.innerHTML = `
      <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 40px 20px;">
        <i class="fas fa-search" style="font-size: 48px; color: #ccc; margin-bottom: 16px;"></i>
        <h3 style="color: #495057; margin: 16px 0 8px;">No products found</h3>
        <p style="color: #868e96;">Try searching with different keywords</p>
      </div>
    `;
    return;
  }
  
  // Just render the products without any header
  filteredProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'compact-product-card';
    
    // Check if product is in stock
    const isOutOfStock = product.stock <= 0;
    
    if (isOutOfStock) {
      card.classList.add('out-of-stock');
      card.style.opacity = '0.6';
      card.style.cursor = 'not-allowed';
    } else {
      card.onclick = () => addItemToOrder(product.name, product.price, product.stock);
    }

    // Determine stock status text and class
    let stockStatus = '';
    let stockClass = '';
    
    if (product.stock <= 0) {
      stockStatus = 'Out of Stock';
      stockClass = 'out-stock';
    } else if (product.stock <= 10) {
      stockStatus = `${product.stock} ${product.unit} left`;
      stockClass = 'low-stock';
    } else if (product.stock <= 30) {
      stockStatus = `${product.stock} ${product.unit}`;
      stockClass = 'medium-stock';
    } else {
      stockStatus = `${product.stock} ${product.unit} available`;
      stockClass = 'high-stock';
    }

    card.innerHTML = `
      <img src="/images/${product.image}" onerror="this.src='/images/default_food.jpg'" />
      <div class="compact-product-name">${product.name}</div>
      <div class="compact-product-category" style="font-size: 11px; color: #6c757d; margin-top: 2px; font-style: italic;">${product.category}</div>
      <div class="compact-product-price">₱${product.price}</div>
      <div class="compact-product-stock ${stockClass}">
        ${stockStatus}
      </div>
    `;
    container.appendChild(card);
  });
}

function clearSearch() {
  const searchInput = document.querySelector('.search');
  if (searchInput) {
    searchInput.value = '';
  }
  renderMenu();
}

/* ===================== MENU ===================== */
function renderMenu() {
  const container = document.getElementById('menuContainer');
  if (!container) return;
  container.innerHTML = '';

  const items = currentCategory === 'all'
    ? productCatalog
    : productCatalog.filter(p => p.category === currentCategory);

  items.forEach(product => {
    const card = document.createElement('div');
    card.className = 'compact-product-card';
    
    // Check if product is in stock
    const isOutOfStock = product.stock <= 0;
    
    if (isOutOfStock) {
      card.classList.add('out-of-stock');
      card.style.opacity = '0.6';
      card.style.cursor = 'not-allowed';
    } else {
      card.onclick = () => addItemToOrder(product.name, product.price, product.stock);
    }

    // Determine stock status text and class
    let stockStatus = '';
    let stockClass = '';
    
    if (product.stock <= 0) {
      stockStatus = 'Out of Stock';
      stockClass = 'out-stock';
    } else if (product.stock <= 10) {
      stockStatus = `${product.stock} ${product.unit} left`;
      stockClass = 'low-stock';
    } else if (product.stock <= 30) {
      stockStatus = `${product.stock} ${product.unit}`;
      stockClass = 'medium-stock';
    } else {
      stockStatus = `${product.stock} ${product.unit} available`;
      stockClass = 'high-stock';
    }

    card.innerHTML = `
      <img src="/images/${product.image}" onerror="this.src='/images/default_food.jpg'" />
      <div class="compact-product-name">${product.name}</div>
      <div class="compact-product-price">₱${product.price}</div>
      <div class="compact-product-stock ${stockClass}">
        ${stockStatus}
      </div>
    `;
    container.appendChild(card);
  });
}

/* ===================== ORDER ===================== */
function addItemToOrder(name, price, stock) {
  // Check if item exists in catalog
  const product = productCatalog.find(p => p.name === name);
  
  if (!product) {
    alert('Product not found in catalog');
    return;
  }
  
  // Check if product is in stock
  if (product.stock <= 0) {
    alert(`Sorry, ${name} is out of stock!`);
    return;
  }
  
  // Find existing item in current order
  const existingItem = currentOrder.find(i => i.name === name);
  
  // Check if we have enough stock
  const currentQuantity = existingItem ? existingItem.quantity : 0;
  if (currentQuantity >= product.stock) {
    alert(`Only ${product.stock} ${product.unit} of ${name} available in stock!`);
    return;
  }
  
  if (existingItem) {
    existingItem.quantity++;
  } else {
    currentOrder.push({ name, price, quantity: 1, stock: product.stock, unit: product.unit });
  }
  
  renderOrder();
}

function removeItemFromOrder(index) {
  if (currentOrder[index].quantity > 1) {
    currentOrder[index].quantity--;
  } else {
    currentOrder.splice(index, 1);
  }
  renderOrder();
}

function renderOrder() {
  const list = document.getElementById('productlist');
  const subtotalEl = document.getElementById('subtotal');
  const taxEl = document.getElementById('tax');
  const totalEl = document.getElementById('totals');

  if (!list) return;

  list.innerHTML = '';
  let subtotal = 0;

  currentOrder.forEach((item, index) => {
    const total = item.price * item.quantity;
    subtotal += total;

    // Get current stock from catalog
    const product = productCatalog.find(p => p.name === item.name);
    const remainingStock = product ? product.stock - item.quantity : 0;
    
    list.innerHTML += `
      <li>
        <div class="order-item-info">
          <span class="order-item-name">${item.name}</span>
          <span class="order-item-stock">Stock: ${remainingStock} ${item.unit || 'left'}</span>
        </div>
        <div class="order-item-controls">
          <span class="order-item-quantity">x${item.quantity}</span>
          <span class="order-item-price">₱${total.toFixed(2)}</span>
          <button onclick="removeItemFromOrder(${index})" class="remove-item-btn">✕</button>
        </div>
      </li>`;
  });

  const tax = subtotal * 0.10;
  if (subtotalEl) subtotalEl.textContent = subtotal.toFixed(2);
  if (taxEl) taxEl.textContent = tax.toFixed(2);
  if (totalEl) totalEl.textContent = (subtotal + tax).toFixed(2);
}

/* ===================== UPDATE STOCK ===================== */
function updateStockAfterPayment() {
  currentOrder.forEach(orderItem => {
    const productIndex = productCatalog.findIndex(p => p.name === orderItem.name);
    if (productIndex !== -1) {
      productCatalog[productIndex].stock -= orderItem.quantity;
      // Ensure stock doesn't go below 0
      if (productCatalog[productIndex].stock < 0) {
        productCatalog[productIndex].stock = 0;
      }
    }
  });
}

/* ===================== RESTOCK FUNCTION ===================== */
function restockItem(productName, quantity) {
  const productIndex = productCatalog.findIndex(p => p.name === productName);
  if (productIndex !== -1) {
    productCatalog[productIndex].stock += quantity;
    renderMenu(); // Refresh the menu display
    return true;
  }
  return false;
}

/* ===================== CATEGORY FILTER ===================== */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('.category-btn').forEach(button => {
    button.addEventListener('click', () => {
      // Get category from data attribute
      const category = button.getAttribute('data-category');
      
      // Update current category
      currentCategory = category;
      
      // Clear search when switching categories
      const searchInput = document.querySelector('.search');
      if (searchInput) {
        searchInput.value = '';
      }
      
      // Render the menu for the selected category
      renderMenu();
      
      // Update active button highlighting
      document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
    });
  });
});

/* ===================== ORDER TYPE ===================== */
function setDineIn() {
  orderType = "Dine In";
  const display = document.getElementById("orderTypeDisplay");
  if (display) display.textContent = orderType;
}

function setTakeout() {
  orderType = "Take Out";
  const display = document.getElementById("orderTypeDisplay");
  if (display) display.textContent = orderType;
}

/* ===================== PAYMENT METHOD ===================== */
function selectPaymentMethod(method) {
  selectedPaymentMethod = method;
  
  // Update button states
  const buttons = document.querySelectorAll('.payment-method-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  
  // Highlight selected button
  const selectedBtn = document.querySelector(`button[onclick="selectPaymentMethod('${method}')"]`);
  if (selectedBtn) {
    selectedBtn.classList.add('active');
  }
  
  // Update display based on selected method
  updatePaymentDisplay(method);
  
  // Update payment method display text
  const displayElement = document.getElementById("paymentMethodDisplay");
  if (displayElement) {
    displayElement.textContent = method;
  }
}

// Add these functions to your existing JavaScript
function setPaymentMethod(method) {
  // Set both payment method and order type
  document.getElementById('paymentMethodDisplay').textContent = method;
  document.getElementById('orderTypeDisplay').textContent = method;
  
  // Save to localStorage so it persists on page reload
  localStorage.setItem('paymentMethod', method);
  localStorage.setItem('orderType', method);
  
  console.log(`Payment method set to: ${method}`);
}

function loadStoredPaymentInfo() {
  // Load from localStorage when page loads
  const storedPayment = localStorage.getItem('paymentMethod');
  const storedOrderType = localStorage.getItem('orderType');
  
  if (storedPayment) {
    document.getElementById('paymentMethodDisplay').textContent = storedPayment;
  }
  
  if (storedOrderType) {
    document.getElementById('orderTypeDisplay').textContent = storedOrderType;
  }
}

// Update your initializeDashboard function to load stored data
function initializeDashboard() {
  console.log('Dashboard initialized');
  
  // Load stored payment info
  loadStoredPaymentInfo();
  
  // Update time every minute
  setInterval(() => {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
    inventoryUpdateTime.textContent = `Updated ${timeString}`;
  }, 60000);
}

function updatePaymentDisplay(method) {
  const display = document.getElementById('payment-display');
  if (!display) return;
  
  switch(method.toLowerCase()) {
    case 'gcash':
      display.innerHTML = getGCashHTML();
      break;
    case 'paymaya':
      display.innerHTML = getPayMayaHTML();
      break;
    default:
      display.innerHTML = getDefaultHTML();
  }
}

function getPayMayaHTML() {
  // Generate a random QR code identifier for demo purposes
  const qrId = Math.random().toString(36).substring(2, 15);
  const total = parseFloat(document.getElementById('totals')?.textContent || '0');
  
  // Generate QR code URL for PayMaya
  const qrData = `paymaya://payment?amount=${total}&ref=${qrId}&merchant=POS`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}`;
  
  return `
    <h2 style="color: #0056D6; margin-bottom: 20px;">
      <i class="fas fa-mobile-alt"></i> Pay with PayMaya
    </h2>
    
    <div class="payment-info">
      <p style="color: #4a5568; margin-bottom: 20px; background: #f7fafc; padding: 15px; border-radius: 8px;">
        <i class="fas fa-info-circle"></i> Scan the QR code below using your PayMaya app to complete payment
      </p>
    </div>
    
    <div class="qr-container">
      <div class="qr-code">
        <div class="qr-placeholder" style="padding: 20px; background: white; border: 2px solid #0056D6; border-radius: 10px; text-align: center;">
          <img src="${qrCodeUrl}" alt="PayMaya QR Code" style="width: 180px; height: 180px; margin-bottom: 10px;" />
          <div style="font-family: monospace; font-size: 12px; color: #666; margin-bottom: 10px;">
            Transaction ID: ${qrId}
          </div>
          <div style="font-weight: 600; color: #0056D6; font-size: 14px;">PAYMAYA QR CODE</div>
        </div>
      </div>
    </div>
    
    <div style="text-align: center; margin: 25px 0;">
      <div style="font-weight: 600; color: #2d3748; margin-bottom: 10px; font-size: 16px;">How to Pay:</div>
      <ol style="text-align: left; display: inline-block; color: #4a5568; padding-left: 20px;">
        <li style="margin-bottom: 8px;">Open the PayMaya app on your phone</li>
        <li style="margin-bottom: 8px;">Tap "Scan QR" from the home screen</li>
        <li style="margin-bottom: 8px;">Point your camera at this QR code</li>
        <li style="margin-bottom: 8px;">Enter the amount shown below and confirm payment</li>
      </ol>
    </div>
    
    <div class="account-number" style="background: #0056D6; color: white; padding: 15px; border-radius: 8px; text-align: center; margin: 20px 0;">
      <div style="font-weight: 600; margin-bottom: 5px;">Mobile Number:</div>
      <div style="font-size: 18px; letter-spacing: 1px;">0917 123 4567</div>
    </div>
    
    <div class="payment-amount" style="background: #f0fff4; padding: 15px; border-radius: 8px; text-align: center; margin: 20px 0; border: 1px solid #c6f6d5;">
      <div style="font-weight: 600; color: #2d3748; margin-bottom: 5px;">Amount to Pay:</div>
      <div style="font-size: 24px; font-weight: bold; color: #38a169;">₱${total.toFixed(2)}</div>
    </div>
    
    <p class="payment-instruction" style="text-align: center;">
      <i class="fas fa-clock" style="color: #ed8936;"></i> This QR code will expire in 15 minutes
    </p>
  `;
}

function getGCashHTML() {
  // Generate a random QR code identifier for demo purposes
  const qrId = Math.random().toString(36).substring(2, 15);
  const total = parseFloat(document.getElementById('totals')?.textContent || '0');
  
  // Generate QR code URL for GCash
  const qrData = `gcash://payment?amount=${total}&ref=${qrId}&merchant=POS`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}`;
  
  return `
    <h2 style="color: #00457D; margin-bottom: 20px;">
      <i class="fas fa-wallet"></i> Pay with GCash
    </h2>
    
    <div class="payment-info">
      <p style="color: #4a5568; margin-bottom: 20px; background: #f7fafc; padding: 15px; border-radius: 8px;">
        <i class="fas fa-info-circle"></i> Scan the QR code below using your GCash app to complete payment
      </p>
    </div>
    
    <div class="qr-container">
      <div class="qr-code">
        <div class="qr-placeholder" style="padding: 20px; background: white; border: 2px solid #00457D; border-radius: 10px; text-align: center;">
          <img src="${qrCodeUrl}" alt="GCash QR Code" style="width: 180px; height: 180px; margin-bottom: 10px;" />
          <div style="font-family: monospace; font-size: 12px; color: #666; margin-bottom: 10px;">
            Transaction ID: ${qrId}
          </div>
          <div style="font-weight: 600; color: #00457D; font-size: 14px;">GCASH QR CODE</div>
        </div>
      </div>
    </div>
    
    <div style="text-align: center; margin: 25px 0;">
      <div style="font-weight: 600; color: #2d3748; margin-bottom: 10px; font-size: 16px;">How to Pay:</div>
      <ol style="text-align: left; display: inline-block; color: #4a5568; padding-left: 20px;">
        <li style="margin-bottom: 8px;">Open the GCash app on your phone</li>
        <li style="margin-bottom: 8px;">Tap "Scan QR" from the dashboard</li>
        <li style="margin-bottom: 8px;">Point your camera at this QR code</li>
        <li style="margin-bottom: 8px;">Enter your MPIN to confirm payment</li>
      </ol>
    </div>
    
    <div class="account-number" style="background: linear-gradient(135deg, #00457D, #0066CC); color: white; padding: 15px; border-radius: 8px; text-align: center; margin: 20px 0;">
      <div style="font-weight: 600; margin-bottom: 5px;">Mobile Number:</div>
      <div style="font-size: 18px; letter-spacing: 1px;">0917 765 4321</div>
    </div>
    
    <div class="payment-amount" style="background: #f0fff4; padding: 15px; border-radius: 8px; text-align: center; margin: 20px 0; border: 1px solid #c6f6d5;">
      <div style="font-weight: 600; color: #2d3748; margin-bottom: 5px;">Amount to Pay:</div>
      <div style="font-size: 24px; font-weight: bold; color: #38a169;">₱${total.toFixed(2)}</div>
    </div>
    
    <p class="payment-instruction" style="text-align: center;">
      <i class="fas fa-check-circle" style="color: #38a169;"></i> Instant payment confirmation upon scanning
    </p>
  `;
}

function getDefaultHTML() {
  return `
    <div class="payment-placeholder" style="text-align: center; padding: 40px 20px;">
      <i class="fas fa-wallet" style="font-size: 48px; color: #667eea; margin-bottom: 20px;"></i>
      <h3 style="color: #4a5568; margin-bottom: 10px;">Select a Payment Method</h3>
      <p class="payment-instruction" style="color: #718096;">Click on GCash or PayMaya to proceed with your payment</p>
    </div>
  `;
}

/* ===================== PAYMENT ===================== */
function Payment() {
  if (!currentOrder.length) return alert("Add items first");
  if (!orderType) return alert("Select order type");
  if (!selectedPaymentMethod) return alert("Select payment method (GCash or PayMaya)");
  
  // Check if all items are still in stock
  for (const orderItem of currentOrder) {
    const product = productCatalog.find(p => p.name === orderItem.name);
    if (!product) {
      alert(`Product "${orderItem.name}" not found in catalog!`);
      return;
    }
    
    if (orderItem.quantity > product.stock) {
      alert(`Insufficient stock for ${orderItem.name}. Only ${product.stock} ${product.unit} available.`);
      renderMenu(); // Refresh menu to show updated stock
      renderOrder(); // Refresh order display
      return;
    }
  }
  
  // Calculate totals
  const subtotal = currentOrder.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.10;
  const total = subtotal + tax;
  
  // Get customer info if available
  const customerName = document.getElementById('customerName')?.value || "Guest";
  const customerPhone = document.getElementById('customerPhone')?.value || "N/A";
  
  const orderData = {
    items: currentOrder,
    subtotal: subtotal,
    tax: tax,
    total: total,
    type: orderType,
    paymentMethod: selectedPaymentMethod,
    customer: {
      name: customerName,
      phone: customerPhone
    }
  };

  console.log('Sending order data:', orderData);

  // Show loading/processing indicator
  const paymentBtn = document.querySelector('#payment-btn');
  const originalText = paymentBtn ? paymentBtn.textContent : 'Pay';
  if (paymentBtn) {
    paymentBtn.disabled = true;
    paymentBtn.textContent = 'Processing...';
  }

  fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData)
  })
  .then(res => {
    if (!res.ok) {
      return res.json().then(err => { 
        throw new Error(err.message || `HTTP ${res.status}`); 
      });
    }
    return res.json();
  })
  .then(result => {
    console.log('Payment response:', result);
    if (result.success) {
      // Update stock after successful payment
      updateStockAfterPayment();
      handleSuccessfulPayment(result);
    } else {
      alert("Payment failed: " + (result.message || "Unknown error"));
    }
  })
  .catch(error => {
    console.error('Payment error:', error);
    alert("Payment failed: " + error.message);
  })
  .finally(() => {
    // Reset button state
    if (paymentBtn) {
      paymentBtn.disabled = false;
      paymentBtn.textContent = originalText;
    }
  });
}

/* ===================== SUCCESS ===================== */
async function handleSuccessfulPayment(result) {
  // Format payment method for display
  let paymentMethodDisplay = "";
  switch(selectedPaymentMethod) {
    case 'PayMaya': paymentMethodDisplay = "PayMaya"; break;
    case 'GCash': paymentMethodDisplay = "GCash"; break;
    default: paymentMethodDisplay = selectedPaymentMethod || "Unknown";
  }
  
  alert(`Payment successful via ${paymentMethodDisplay}! Order #${result.orderId || ''}`);
  
  await printReceipt();
  
  // Get customer info
  const customerName = document.getElementById('customerName')?.value || "Guest";
  const customerPhone = document.getElementById('customerPhone')?.value || "N/A";
  
  // Calculate totals
  const subtotal = currentOrder.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.10;
  const total = subtotal + tax;
  
  // Create order record for dashboard
  const orderRecord = {
    orderId: result.orderId || Date.now().toString(),
    customerName: customerName,
    customerPhone: customerPhone,
    items: [...currentOrder], // Clone the array
    orderType: orderType,
    paymentMethod: selectedPaymentMethod,
    subtotal: subtotal,
    tax: tax,
    total: total,
    timestamp: new Date().toISOString(),
    status: "Completed"
  };
  
  // Save order to localStorage for admin dashboard
  saveOrderToDashboard(orderRecord);
  
  // Reset everything after successful payment
  currentOrder = [];
  orderType = null;
  selectedPaymentMethod = null;
  renderOrder();
  renderMenu(); // Refresh menu to show updated stock
  
  // Update displays
  const orderTypeDisplay = document.getElementById("orderTypeDisplay");
  if (orderTypeDisplay) orderTypeDisplay.textContent = "None";
  
  const paymentMethodDisplayEl = document.getElementById("paymentMethodDisplay");
  if (paymentMethodDisplayEl) paymentMethodDisplayEl.textContent = "Not selected";
  
  // Clear customer info if fields exist
  const customerNameInput = document.getElementById('customerName');
  const customerPhoneInput = document.getElementById('customerPhone');
  if (customerNameInput) customerNameInput.value = '';
  if (customerPhoneInput) customerPhoneInput.value = '';
  
  // Clear active payment button
  document.querySelectorAll('.payment-method-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Reset payment display
  const paymentDisplay = document.getElementById('payment-display');
  if (paymentDisplay) updatePaymentDisplay(null);
  
  // Update stats display if on admin dashboard
  if (typeof updateStatsDisplay === 'function') {
    updateStatsDisplay();
  }
}

/* ===================== RECEIPT ===================== */
function printReceipt() {
  return new Promise(resolve => {
    const subtotal = currentOrder.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.10;
    const total = subtotal + tax;
    
    // Format payment method for receipt
    let paymentMethodDisplay = "";
    switch(selectedPaymentMethod) {
      case 'PayMaya': paymentMethodDisplay = "PayMaya"; break;
      case 'GCash': paymentMethodDisplay = "GCash"; break;
      default: paymentMethodDisplay = selectedPaymentMethod || "Unknown";
    }
    
    // Detect device type or let user choose
    const isMobile = window.innerWidth <= 768; // Mobile detection
    const receiptWidth = isMobile ? '57mm' : '80mm';
    const receiptHeight = 'auto'; // Auto height for variable content
    
    // Font sizes based on receipt width
    const bodyFontSize = isMobile ? '9px' : '11px';
    const headerFontSize = isMobile ? '10px' : '13px';
    const footerFontSize = isMobile ? '8px' : '10px';
    
    const win = window.open('', '', 'width=400,height=600');
    win.document.write(`
      <html>
        <head>
          <title>Receipt</title>
          <style>
            @media print {
              @page {
                size: ${receiptWidth} ${receiptHeight};
                margin: 0;
                padding: 0;
              }
              
              body {
                width: ${receiptWidth};
                margin: 0 auto;
                padding: ${isMobile ? '2mm' : '3mm'};
                font-family: 'Courier New', monospace;
                font-size: ${bodyFontSize};
                line-height: 1.2;
                min-height: 30mm;
              }
              
              * {
                box-sizing: border-box;
              }
            }
            
            @media screen {
              body {
                font-family: 'Courier New', monospace;
                font-size: ${bodyFontSize};
                line-height: 1.2;
                width: ${receiptWidth};
                margin: 0 auto;
                padding: ${isMobile ? '2mm' : '3mm'};
                border: 1px dashed #ccc;
                min-height: 30mm;
              }
            }
            
            h3 { 
              text-align: center; 
              font-size: ${headerFontSize};
              margin: 0 0 ${isMobile ? '2mm' : '3mm'} 0;
              padding: 0;
              text-transform: uppercase;
              font-weight: bold;
            }
            
            p {
              margin: ${isMobile ? '1mm' : '1.5mm'} 0;
              padding: 0;
            }
            
            .receipt-item { 
              display: flex; 
              justify-content: space-between; 
              margin: ${isMobile ? '0.5mm' : '1mm'} 0;
              padding: 0;
            }
            
            .total { 
              font-weight: bold; 
              border-top: 1px solid #000; 
              padding-top: ${isMobile ? '1mm' : '2mm'};
              margin-top: ${isMobile ? '1mm' : '2mm'};
            }
            
            .payment-method { 
              background: #f0f0f0; 
              padding: ${isMobile ? '1mm' : '2mm'}; 
              border-radius: 2px; 
              margin: ${isMobile ? '1mm' : '2mm'} 0;
              text-align: center;
              font-size: ${isMobile ? '8px' : '10px'};
            }
            
            hr {
              margin: ${isMobile ? '1mm' : '2mm'} 0;
              border: none;
              border-top: 1px dashed #ccc;
            }
            
            /* Responsive column layout */
            .receipt-item span {
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            }
            
            /* First column (item name) - more space on wider receipts */
            .receipt-item span:first-child {
              flex: ${isMobile ? 2 : 3};
              padding-right: ${isMobile ? '1mm' : '2mm'};
            }
            
            /* Second column (price) */
            .receipt-item span:last-child {
              flex: 1;
              text-align: right;
              font-weight: ${isMobile ? 'normal' : 'bold'};
            }
            
            /* Store info section - shown on wider receipts */
            .store-info {
              display: ${isMobile ? 'none' : 'block'};
              text-align: center;
              margin-bottom: ${isMobile ? '1mm' : '2mm'};
              font-size: ${isMobile ? '8px' : '9px'};
              color: #666;
            }
            
            /* Item details - more info on wider receipts */
            .item-details {
              font-size: ${isMobile ? '8px' : '9px'};
              color: #666;
              margin-left: ${isMobile ? '0' : '5px'};
              display: ${isMobile ? 'none' : 'inline'};
            }
            
            /* Footer message */
            .footer-message {
              text-align: center;
              margin-top: ${isMobile ? '2mm' : '3mm'};
              font-style: italic;
              font-size: ${footerFontSize};
              color: #555;
            }
            
            /* Divider line */
            .divider {
              border-top: 1px solid #000;
              margin: ${isMobile ? '1mm' : '2mm'} 0;
            }
            
            /* Two-column layout for totals on wider receipts */
            .totals-container {
              display: ${isMobile ? 'block' : 'flex'};
              justify-content: space-between;
              flex-wrap: wrap;
            }
            
            .totals-column {
              flex: ${isMobile ? 'none' : 1};
              margin-bottom: ${isMobile ? '0' : '1mm'};
            }
            
            /* Optional: Add a receipt border for visual appeal on wider receipts */
            .receipt-border {
              ${isMobile ? '' : 'border: 1px solid #eee;'}
              ${isMobile ? '' : 'padding: 3mm;'}
              ${isMobile ? '' : 'border-radius: 3px;'}
            }
          </style>
        </head>
        <body>
          <div class="receipt-border">
            <!-- Store info only shown on wider receipts -->
            <div class="store-info">
              <strong><h2>G'ray Countryside Cafe</h2></strong><br>
              JD Building, Crossing, Norzagaray, Bulacan, Norzagaray, Philippines, 3013<br>
              Contact: 0997-4600154
            </div>
            
            <h3>RECEIPT</h3>
            
            <!-- Order info -->
            <p><strong>Order Type:</strong> ${orderType || 'N/A'}</p>
            <div class="payment-method">
              <strong>Payment Method:</strong> ${paymentMethodDisplay}
            </div>
            
            <hr>
            
            <!-- Order items -->
            ${currentOrder.map(item => `
              <div class="receipt-item">
                <span>
                  ${item.name} x${item.quantity}
                </span>
                <span>₱${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            `).join('')}
            
            <div class="divider"></div>
            
            <!-- Totals section -->
            <div class="totals-container">
              <div class="totals-column">
                <div class="receipt-item">
                  <span>Subtotal:</span>
                  <span>₱${subtotal.toFixed(2)}</span>
                </div>
                <div class="receipt-item">
                  <span>Tax (10%):</span>
                  <span>₱${tax.toFixed(2)}</span>
                </div>
              </div>
              <div class="totals-column">
                <div class="receipt-item total">
                  <span>TOTAL:</span>
                  <span>₱${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <!-- Footer -->
            <div class="footer-message">
              Thank you for your order!<br>
              Payment completed via ${paymentMethodDisplay}
              ${!isMobile ? '<br>Please keep this receipt for your records' : ''}
            </div>
            
            <!-- Transaction details (shown on wider receipts) -->
            ${!isMobile ? `
              <div style="text-align: center; margin-top: 2mm; font-size: 8px; color: #777;">
                Transaction ID: ${Date.now()}<br>
                Date: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}
              </div>
            ` : ''}
          </div>
        </body>
      </html>
    `);
    win.document.close();
    
    // Wait for content to load before printing
    win.onload = function() {
      win.focus();
      win.print();
      setTimeout(() => {
        win.close();
        resolve();
      }, 100);
    };
    
    // Fallback in case onload doesn't fire
    setTimeout(() => {
      win.focus();
      win.print();
      setTimeout(() => {
        win.close();
        resolve();
      }, 100);
    }, 500);
  });
}

/* ===================== SAVE ORDER TO DASHBOARD ===================== */
function saveOrderToDashboard(orderRecord) {
  try {
    // Get existing orders from localStorage
    const existingOrders = JSON.parse(localStorage.getItem('POINTOFSALE') || '[]');
    
    // Add new order
    existingOrders.unshift(orderRecord); // Add to beginning for newest first
    
    // Keep only last 100 orders to prevent storage overflow
    const limitedOrders = existingOrders.slice(0, 100);
    
    // Save back to localStorage
    localStorage.setItem('POINTOFSALE', JSON.stringify(limitedOrders));
    
    // Update order count
    updateOrderCount();
    
    // Update revenue stats
    updateRevenueStats(orderRecord.total);
    
    // Update today's sales
    updateTodaysSales(orderRecord.total);
    
    // Update recent orders list
    updateRecentOrdersList();
    
    console.log('Order saved to dashboard:', orderRecord);
    
    // Dispatch custom event to notify admin dashboard
    const event = new CustomEvent('newOrder', { detail: orderRecord });
    window.dispatchEvent(event);
    
  } catch (error) {
    console.error('Error saving order to dashboard:', error);
  }
}

/* ===================== DASHBOARD HELPER FUNCTIONS ===================== */
function updateOrderCount() {
  const orders = JSON.parse(localStorage.getItem('POINTOFSALE') || '[]');
  const today = new Date().toDateString();
  
  // Count today's orders
  const todaysOrders = orders.filter(order => {
    const orderDate = new Date(order.timestamp).toDateString();
    return orderDate === today;
  });
  
  // Update order count display if on dashboard page
  const orderCountElement = document.getElementById('orderCount');
  if (orderCountElement) {
    orderCountElement.textContent = todaysOrders.length;
  }
  
  // Update total orders count
  const totalOrdersElement = document.getElementById('totalOrders');
  if (totalOrdersElement) {
    totalOrdersElement.textContent = orders.length;
  }
}

function updateRevenueStats(amount) {
  const today = new Date().toDateString();
  const revenueStats = JSON.parse(localStorage.getItem('revenueStats') || '{}');
  
  if (!revenueStats[today]) {
    revenueStats[today] = 0;
  }
  
  revenueStats[today] += amount;
  
  // Save updated revenue stats
  localStorage.setItem('revenueStats', JSON.stringify(revenueStats));
  
  // Update revenue display if on dashboard
  const revenueElement = document.getElementById('revenueCount');
  if (revenueElement) {
    revenueElement.textContent = `₱${revenueStats[today].toFixed(2)}`;
  }
}

function updateTodaysSales(amount) {
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  });
  
  const salesByDay = JSON.parse(localStorage.getItem('salesByDay') || '{}');
  
  if (!salesByDay[today]) {
    salesByDay[today] = 0;
  }
  
  salesByDay[today] += amount;
  
  localStorage.setItem('salesByDay', JSON.stringify(salesByDay));
}

function updateRecentOrdersList() {
  const orders = JSON.parse(localStorage.getItem('POINTOFSALE') || '[]');
  const recentOrdersList = document.getElementById('recentOrdersList');
  
  if (!recentOrdersList) return;
  
  // Show only last 5 orders
  const recentOrders = orders.slice(0, 5);
  
  recentOrdersList.innerHTML = recentOrders.map(order => {
    const orderTime = new Date(order.timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
    
    return `
      <tr>
        <td>${order.orderId.slice(-6)}</td>
        <td>${order.customerName}</td>
        <td>${order.items.length} items</td>
        <td>${order.orderType}</td>
        <td class="${order.paymentMethod.toLowerCase()}">${order.paymentMethod}</td>
        <td class="text-success">₱${order.total.toFixed(2)}</td>
        <td><span class="status-badge completed">Completed</span></td>
      </tr>
    `;
  }).join('');
}

// Add CSS for payment method badges and search
const paymentBadgeCSS = `
.payment-badge {
  display: inline-block;
  padding: 3px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
}

.gcash { 
  background-color: #00457D; 
  color: white; 
}

.paymaya { 
  background-color: #0056D6; 
  color: white; 
}

.status-badge {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
}

.status-badge.completed {
  background-color: #d4edda;
  color: #155724;
}

.status-badge.pending {
  background-color: #fff3cd;
  color: #856404;
}

.status-badge.cancelled {
  background-color: #f8d7da;
  color: #721c24;
}

/* Search input styles */
.search {
  width: 100%;
  padding: 12px 16px;
  margin-bottom: 20px;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.search:focus {
  outline: none;
  border-color: #4a90e2;
}

.clear-search-btn:hover {
  background: #5a6268;
}
`;

// Add CSS to document
const paymentStyleSheet = document.createElement('style');
paymentStyleSheet.textContent = paymentBadgeCSS;
document.head.appendChild(paymentStyleSheet);

/* ===================== CSS FOR STOCK DISPLAY ===================== */
// Add this CSS to your stylesheet
const stockStyles = `
.compact-product-stock {
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  margin-top: 4px;
  display: inline-block;
}

.compact-product-stock.high-stock {
  background-color: #d4edda;
  color: #155724;
}

.compact-product-stock.medium-stock {
  background-color: #fff3cd;
  color: #856404;
}

.compact-product-stock.low-stock {
  background-color: #f8d7da;
  color: #721c24;
  font-weight: bold;
}

.compact-product-stock.very-low-stock {
  background-color: #dc3545;
  color: white;
  font-weight: bold;
  animation: pulse 1.5s infinite;
}

.compact-product-stock.out-stock {
  background-color: #6c757d;
  color: white;
  font-weight: bold;
}

.compact-product-card.out-of-stock::after {
  content: "OUT OF STOCK";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(220, 53, 69, 0.9);
  color: white;
  padding: 5px 10px;
  border-radius: 4px;
  font-weight: bold;
  font-size: 12px;
  z-index: 1;
}

@keyframes pulse {
  0% { opacity: 1; }
  50% { opacity: 0.7; }
  100% { opacity: 1; }
}

/* Order display stock styles */
.order-item-stock {
  font-size: 11px;
  color: #6c757d;
  margin-left: 8px;
}

.order-item-info {
  display: flex;
  flex-direction: column;
}

.order-item-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}
`;

// Add the CSS to the document
const styleSheet = document.createElement("style");
styleSheet.textContent = stockStyles;
document.head.appendChild(styleSheet);

/* ===================== INIT ===================== */
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  renderOrder();
  // Initialize with GCash selected by default
  selectPaymentMethod('GCash');
});

/* ===================== UTILITY FUNCTIONS ===================== */
function getStockStatus(product) {
  if (product.stock <= 0) return { text: 'Out of Stock', class: 'out-stock' };
  if (product.stock <= 10) return { text: `${product.stock} left`, class: 'low-stock' };
  if (product.stock <= 30) return { text: `${product.stock} available`, class: 'medium-stock' };
  return { text: `${product.stock} in stock`, class: 'high-stock' };
}

function checkStockBeforeAdding(productName, quantityToAdd = 1) {
  const product = productCatalog.find(p => p.name === productName);
  if (!product) return false;
  
  const existingOrderItem = currentOrder.find(i => i.name === productName);
  const currentOrderQuantity = existingOrderItem ? existingOrderItem.quantity : 0;
  
  return currentOrderQuantity + quantityToAdd <= product.stock;
}