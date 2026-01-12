// ==================== UTILITY FUNCTIONS ====================
function escapeHTML(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function sanitizeInput(input) {
  return input.toString().replace(/[&<>"'`]/g, function(match) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;',
      '`': '&#x60;'
    }[match];
  });
}

function validateProduct(data) {
  const errors = [];
  
  if (!data.name || data.name.trim().length < 2) {
    errors.push('Product name must be at least 2 characters');
  }
  
  if (!data.price || data.price <= 0) {
    errors.push('Price must be greater than 0');
  }
  
  if (!data.category) {
    errors.push('Category is required');
  }
  
  if (data.stock < 0 || isNaN(data.stock)) {
    errors.push('Stock must be a positive number');
  }
  
  return errors;
}

// ==================== GLOBAL VARIABLES ====================
let products = [];
let editingProductId = null;
let searchTimeout = null;

// ==================== UI UTILITIES ====================
function showLoading(show = true) {
  const overlay = document.getElementById('loadingOverlay');
  if (overlay) {
    overlay.classList.toggle('active', show);
  }
}

function showToast(message, type = 'success', duration = 3000) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  toast.setAttribute('role', 'alert');
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ==================== PRODUCT MANAGEMENT ====================
function showAddProductModal() {
  editingProductId = null;
  document.getElementById('productForm').reset();
  document.querySelector('.modal-header h3').textContent = 'Add New Product';
  document.getElementById('submitBtn').textContent = 'Save Product';
  productModal.classList.add('active');
}

function showEditProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) {
    showToast('Product not found', 'error');
    return;
  }
  
  editingProductId = productId;
  document.getElementById('productName').value = escapeHTML(product.name);
  document.getElementById('productPrice').value = product.price;
  document.getElementById('productCategory').value = product.category;
  document.getElementById('productDescription').value = escapeHTML(product.description || '');
  document.getElementById('productStock').value = product.stock;
  document.getElementById('productSold').value = product.sold || 0;
  document.getElementById('productImage').value = product.image || '';
  
  document.querySelector('.modal-header h3').textContent = 'Edit Product';
  document.getElementById('submitBtn').textContent = 'Update Product';
  productModal.classList.add('active');
}

function closeProductModal() {
  productModal.classList.remove('active');
  editingProductId = null;
}

function saveProduct(event) {
  event.preventDefault();
  
  const productData = {
    name: document.getElementById('productName').value.trim(),
    price: parseFloat(document.getElementById('productPrice').value),
    category: document.getElementById('productCategory').value,
    description: document.getElementById('productDescription').value.trim(),
    stock: parseInt(document.getElementById('productStock').value),
    sold: parseInt(document.getElementById('productSold').value) || 0,
    image: document.getElementById('productImage').value.trim()
  };
  
  // Validate data
  const errors = validateProduct(productData);
  if (errors.length > 0) {
    showToast(errors[0], 'error');
    return;
  }
  
  showLoading(true);
  
  setTimeout(() => {
    try {
      const product = {
        id: editingProductId || Date.now().toString(),
        ...productData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      if (!product.image) {
        product.image = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIGZpbGw9IiNGMEYwRjAiLz48cGF0aCBkPSJNNzUgNzVMMTI1IDEyNUwxMjUgNzVMNzUgMTI1WiIgZmlsbD0iI0NDQyIvPjxjaXJjbGUgY3g9IjEwMCIgY3k9IjYwIiByPSIxNSIgZmlsbD0iI0NDQyIvPjwvc3ZnPg==';
      }
      
      if (editingProductId) {
        const index = products.findIndex(p => p.id === editingProductId);
        if (index !== -1) {
          products[index] = product;
          showToast('Product updated successfully!', 'success');
        }
      } else {
        products.push(product);
        showToast('Product added successfully!', 'success');
      }
      
      localStorage.setItem('cafe_products', JSON.stringify(products));
      localStorage.setItem('cafe_last_update', new Date().toISOString());
      
      closeProductModal();
      loadProducts();
      updateDashboardStats();
      updateInventory();
      updateTopSelling();
      
    } catch (error) {
      showToast('Error saving product: ' + error.message, 'error');
      console.error('Save error:', error);
    } finally {
      showLoading(false);
    }
  }, 500);
}

function deleteProduct(productId) {
  if (!confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
    return;
  }
  
  showLoading(true);
  
  setTimeout(() => {
    try {
      const originalLength = products.length;
      products = products.filter(p => p.id !== productId);
      
      if (products.length < originalLength) {
        localStorage.setItem('cafe_products', JSON.stringify(products));
        showToast('Product deleted successfully!', 'success');
        loadProducts();
        updateDashboardStats();
        updateInventory();
        updateTopSelling();
      } else {
        showToast('Product not found', 'error');
      }
    } catch (error) {
      showToast('Error deleting product', 'error');
      console.error('Delete error:', error);
    } finally {
      showLoading(false);
    }
  }, 300);
}

function viewProductDetails(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  const details = `
    Product: ${escapeHTML(product.name)}
    Price: ₱${product.price.toFixed(2)}
    Category: ${product.category}
    Stock: ${product.stock}
    Sold: ${product.sold || 0}
    Revenue: ₱${((product.price || 0) * (product.sold || 0)).toFixed(2)}
    Added: ${new Date(product.createdAt).toLocaleDateString()}
  `;
  
  alert(details);
}

// ==================== DATA LOADING ====================
function loadProducts() {
  const menuContainer = document.getElementById('menuContainer');
  if (!menuContainer) return;
  
  try {
    const savedProducts = localStorage.getItem('cafe_products');
    if (savedProducts) {
      products = JSON.parse(savedProducts);
    }
  } catch (error) {
    console.error('Error loading products:', error);
    products = [];
  }
  
  if (products.length === 0) {
    menuContainer.innerHTML = '<p class="no-products">No products found. Add your first product!</p>';
    return;
  }

}

function updateDashboardStats() {
  document.getElementById('totalProducts').textContent = products.length;
  
  const totalRevenue = products.reduce((sum, product) => {
    return sum + (product.price * (product.sold || 0));
  }, 0);
  document.getElementById('totalRevenue').textContent = totalRevenue.toFixed(2);
  
  document.getElementById('totalOrders').textContent = 
    products.reduce((sum, p) => sum + (p.sold || 0), 0);
  document.getElementById('totalCustomers').textContent = 
    Math.floor(Math.random() * 100) + 50;
}

function updateInventory() {
  const inventoryBody = document.getElementById('inventoryBody');
  if (!inventoryBody) return;
  
  if (products.length === 0) {
    inventoryBody.innerHTML = '<tr><td colspan="3" style="text-align: center;">No inventory items</td></tr>';
    return;
  }
  
  // Get low stock items (less than 5)
  const inventoryItems = products.map(product => {
    let status = 'sufficient';
    if (product.stock === 0) status = 'out';
    else if (product.stock < 3) status = 'restock';
    else if (product.stock < 5) status = 'low';
    
    return {
      item: escapeHTML(product.name),
      stock: `${product.stock} pcs`,
      status: status
    };
  }).slice(0, 5); // Show only top 5
  
  inventoryBody.innerHTML = inventoryItems.map(item => `
    <tr onclick="alert('Inventory details for: ${item.item}')">
      <td>${item.item}</td>
      <td>${item.stock}</td>
      <td><span class="status ${item.status}">${getStatusText(item.status)}</span></td>
    </tr>
  `).join('');
}

function updateOrders() {
  const ordersBody = document.getElementById('ordersBody');
  if (!ordersBody) return;
  
  const recentOrders = [
    { id: '000052', time: '11:20 AM', customer: 'Mark V.', total: 532 },
    { id: '000051', time: '11:10 AM', customer: 'Anna S.', total: 346 },
    { id: '000048', time: '07:52 AM', customer: 'Ellen G.', total: 188 },
    { id: '000047', time: '09:03 AM', customer: 'Ellen E.', total: 245 },
    { id: '000046', time: '03:55 AM', customer: 'Ellen G.', total: 189 }
  ];
  
  ordersBody.innerHTML = recentOrders.map(order => `
    <tr onclick="viewOrderDetails('${order.id}')">
      <td>${order.id}</td>
      <td>${order.time}</td>
      <td>${order.customer}</td>
      <td>₱${order.total}</td>
    </tr>
  `).join('');
}

function updateTopSelling() {
  const topSellingBody = document.getElementById('topSellingBody');
  if (!topSellingBody) return;
  
  if (products.length === 0) {
    topSellingBody.innerHTML = '<tr><td colspan="3" style="text-align: center;">No sales data</td></tr>';
    return;
  }
  
  const topProducts = [...products]
    .sort((a, b) => (b.sold || 0) - (a.sold || 0))
    .slice(0, 3)
    .map(product => {
      let status = 'sufficient';
      if (product.stock === 0) status = 'out';
      else if (product.stock < 3) status = 'restock';
      
      return {
        name: escapeHTML(product.name),
        sold: product.sold || 0,
        status: status
      };
    });
  
  topSellingBody.innerHTML = topProducts.map(product => `
    <tr onclick="alert('Sales details for: ${product.name}')">
      <td>${product.name}</td>
      <td>${product.sold}</td>
      <td><span class="status ${product.status}">${getStatusText(product.status)}</span></td>
    </tr>
  `).join('');
}

function getStatusText(status) {
  const statusMap = {
    sufficient: "Sufficient",
    low: "Low Stock",
    restock: "Need Restock",
    out: "Out of Stock"
  };
  return statusMap[status] || status;
}

// ==================== INVENTORY MANAGEMENT ====================
function loadInventorySection() {
  if (products.length === 0) {
    document.getElementById('inventoryGrid').innerHTML = '<p class="no-products">No inventory items found.</p>';
    return;
  }
  
  // Update summary cards
  const totalItems = products.length;
  const lowStock = products.filter(p => p.stock < 5 && p.stock > 0).length;
  const outOfStock = products.filter(p => p.stock === 0).length;
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
  
  document.getElementById('totalInventoryItems').textContent = totalItems;
  document.getElementById('lowStockCount').textContent = lowStock;
  document.getElementById('outOfStockCount').textContent = outOfStock;
  document.getElementById('inventoryValue').textContent = `₱${totalValue.toFixed(2)}`;
  
  // Load inventory items
  filterInventory();
}

function filterInventory() {
  const statusFilter = document.getElementById('statusFilter').value;
  const categoryFilter = document.getElementById('categoryFilter').value;
  
  let filteredProducts = [...products];
  
  // Filter by status
  if (statusFilter !== 'all') {
    filteredProducts = filteredProducts.filter(product => {
      let status = 'sufficient';
      if (product.stock === 0) status = 'out';
      else if (product.stock < 3) status = 'critical';
      else if (product.stock < 5) status = 'low';
      
      return status === statusFilter;
    });
  }
  
  // Filter by category
  if (categoryFilter !== 'all') {
    filteredProducts = filteredProducts.filter(product => product.category === categoryFilter);
  }
  
  displayInventoryItems(filteredProducts);
}


// In the updateUserStats() function, update it to this:
function updateUserStats() {
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.isActive).length;
  
  // Update only in settings section
  const totalUsersEl = document.getElementById('totalUsersCount');
  const activeUsersEl = document.getElementById('activeUsersCount');
  const staffUsersEl = document.getElementById('staffUsersCount'); // Add this line
  
  if (totalUsersEl) totalUsersEl.textContent = totalUsers;
  if (activeUsersEl) activeUsersEl.textContent = activeUsers;
  if (staffUsersEl) staffUsersEl.textContent = totalUsers; // Staff Accounts = Total Staff
}

// In the displayUsers() function, remove the role column:
function displayUsers() {
  const usersTableBody = document.getElementById('usersTableBody');
  if (!usersTableBody) return;
  
  if (users.length === 0) {
    usersTableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 20px;">
          No staff found. Add your first staff!
        </td>
      </tr>
    `;
    return;
  }
  
  usersTableBody.innerHTML = users.map(user => `
    <tr>
      <td>${escapeHTML(user.username)}</td>
      <td>${user.isActive ? '<span class="status active">Active</span>' : '<span class="status inactive">Inactive</span>'}</td>
      <td>${user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}</td>
      <td>${new Date(user.createdAt).toLocaleDateString()}</td>
      <td class="action-buttons">
        <button class="btn-small" onclick="resetUserPassword('${user.id}')" title="Reset Password">
          <i class="fas fa-key"></i>
        </button>
        <button class="btn-small edit" onclick="editUser('${user.id}')" title="Edit Staff">
          <i class="fas fa-edit"></i>
        </button>
        <button class="btn-small ${user.isActive ? 'deactivate' : 'activate'}" 
                onclick="${user.isActive ? 'deactivateUser' : 'activateUser'}('${user.id}')"
                title="${user.isActive ? 'Deactivate' : 'Activate'}">
          <i class="fas fa-${user.isActive ? 'user-slash' : 'user-check'}"></i>
        </button>
        <button class="btn-small delete" onclick="deleteUser('${user.id}')" title="Delete Staff">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    </tr>
  `).join('');
}

function loadUsers() {
  try {
    const savedUsers = localStorage.getItem('cafe_users');
    if (savedUsers) {
      users = JSON.parse(savedUsers);
    }
    
    // If no users, create default admin
    if (users.length === 0) {
      const defaultAdmin = {
        id: 'admin_001',
        username: 'admin',
        role: 'admin',
        createdAt: new Date().toISOString(),
        lastLogin: null,
        isActive: true
      };
      users.push(defaultAdmin);
      localStorage.setItem('cafe_users', JSON.stringify(users));
    }
  } catch (error) {
    console.error('Error loading users:', error);
    users = [];
  }
}

function updateUserStats() {
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.isActive).length;
  const inactiveUsers = totalUsers - activeUsers;
  
  const totalUsersEl = document.getElementById('totalUsersCount');
  const activeUsersEl = document.getElementById('activeUsersCount');
  const inactiveUsersEl = document.getElementById('inactiveUsersCount');
  
  if (totalUsersEl) totalUsersEl.textContent = totalUsers;
  if (activeUsersEl) activeUsersEl.textContent = activeUsers;
  if (inactiveUsersEl) inactiveUsersEl.textContent = inactiveUsers;
}

function loadSystemSettings() {
  // Load system settings from localStorage or use defaults
  const systemSettings = JSON.parse(localStorage.getItem('cafe_system_settings') || '{}');
  
  const defaults = {
    businessName: "G'ray Countryside Cafe",
    businessAddress: "JD Building, Crossing, Norzagaray, Bulacan",
    businessContact: "0997-4600154",
    taxRate: 10,
    currency: "₱",
    businessHours: "8:00 AM - 10:00 PM",
    autoLogoutMinutes: 30,
    receiptFooter: "Thank you for your order! Please come again.",
    lowStockThreshold: 5,
    criticalStockThreshold: 2
  };
  
  const settings = { ...defaults, ...systemSettings };
  
  // Display current settings
  document.getElementById('businessName').value = settings.businessName;
  document.getElementById('businessAddress').value = settings.businessAddress;
  document.getElementById('businessContact').value = settings.businessContact;
  document.getElementById('taxRate').value = settings.taxRate;
  document.getElementById('currency').value = settings.currency;
  document.getElementById('businessHours').value = settings.businessHours;
  document.getElementById('autoLogout').value = settings.autoLogoutMinutes;
  document.getElementById('receiptFooter').value = settings.receiptFooter;
  document.getElementById('lowStockThreshold').value = settings.lowStockThreshold;
  document.getElementById('criticalStockThreshold').value = settings.criticalStockThreshold;
}

function displayUsers() {
  const usersTableBody = document.getElementById('usersTableBody');
  if (!usersTableBody) return;
  
  if (users.length === 0) {
    usersTableBody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 20px;">
          No users found. Add your first user!
        </td>
      </tr>
    `;
    return;
  }
  
  usersTableBody.innerHTML = users.map(user => `
    <tr>
      <td>${escapeHTML(user.username)}</td>
      <td><span class="badge ${user.role === 'admin' ? 'badge-admin' : 'badge-staff'}">${user.role}</span></td>
      <td>${user.isActive ? '<span class="status active">Active</span>' : '<span class="status inactive">Inactive</span>'}</td>
      <td>${user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}</td>
      <td>${new Date(user.createdAt).toLocaleDateString()}</td>
      <td class="action-buttons">
        <button class="btn-small" onclick="resetUserPassword('${user.id}')" title="Reset Password">
          <i class="fas fa-key"></i>
        </button>
        <button class="btn-small edit" onclick="editUser('${user.id}')" title="Edit User">
          <i class="fas fa-edit"></i>
        </button>
        <button class="btn-small ${user.isActive ? 'deactivate' : 'activate'}" 
                onclick="${user.isActive ? 'deactivateUser' : 'activateUser'}('${user.id}')"
                title="${user.isActive ? 'Deactivate' : 'Activate'}">
          <i class="fas fa-${user.isActive ? 'user-slash' : 'user-check'}"></i>
        </button>
        <button class="btn-small delete" onclick="deleteUser('${user.id}')" title="Delete User">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    </tr>
  `).join('');
}

function showAddUserModal() {
  editingUserId = null;
  document.getElementById('userForm').reset();
  document.getElementById('userPassword').removeAttribute('disabled');
  document.getElementById('userPassword').required = true;
  document.getElementById('userFormTitle').textContent = 'Add New User';
  document.getElementById('userSubmitBtn').textContent = 'Save User';
  document.getElementById('addUserModal').classList.add('active');
}

function showEditUserModal(userId) {
  const user = users.find(u => u.id === userId);
  if (!user) {
    showToast('User not found', 'error');
    return;
  }
  
  editingUserId = userId;
  document.getElementById('userUsername').value = escapeHTML(user.username);
  document.getElementById('userRole').value = user.role;
  document.getElementById('userPassword').value = '';
  document.getElementById('userPassword').setAttribute('disabled', 'true');
  document.getElementById('userPassword').removeAttribute('required');
  document.getElementById('userFormTitle').textContent = 'Edit User';
  document.getElementById('userSubmitBtn').textContent = 'Update User';
  document.getElementById('addUserModal').classList.add('active');
}

function updateUserStats() {
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.isActive).length;
  const inactiveUsers = totalUsers - activeUsers;
  
  const totalUsersEl = document.getElementById('totalUsersCount');
  const activeUsersEl = document.getElementById('activeUsersCount');
  const inactiveUsersEl = document.getElementById('inactiveUsersCount');
  
  if (totalUsersEl) totalUsersEl.textContent = totalUsers;
  if (activeUsersEl) activeUsersEl.textContent = activeUsers;
  if (inactiveUsersEl) inactiveUsersEl.textContent = inactiveUsers;
}

function closeUserModal() {
  document.getElementById('addUserModal').classList.remove('active');
  editingUserId = null;
}

function saveUser(event) {
  event.preventDefault();
  
  const userData = {
    username: document.getElementById('userUsername').value.trim(),
    role: document.getElementById('userRole').value,
    password: document.getElementById('userPassword').value
  };
  
  // Validation
  if (!userData.username || userData.username.length < 3) {
    showToast('Username must be at least 3 characters', 'error');
    return;
  }
  
  if (!userData.role) {
    showToast('Please select a role', 'error');
    return;
  }
  
  // Check if username already exists (for new users only)
  if (!editingUserId) {
    const existingUser = users.find(u => u.username.toLowerCase() === userData.username.toLowerCase());
    if (existingUser) {
      showToast('Username already exists', 'error');
      return;
    }
    
    if (!userData.password || userData.password.length < 6) {
      showToast('Password must be at least 6 characters', 'error');
      return;
    }
  }
  
  showLoading(true);
  
  setTimeout(() => {
    try {
      if (editingUserId) {
        // Update existing user
        const index = users.findIndex(u => u.id === editingUserId);
        if (index !== -1) {
          users[index].username = userData.username;
          users[index].role = userData.role;
          users[index].updatedAt = new Date().toISOString();
          
          // Only update password if provided
          if (userData.password) {
            users[index].password = userData.password; // In real app, hash this!
          }
        }
        showToast('User updated successfully!', 'success');
      } else {
        // Add new user
        const newUser = {
          id: 'user_' + Date.now().toString(),
          username: userData.username,
          role: userData.role,
          password: userData.password, // In real app, hash this!
          createdAt: new Date().toISOString(),
          lastLogin: null,
          isActive: true
        };
        users.push(newUser);
        showToast('User added successfully!', 'success');
      }
      
      localStorage.setItem('cafe_users', JSON.stringify(users));
      
      closeUserModal();
      loadSettingsSection();
      
    } catch (error) {
      showToast('Error saving user: ' + error.message, 'error');
      console.error('Save user error:', error);
    } finally {
      showLoading(false);
    }
  }, 500);
}

function editUser(userId) {
  showEditUserModal(userId);
}

function deleteUser(userId) {
  const user = users.find(u => u.id === userId);
  if (!user) return;
  
  if (user.username === 'admin') {
    showToast('Cannot delete the main admin account', 'error');
    return;
  }
  
  if (!confirm(`Are you sure you want to delete user "${user.username}"? This action cannot be undone.`)) {
    return;
  }
  
  showLoading(true);
  
  setTimeout(() => {
    try {
      users = users.filter(u => u.id !== userId);
      localStorage.setItem('cafe_users', JSON.stringify(users));
      
      showToast('User deleted successfully!', 'success');
      loadSettingsSection();
      
    } catch (error) {
      showToast('Error deleting user', 'error');
      console.error('Delete user error:', error);
    } finally {
      showLoading(false);
    }
  }, 300);
}

function activateUser(userId) {
  const user = users.find(u => u.id === userId);
  if (!user) return;
  
  user.isActive = true;
  user.updatedAt = new Date().toISOString();
  localStorage.setItem('cafe_users', JSON.stringify(users));
  
  showToast(`User "${user.username}" activated`, 'success');
  loadSettingsSection();
}

function deactivateUser(userId) {
  const user = users.find(u => u.id === userId);
  if (!user) return;
  
  if (user.username === 'admin') {
    showToast('Cannot deactivate the main admin account', 'error');
    return;
  }
  
  user.isActive = false;
  user.updatedAt = new Date().toISOString();
  localStorage.setItem('cafe_users', JSON.stringify(users));
  
  showToast(`User "${user.username}" deactivated`, 'warning');
  loadSettingsSection();
}

function resetUserPassword(userId) {
  const user = users.find(u => u.id === userId);
  if (!user) return;
  
  const newPassword = prompt(`Enter new password for user "${user.username}":`);
  if (!newPassword || newPassword.length < 6) {
    showToast('Password must be at least 6 characters', 'error');
    return;
  }
  
  user.password = newPassword; // In real app, hash this!
  user.updatedAt = new Date().toISOString();
  localStorage.setItem('cafe_users', JSON.stringify(users));
  
  showToast(`Password reset for user "${user.username}"`, 'success');
}

function saveSystemSettings(event) {
  event.preventDefault();
  
  const systemSettings = {
    businessName: document.getElementById('businessName').value.trim(),
    businessAddress: document.getElementById('businessAddress').value.trim(),
    businessContact: document.getElementById('businessContact').value.trim(),
    taxRate: parseFloat(document.getElementById('taxRate').value),
    currency: document.getElementById('currency').value.trim(),
    businessHours: document.getElementById('businessHours').value.trim(),
    autoLogoutMinutes: parseInt(document.getElementById('autoLogout').value),
    receiptFooter: document.getElementById('receiptFooter').value.trim(),
    lowStockThreshold: parseInt(document.getElementById('lowStockThreshold').value),
    criticalStockThreshold: parseInt(document.getElementById('criticalStockThreshold').value),
    updatedAt: new Date().toISOString()
  };
  
  // Validation
  if (!systemSettings.businessName) {
    showToast('Business name is required', 'error');
    return;
  }
  
  if (systemSettings.taxRate < 0 || systemSettings.taxRate > 100) {
    showToast('Tax rate must be between 0 and 100', 'error');
    return;
  }
  
  if (systemSettings.lowStockThreshold <= systemSettings.criticalStockThreshold) {
    showToast('Low stock threshold must be greater than critical threshold', 'error');
    return;
  }
  
  showLoading(true);
  
  setTimeout(() => {
    try {
      localStorage.setItem('cafe_system_settings', JSON.stringify(systemSettings));
      
      // Update current settings in session
      loadSystemSettings();
      
      showToast('System settings saved successfully!', 'success');
      
      // Apply settings to POS system
      applySystemSettings();
      
    } catch (error) {
      showToast('Error saving settings: ' + error.message, 'error');
      console.error('Save settings error:', error);
    } finally {
      showLoading(false);
    }
  }, 500);
}

function applySystemSettings() {
  // Apply system settings to POS system
  const settings = JSON.parse(localStorage.getItem('cafe_system_settings') || '{}');
  
  // Update tax rate in POS
  const taxRate = settings.taxRate || 10;
  console.log('Applying tax rate:', taxRate + '%');
  
  // Update business info for receipts
  console.log('Business settings updated:', settings.businessName);
  
  // Refresh POS display if it's open
  if (typeof renderOrder === 'function') {
    renderOrder();
  }
}

function exportUsers() {
  const userData = users.map(user => ({
    Username: user.username,
    Role: user.role,
    Status: user.isActive ? 'Active' : 'Inactive',
    'Last Login': user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never',
    'Created Date': new Date(user.createdAt).toLocaleDateString()
  }));
  
  const csvContent = [
    ['Username', 'Role', 'Status', 'Last Login', 'Created Date'],
    ...userData.map(item => Object.values(item))
  ].map(row => row.join(',')).join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `users_${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  showToast('Users exported to CSV', 'success');
}

function backupData() {
  const backup = {
    timestamp: new Date().toISOString(),
    products: JSON.parse(localStorage.getItem('cafe_products') || '[]'),
    users: JSON.parse(localStorage.getItem('cafe_users') || '[]'),
    settings: JSON.parse(localStorage.getItem('cafe_system_settings') || '{}'),
    orders: JSON.parse(localStorage.getItem('cafe_orders') || '[]')
  };
  
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `backup_${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  showToast('Backup created successfully!', 'success');
}

function restoreData() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  
  input.onchange = function(event) {
    const file = event.target.files[0];
    const reader = new FileReader();
    
    reader.onload = function(e) {
      try {
        const backup = JSON.parse(e.target.result);
        
        if (!confirm('This will overwrite all current data. Are you sure?')) {
          return;
        }
        
        localStorage.setItem('cafe_products', JSON.stringify(backup.products || []));
        localStorage.setItem('cafe_users', JSON.stringify(backup.users || []));
        localStorage.setItem('cafe_system_settings', JSON.stringify(backup.settings || {}));
        localStorage.setItem('cafe_orders', JSON.stringify(backup.orders || []));
        
        // Reload all data
        loadProducts();
        loadUsers();
        loadSystemSettings();
        loadSettingsSection();
        
        showToast('Data restored successfully!', 'success');
        
      } catch (error) {
        showToast('Invalid backup file', 'error');
        console.error('Restore error:', error);
      }
    };
    
    reader.readAsText(file);
  };
  
  input.click();
}

function clearAllData() {
  if (!confirm('WARNING: This will delete ALL data including products, users, and settings. This action cannot be undone!')) {
    return;
  }
  
  if (!confirm('Are you absolutely sure? Type "DELETE ALL" to confirm:')) {
    return;
  }
  
  const confirmation = prompt('Type "DELETE ALL" to confirm:');
  if (confirmation !== 'DELETE ALL') {
    showToast('Cancelled', 'info');
    return;
  }
  
  showLoading(true);
  
  setTimeout(() => {
    try {
      // Clear all data
      localStorage.clear();
      
      // Reset to defaults
      loadProducts(); // Will create sample data
      loadUsers(); // Will create default admin
      loadSystemSettings(); // Will load defaults
      
      showToast('All data cleared successfully!', 'success');
      setTimeout(() => {
        location.reload(); // Reload the page
      }, 1500);
      
    } catch (error) {
      showToast('Error clearing data', 'error');
      console.error('Clear data error:', error);
    } finally {
      showLoading(false);
    }
  }, 1000);
}

// Update the showSection function to include settings
function showSection(sectionId) {
  document.querySelectorAll('.section-content').forEach(section => {
    section.classList.remove('active-section');
  });
  
  document.querySelectorAll('.dashboard-menu a').forEach(link => {
    link.classList.remove('active');
  });
  
  const activeSection = document.getElementById(sectionId + 'Section');
  const activeLink = document.querySelector(`.dashboard-menu a[onclick*="${sectionId}"]`);
  
  if (activeSection) {
    activeSection.classList.add('active-section');
  }
  
  if (activeLink) {
    activeLink.classList.add('active');
  }
  
  switch(sectionId) {
    case 'dashboard':
      updateDashboardStats();
      updateInventory();
      updateOrders();
      updateTopSelling();
      break;
    case 'inventory':
      loadInventorySection();
      break;
    case 'menu':
      loadProducts();
      break;
    case 'settings':
      loadSettingsSection();
      break;
  }
}

function searchInventory(query) {
  const searchTerm = query.toLowerCase().trim();
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm) ||
    product.description?.toLowerCase().includes(searchTerm)
  );
  
  displayInventoryItems(filteredProducts);
}

function displayInventoryItems(items) {
  const inventoryGrid = document.getElementById('inventoryGrid');
  
  if (items.length === 0) {
    inventoryGrid.innerHTML = '<p class="no-products">No items match your filters.</p>';
    return;
  }
  
  inventoryGrid.innerHTML = items.map(product => {
    // Determine status
    let status = 'sufficient';
    let statusClass = '';
    let statusText = 'Sufficient';
    
    if (product.stock === 0) {
      status = 'out';
      statusClass = 'out-of-stock';
      statusText = 'Out of Stock';
    } else if (product.stock < 3) {
      status = 'critical';
      statusClass = 'low-stock';
      statusText = 'Critical';
    } else if (product.stock < 5) {
      status = 'low';
      statusClass = 'low-stock';
      statusText = 'Low Stock';
    }
    
    // Calculate value
    const itemValue = product.price * product.stock;
    
    return `
      <div class="inventory-item ${statusClass}" onclick="showRestockModal('${product.id}')">
        <div class="inventory-header">
          <div class="inventory-name">${escapeHTML(product.name)}</div>
          <div class="inventory-status status-${status}">${statusText}</div>
        </div>
        
        <div class="inventory-details">
          <div class="detail-item">
            <span class="detail-label">Category</span>
            <span class="detail-value">${product.category}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Current Stock</span>
            <span class="detail-value">${product.stock} units</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Price</span>
            <span class="detail-value">₱${product.price.toFixed(2)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Item Value</span>
            <span class="detail-value">₱${itemValue.toFixed(2)}</span>
          </div>
        </div>
        
        <div class="inventory-actions">
          <button class="btn-small edit" onclick="event.stopPropagation(); showEditProductModal('${product.id}')">
            <i class="fas fa-edit"></i> Edit
          </button>
          <button class="btn-small" onclick="event.stopPropagation(); adjustStock('${product.id}', 10)">
            <i class="fas fa-plus"></i> Add 10
          </button>
          <button class="btn-small delete" onclick="event.stopPropagation(); setZeroStock('${product.id}')">
            <i class="fas fa-times"></i> Set Zero
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function showRestockModal(productId = null) {
  const modal = document.getElementById('restockModal');
  const content = document.getElementById('restockContent');
  
  if (productId) {
    // Restock specific product
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    content.innerHTML = `
      <h4>Restock: ${escapeHTML(product.name)}</h4>
      <div class="form-group">
        <label>Current Stock: ${product.stock} units</label>
        <input type="number" id="restockQuantity" min="1" max="1000" value="10" placeholder="Quantity to add">
      </div>
      <div class="form-group">
        <label>New Total Stock: <span id="newTotal">${product.stock + 10}</span> units</label>
      </div>
      <div class="form-actions">
        <button class="btn-secondary" onclick="closeRestockModal()">Cancel</button>
        <button class="btn-primary" onclick="restockProduct('${productId}', document.getElementById('restockQuantity').value)">
          Confirm Restock
        </button>
      </div>
    `;
    
    // Update new total when quantity changes
    document.getElementById('restockQuantity').addEventListener('input', function(e) {
      const quantity = parseInt(e.target.value) || 0;
      document.getElementById('newTotal').textContent = product.stock + quantity;
    });
  } else {
    // Bulk restock
    content.innerHTML = `
      <h4>Bulk Restock</h4>
      <p>Select products to restock:</p>
      <div style="max-height: 300px; overflow-y: auto;">
        ${products.map(product => `
          <div class="restock-item">
            <label style="display: flex; align-items: center; gap: 10px; margin: 10px 0;">
              <input type="checkbox" value="${product.id}" ${product.stock < 5 ? 'checked' : ''}>
              <span>${escapeHTML(product.name)} (Current: ${product.stock})</span>
            </label>
            <input type="number" id="qty_${product.id}" min="1" max="100" value="10" style="width: 80px; margin-left: 30px;" 
                   ${product.stock < 5 ? '' : 'disabled'}>
          </div>
        `).join('')}
      </div>
      <div class="form-actions">
        <button class="btn-secondary" onclick="closeRestockModal()">Cancel</button>
        <button class="btn-primary" onclick="bulkRestock()">
          Restock Selected
        </button>
      </div>
    `;
    
    // Enable/disable quantity inputs based on checkbox
    content.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
      checkbox.addEventListener('change', function() {
        const qtyInput = document.getElementById(`qty_${this.value}`);
        qtyInput.disabled = !this.checked;
      });
    });
  }
  
  modal.classList.add('active');
}

function closeRestockModal() {
  document.getElementById('restockModal').classList.remove('active');
}

function restockProduct(productId, quantity) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  const qty = parseInt(quantity);
  if (isNaN(qty) || qty <= 0) {
    showToast('Please enter a valid quantity', 'error');
    return;
  }
  
  product.stock += qty;
  product.updatedAt = new Date().toISOString();
  
  localStorage.setItem('cafe_products', JSON.stringify(products));
  showToast(`Added ${qty} units to ${product.name}`, 'success');
  
  closeRestockModal();
  loadInventorySection();
  updateInventory();
  loadProducts();
}

function bulkRestock() {
  const checkboxes = document.querySelectorAll('#restockContent input[type="checkbox"]:checked');
  let updatedCount = 0;
  
  checkboxes.forEach(checkbox => {
    const productId = checkbox.value;
    const qtyInput = document.getElementById(`qty_${productId}`);
    const qty = parseInt(qtyInput.value) || 0;
    
    if (qty > 0) {
      const product = products.find(p => p.id === productId);
      if (product) {
        product.stock += qty;
        product.updatedAt = new Date().toISOString();
        updatedCount++;
      }
    }
  });
  
  if (updatedCount > 0) {
    localStorage.setItem('cafe_products', JSON.stringify(products));
    showToast(`Restocked ${updatedCount} products`, 'success');
    
    closeRestockModal();
    loadInventorySection();
    updateInventory();
    loadProducts();
  } else {
    showToast('No products selected or invalid quantities', 'error');
  }
}

function adjustStock(productId, amount) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  product.stock += amount;
  if (product.stock < 0) product.stock = 0;
  
  product.updatedAt = new Date().toISOString();
  localStorage.setItem('cafe_products', JSON.stringify(products));
  
  showToast(`Stock adjusted by ${amount} for ${product.name}`, 'success');
  loadInventorySection();
  updateInventory();
  loadProducts();
}

function setZeroStock(productId) {
  if (!confirm('Set stock to zero? This will mark the item as out of stock.')) return;
  
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  product.stock = 0;
  product.updatedAt = new Date().toISOString();
  localStorage.setItem('cafe_products', JSON.stringify(products));
  
  showToast(`${product.name} marked as out of stock`, 'warning');
  loadInventorySection();
  updateInventory();
  loadProducts();
}

function exportInventory() {
  const inventoryData = products.map(product => ({
    name: product.name,
    category: product.category,
    price: product.price,
    stock: product.stock,
    sold: product.sold || 0,
    value: product.price * product.stock,
    status: product.stock === 0 ? 'Out of Stock' : product.stock < 5 ? 'Low Stock' : 'Sufficient'
  }));
  
  const csvContent = [
    ['Name', 'Category', 'Price', 'Stock', 'Sold', 'Value', 'Status'],
    ...inventoryData.map(item => [
      item.name,
      item.category,
      `₱${item.price.toFixed(2)}`,
      item.stock,
      item.sold,
      `₱${item.value.toFixed(2)}`,
      item.status
    ])
  ].map(row => row.join(',')).join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `inventory_${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  showToast('Inventory exported to CSV', 'success');
}

// ==================== SEARCH FUNCTIONALITY ====================
function debounceSearch(query) {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => searchFood(query), 300);
}

function searchFood(query) {
  const searchTerm = query.toLowerCase().trim();
  const productItems = document.querySelectorAll('.product-item');
  
  if (!searchTerm) {
    productItems.forEach(item => item.style.display = 'flex');
    return;
  }
  
  let found = false;
  productItems.forEach(item => {
    const name = item.querySelector('.product-name').textContent.toLowerCase();
    const category = item.querySelector('.product-category').textContent.toLowerCase();
    
    if (name.includes(searchTerm) || category.includes(searchTerm)) {
      item.style.display = 'flex';
      found = true;
    } else {
      item.style.display = 'none';
    }
  });
}

// ==================== SECTION MANAGEMENT ====================
function showSection(sectionId) {
  document.querySelectorAll('.section-content').forEach(section => {
    section.classList.remove('active-section');
  });
  
  document.querySelectorAll('.dashboard-menu a').forEach(link => {
    link.classList.remove('active');
  });
  
  const activeSection = document.getElementById(sectionId + 'Section');
  const activeLink = document.querySelector(`.dashboard-menu a[onclick*="${sectionId}"]`);
  
  if (activeSection) {
    activeSection.classList.add('active-section');
  }
  
  if (activeLink) {
    activeLink.classList.add('active');
  }
  
  switch(sectionId) {
    case 'dashboard':
      updateDashboardStats();
      updateInventory();
      updateOrders();
      updateTopSelling();
      break;
    case 'inventory':
      loadInventorySection();
      break;
    case 'menu':
      loadProducts();
      break;
  }
}

// ==================== EVENT HANDLERS ====================
function showDaySales(day) {
  const daySales = {
    monday: 1300,
    tuesday: 2000,
    wednesday: 1000,
    thursday: 1500,
    friday: 2500,
    saturday: 3000,
    sunday: 1700
  };
  
  alert(`Sales for ${day.charAt(0).toUpperCase() + day.slice(1)}:\n₱${daySales[day.toLowerCase()] || 0}\n\nClick OK to view detailed breakdown.`);
}

function viewAllOrders() {
  showToast('Opening all orders view...', 'info');
}

function viewOrderDetails(orderId) {
  alert(`Order Details for ${orderId}\n\nStatus: Completed\nPayment: Cash\nItems: 3 products\nClick OK to view receipt.`);
}

function handleLogout() {
  if (confirm('Are you sure you want to logout?')) {
    showLoading(true);
    setTimeout(() => {
      showToast('Logged out successfully!', 'success');
      showLoading(false);
      setTimeout(() => {
        alert('Redirecting to login page...');
      }, 1000);
    }, 1000);
  }
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
  // Initialize with sample data if empty
  try {
    const savedProducts = localStorage.getItem('cafe_products');
    if (!savedProducts || JSON.parse(savedProducts).length === 0) {
      const sampleProducts = [
        {
          id: '1',
          name: 'Korean Spicy Bulgogi',
          price: 120,
          category: 'food',
          description: 'Spicy Korean-style pork bulgogi with rice',
          stock: 15,
          sold: 45,
          image: '',
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-01-15T10:30:00Z'
        },
        {
          id: '2',
          name: 'Iced Coffee',
          price: 75,
          category: 'drinks',
          description: 'Cold brewed coffee with milk',
          stock: 30,
          sold: 28,
          image: '',
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-01-15T10:30:00Z'
        },
        {
          id: '3',
          name: 'French Fries',
          price: 65,
          category: 'snacks',
          description: 'Crispy golden fries with ketchup',
          stock: 2,
          sold: 32,
          image: '',
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-01-15T10:30:00Z'
        }
      ];
      localStorage.setItem('cafe_products', JSON.stringify(sampleProducts));
    }
  } catch (error) {
    console.error('Error initializing sample data:', error);
  }
  
  // Load initial data
  loadProducts();
  updateDashboardStats();
  updateInventory();
  updateOrders();
  updateTopSelling();
  
  // Add keyboard shortcuts
  document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
      e.preventDefault();
      showAddProductModal();
    }
    
    if (e.key === 'Escape') {
      closeProductModal();
      closeRestockModal();
    }
  });
  
  // Show welcome message
  setTimeout(() => {
    showToast('Welcome to Admin Dashboard!', 'info', 2000);
  }, 500);
});
