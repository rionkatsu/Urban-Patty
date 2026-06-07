// ========== DATA STORE ==========
// Menu Items
let menuItems = [
  { id: 1, name: "Classic Burger", price: 120, emoji: "🍔", category: "burger", cost: 50 },
  { id: 2, name: "Cheese Burger", price: 150, emoji: "🧀", category: "burger", cost: 65 },
  { id: 3, name: "Bacon Burger", price: 180, emoji: "🥓", category: "burger", cost: 80 },
  { id: 4, name: "Double Patty", price: 220, emoji: "🍔🍔", category: "burger", cost: 100 },
  { id: 5, name: "Mushroom Swiss", price: 190, emoji: "🍄", category: "burger", cost: 85 },
  { id: 6, name: "BBQ Burger", price: 200, emoji: "🍖", category: "burger", cost: 90 },
  { id: 7, name: "Hawaiian Burger", price: 210, emoji: "🍍", category: "burger", cost: 95 },
  { id: 8, name: "Jalapeño Burger", price: 195, emoji: "🌶️", category: "burger", cost: 85 },
  { id: 9, name: "Veggie Burger", price: 160, emoji: "🥬", category: "burger", cost: 70 },
  { id: 10, name: "Chicken Burger", price: 170, emoji: "🍗", category: "burger", cost: 75 },
  { id: 11, name: "Coca-Cola", price: 60, emoji: "🥤", category: "drink", cost: 20 },
  { id: 12, name: "Sprite", price: 60, emoji: "🥤", category: "drink", cost: 20 },
  { id: 13, name: "Iced Tea", price: 65, emoji: "🧊", category: "drink", cost: 22 },
  { id: 14, name: "Lemonade", price: 70, emoji: "🍋", category: "drink", cost: 25 },
  { id: 15, name: "Chocolate Shake", price: 120, emoji: "🍫", category: "drink", cost: 45 },
  { id: 16, name: "Strawberry Shake", price: 120, emoji: "🍓", category: "drink", cost: 45 },
  { id: 17, name: "Vanilla Shake", price: 110, emoji: "🍦", category: "drink", cost: 40 },
  { id: 18, name: "Mango Smoothie", price: 130, emoji: "🥭", category: "drink", cost: 50 },
  { id: 19, name: "Bottled Water", price: 30, emoji: "💧", category: "drink", cost: 10 },
  { id: 20, name: "Coffee", price: 80, emoji: "☕", category: "drink", cost: 25 },
  { id: 21, name: "French Fries", price: 80, emoji: "🍟", category: "side", cost: 30 },
  { id: 22, name: "Onion Rings", price: 90, emoji: "🧅", category: "side", cost: 35 },
  { id: 23, name: "Coleslaw", price: 60, emoji: "🥗", category: "side", cost: 20 },
  { id: 24, name: "Mozzarella Sticks", price: 110, emoji: "🧀", category: "side", cost: 45 },
  { id: 25, name: "Chicken Nuggets", price: 100, emoji: "🍗", category: "side", cost: 40 },
  { id: 26, name: "Garlic Bread", price: 70, emoji: "🍞", category: "side", cost: 25 }
];

// Orders
let orders = [];
let orderCounter = 1000;

// Staff
let staffMembers = [
  { id: 1, name: "John Doe", role: "Manager", email: "john@urbanpatty.com", phone: "09123456789", status: "Active", emoji: "👨‍💼" },
  { id: 2, name: "Jane Smith", role: "Chef", email: "jane@urbanpatty.com", phone: "09187654321", status: "Active", emoji: "👩‍🍳" },
  { id: 3, name: "Mike Johnson", role: "Cashier", email: "mike@urbanpatty.com", phone: "09111223344", status: "Active", emoji: "👨‍💻" }
];

// Inventory
let inventoryItems = [
  { id: 1, name: "Burger Buns", quantity: 200, unit: "pcs", minStock: 50, cost: 15 },
  { id: 2, name: "Beef Patties", quantity: 150, unit: "pcs", minStock: 30, cost: 40 },
  { id: 3, name: "Cheese Slices", quantity: 300, unit: "pcs", minStock: 50, cost: 10 },
  { id: 4, name: "Bacon Strips", quantity: 100, unit: "pcs", minStock: 20, cost: 25 },
  { id: 5, name: "Lettuce", quantity: 50, unit: "heads", minStock: 10, cost: 30 },
  { id: 6, name: "Tomatoes", quantity: 80, unit: "pcs", minStock: 15, cost: 8 },
  { id: 7, name: "Coca-Cola", quantity: 200, unit: "cans", minStock: 40, cost: 20 },
  { id: 8, name: "Cooking Oil", quantity: 30, unit: "liters", minStock: 5, cost: 100 }
];

// Bills
let bills = [
  { id: 1, description: "Electricity Bill", amount: 15000, date: "2024-01-15", category: "Utilities", status: "Paid" },
  { id: 2, description: "Water Bill", amount: 5000, date: "2024-01-15", category: "Utilities", status: "Paid" },
  { id: 3, description: "Meat Supplier", amount: 25000, date: "2024-01-20", category: "Supplies", status: "Paid" },
  { id: 4, description: "Rent", amount: 50000, date: "2024-02-01", category: "Rent", status: "Pending" }
];

// POS Cart
let posCart = [];
let currentPOSFilter = 'all';

// Staff authentication
let isStaffLoggedIn = false;
let currentStaffUser = null;

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
  
  // Close modals with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePayment();
      closeReceipt();
    }
  });
  
  // Close modals on overlay click
  document.getElementById('paymentModal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closePayment();
  });
  
  document.getElementById('receiptModal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeReceipt();
  });
});

function initializeApp() {
  updateDashboard();
  loadPOSMenu();
  loadOrdersList();
  loadMenuManagement();
  loadStaffList();
  loadInventory();
  loadBills();
  updateUserDisplay();
}

// ========== SIDEBAR TOGGLE ==========
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('open');
}

// ========== USER DISPLAY ==========
function updateUserDisplay() {
  const userBadge = document.getElementById('userBadge');
  if (isStaffLoggedIn && currentStaffUser) {
    userBadge.innerHTML = `
      <span>👤 ${currentStaffUser.username} (Staff)</span>
      <button type="button" onclick="staffLogout()" style="margin-left: 8px; padding: 4px 10px; background: #f44336; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 11px;">Logout</button>
    `;
  } else {
    userBadge.innerHTML = '<span>👤 Guest</span>';
  }
}

// ========== PAGE NAVIGATION ==========
function showPage(pageName) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  
  // Show selected page
  const page = document.getElementById(pageName + 'Page');
  if (page) {
    page.classList.add('active');
  }
  
  // Update nav active state
  document.querySelectorAll('.nav-item').forEach(nav => {
    nav.classList.remove('active');
    if (nav.getAttribute('data-page') === pageName) {
      nav.classList.add('active');
    }
  });
  
  // Refresh page content
  switch(pageName) {
    case 'dashboard': updateDashboard(); break;
    case 'pos': loadPOSMenu(); break;
    case 'orders': loadOrdersList(); break;
    case 'menu': loadMenuManagement(); break;
    case 'staff': loadStaffList(); break;
    case 'inventory': loadInventory(); break;
    case 'bills': loadBills(); break;
  }
  
  // Close sidebar on mobile
  if (window.innerWidth <= 768) {
    document.getElementById('sidebar').classList.remove('open');
  }
}

// ========== STAFF AUTHENTICATION ==========
function showStaffLogin() {
  document.getElementById('staffLoginSection').classList.remove('hidden');
}

function hideStaffLogin() {
  document.getElementById('staffLoginSection').classList.add('hidden');
}

function staffLogin() {
  const username = document.getElementById('staffUser').value.trim();
  const password = document.getElementById('staffPass').value.trim();
  
  if (!username || !password) {
    showToast('Please fill in all fields', 'error');
    return;
  }
  
  if (username === "admin" && password === "1234") {
    isStaffLoggedIn = true;
    currentStaffUser = { username: "admin", role: "Admin" };
    hideStaffLogin();
    updateUserDisplay();
    loadStaffList();
    showToast('Staff login successful!', 'success');
  } else {
    showToast('Invalid credentials', 'error');
  }
}

function staffLogout() {
  if (confirm('Logout from staff account?')) {
    isStaffLoggedIn = false;
    currentStaffUser = null;
    updateUserDisplay();
    loadStaffList();
    showToast('Logged out successfully', 'info');
  }
}

// ========== DASHBOARD ==========
function updateDashboard() {
  // Calculate stats
  const today = new Date().toDateString();
  const todayOrders = orders.filter(o => new Date(o.date).toDateString() === today);
  const todayRevenue = todayOrders.reduce((sum, o) => sum + o.total, 0);
  const activeStaff = staffMembers.filter(s => s.status === 'Active').length;
  const lowStockItems = inventoryItems.filter(i => i.quantity <= i.minStock).length;
  
  // Update stat cards
  document.getElementById('statOrders').textContent = todayOrders.length;
  document.getElementById('statRevenue').textContent = '₱' + todayRevenue.toLocaleString();
  document.getElementById('statStaff').textContent = activeStaff;
  document.getElementById('statInventory').textContent = lowStockItems;
  
  // Recent orders
  const recentOrders = orders.slice(-5).reverse();
  const recentContainer = document.getElementById('recentOrders');
  
  if (recentOrders.length === 0) {
    recentContainer.innerHTML = '<p style="color: #999; text-align: center; padding: 20px;">No orders today</p>';
  } else {
    recentContainer.innerHTML = recentOrders.map(order => `
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #f0f0f0;">
        <div>
          <strong>#${order.orderNumber}</strong>
          <p style="font-size: 12px; color: #666;">${order.items.length} items • ${order.payment}</p>
        </div>
        <div style="text-align: right;">
          <strong>₱${order.total}</strong>
          <p style="font-size: 11px; color: #999;">${order.time}</p>
        </div>
      </div>
    `).join('');
  }
  
  // Popular items
  const itemCount = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      itemCount[item.name] = (itemCount[item.name] || 0) + 1;
    });
  });
  
  const popularItems = Object.entries(itemCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  
  const popularContainer = document.getElementById('popularItems');
  
  if (popularItems.length === 0) {
    popularContainer.innerHTML = '<p style="color: #999; text-align: center; padding: 20px;">No data yet</p>';
  } else {
    popularContainer.innerHTML = popularItems.map(([name, count], index) => `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid #f0f0f0;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <span style="background: #c62828; color: white; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; border-radius: 50%; font-size: 12px; font-weight: bold;">${index + 1}</span>
          <span>${name}</span>
        </div>
        <span><strong>${count}</strong> sold</span>
      </div>
    `).join('');
  }
}

// ========== POS SYSTEM ==========
function filterPOS(category) {
  currentPOSFilter = category;
  
  // Update active tab
  document.querySelectorAll('#posPage .tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  loadPOSMenu();
}

function loadPOSMenu() {
  const container = document.getElementById('posMenuItems');
  let filteredItems = currentPOSFilter === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === currentPOSFilter);
  
  container.innerHTML = filteredItems.map(item => `
    <div class="menu-item-pos" onclick="addToPOSCart(${item.id})">
      <div class="item-icon">${item.emoji}</div>
      <div class="item-name">${item.name}</div>
      <div class="item-price">₱${item.price}</div>
    </div>
  `).join('');
  
  // Update active tab button
  document.querySelectorAll('#posPage .tab-btn').forEach(btn => {
    btn.classList.remove('active');
    const btnText = btn.textContent.toLowerCase();
    if (currentPOSFilter === 'all' && btnText.includes('all')) {
      btn.classList.add('active');
    } else if (btnText.includes(currentPOSFilter)) {
      btn.classList.add('active');
    }
  });
}

function addToPOSCart(itemId) {
  const item = menuItems.find(m => m.id === itemId);
  if (item) {
    posCart.push({...item});
    updatePOSCart();
    showToast(`${item.name} added`, 'success');
  }
}

function removeFromPOSCart(index) {
  posCart.splice(index, 1);
  updatePOSCart();
}

function clearPOSCart() {
  if (posCart.length === 0) return;
  if (confirm('Clear all items from current order?')) {
    posCart = [];
    updatePOSCart();
    showToast('Order cleared', 'info');
  }
}

function updatePOSCart() {
  const container = document.getElementById('posCartItems');
  
  if (posCart.length === 0) {
    container.innerHTML = '<p class="empty-text">No items added</p>';
  } else {
    container.innerHTML = posCart.map((item, index) => `
      <div class="cart-item-row">
        <div>
          <strong>${item.emoji} ${item.name}</strong>
          <p style="font-size: 12px; color: #666;">₱${item.price}</p>
        </div>
        <div class="cart-item-actions">
          <button type="button" onclick="removeFromPOSCart(${index})" class="btn-qty">✕</button>
        </div>
      </div>
    `).join('');
  }
  
  const subtotal = posCart.reduce((sum, item) => sum + item.price, 0);
  const tax = Math.round(subtotal * 0.12);
  const total = subtotal + tax;
  
  document.getElementById('posSubtotal').textContent = subtotal;
  document.getElementById('posTax').textContent = tax;
  document.getElementById('posTotal').textContent = total;
}

function checkoutPOS() {
  if (posCart.length === 0) {
    showToast('Add items to order first!', 'error');
    return;
  }
  
  const subtotal = posCart.reduce((sum, item) => sum + item.price, 0);
  const tax = Math.round(subtotal * 0.12);
  const total = subtotal + tax;
  
  document.getElementById('modalTotal').textContent = total;
  document.getElementById('paymentModal').classList.remove('hidden');
}

// ========== PAYMENT PROCESSING ==========
function closePayment() {
  document.getElementById('paymentModal').classList.add('hidden');
}

function processPayment(method) {
  const subtotal = posCart.reduce((sum, item) => sum + item.price, 0);
  const tax = Math.round(subtotal * 0.12);
  const total = subtotal + tax;
  
  const order = {
    id: Date.now(),
    orderNumber: ++orderCounter,
    items: [...posCart],
    subtotal: subtotal,
    tax: tax,
    total: total,
    time: new Date().toLocaleTimeString(),
    date: new Date().toLocaleDateString(),
    status: 'Pending',
    payment: method,
    staff: isStaffLoggedIn ? currentStaffUser.username : 'Guest'
  };
  
  orders.push(order);
  
  // Update inventory
  order.items.forEach(item => {
    const invItem = inventoryItems.find(i => i.name === item.name);
    if (invItem) {
      invItem.quantity = Math.max(0, invItem.quantity - 1);
    }
  });
  
  showReceipt(order);
  
  posCart = [];
  updatePOSCart();
  closePayment();
  updateDashboard();
  loadOrdersList();
  updateKDS();
  
  showToast(`Order #${order.orderNumber} completed!`, 'success');
}

// ========== RECEIPT ==========
function showReceipt(order) {
  document.getElementById('receiptDate').textContent = `${order.date} ${order.time}`;
  document.getElementById('receiptItems').innerHTML = order.items.map(item => `
    <div class="receipt-item-row">
      <span>${item.emoji} ${item.name}</span>
      <span>₱${item.price}</span>
    </div>
  `).join('') + `
    <div class="receipt-item-row">
      <span>Subtotal</span>
      <span>₱${order.subtotal}</span>
    </div>
    <div class="receipt-item-row">
      <span>Tax (12%)</span>
      <span>₱${order.tax}</span>
    </div>
  `;
  document.getElementById('receiptTotal').textContent = order.total;
  document.getElementById('receiptPayment').textContent = order.payment;
  
  document.getElementById('receiptModal').classList.remove('hidden');
}

function closeReceipt() {
  document.getElementById('receiptModal').classList.add('hidden');
}

function printReceipt() {
  const order = orders[orders.length - 1];
  if (!order) return;
  
  const printWindow = window.open('', '_blank', 'width=400,height=600');
  if (!printWindow) {
    showToast('Please allow pop-ups to print receipt', 'error');
    return;
  }
  
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Receipt #${order.orderNumber}</title>
      <style>
        body { font-family: 'Courier New', monospace; padding: 20px; max-width: 300px; margin: auto; }
        .header { text-align: center; border-bottom: 1px dashed #000; padding-bottom: 10px; margin-bottom: 10px; }
        .header h2 { margin: 0; color: #c62828; }
        .item { display: flex; justify-content: space-between; margin: 5px 0; font-size: 13px; }
        .total { border-top: 1px dashed #000; margin-top: 10px; padding-top: 10px; font-weight: bold; }
        @media print { body { margin: 0; } }
      </style>
    </head>
    <body>
      <div class="header">
        <h2>🍔 Urban Patty</h2>
        <p>Where Flavor Meets Craft</p>
        <p>Order #${order.orderNumber}</p>
        <p>${order.date} ${order.time}</p>
      </div>
      ${order.items.map(item => `
        <div class="item">
          <span>${item.name}</span>
          <span>₱${item.price}</span>
        </div>
      `).join('')}
      <div class="item">
        <span>Subtotal</span>
        <span>₱${order.subtotal}</span>
      </div>
      <div class="item">
        <span>Tax (12%)</span>
        <span>₱${order.tax}</span>
      </div>
      <div class="total">
        <div class="item">
          <span>TOTAL</span>
          <span>₱${order.total}</span>
        </div>
        <p>Payment: ${order.payment}</p>
        <p style="text-align: center; margin-top: 15px;">Thank you! 🍔</p>
      </div>
      <script>
        window.onload = function() { 
          window.print(); 
          setTimeout(function() { window.close(); }, 500); 
        };
      </script>
    </body>
    </html>
  `);
  
  printWindow.document.close();
  showToast('Printing receipt...', 'success');
}

// ========== ORDERS MANAGEMENT ==========
function loadOrdersList() {
  const container = document.getElementById('ordersList');
  
  if (orders.length === 0) {
    container.innerHTML = '<p style="text-align: center; padding: 40px; color: #999;">No orders yet</p>';
    return;
  }
  
  container.innerHTML = orders.slice().reverse().map(order => `
    <div class="order-card">
      <span><strong>#${order.orderNumber}</strong><br><small style="color:#999;">${order.date} ${order.time}</small></span>
      <span style="font-size: 12px;">${order.items.map(i => i.name).join(', ')}</span>
      <span>₱${order.total}</span>
      <span>${order.payment}</span>
      <div>
        <span class="status-badge status-${order.status}">${order.status}</span>
        ${order.status !== 'Served' ? `
          <select onchange="updateOrderStatus(${order.id}, this.value)" style="padding: 4px 8px; border-radius: 5px; border: 1px solid #ddd; font-size: 12px; margin-top: 5px; display: block;">
            <option value="">Update</option>
            <option value="Preparing">Preparing</option>
            <option value="Ready">Ready</option>
            <option value="Served">Served</option>
          </select>
        ` : '<span style="color: #4caf50; font-size: 11px; display: block; margin-top: 5px;">✓ Done</span>'}
      </div>
    </div>
  `).join('');
}

function updateOrderStatus(orderId, newStatus) {
  if (!newStatus) return;
  
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    loadOrdersList();
    updateDashboard();
    updateKDS();
    showToast(`Order #${order.orderNumber} → ${newStatus}`, 'success');
  }
}

function filterOrders() {
  const searchTerm = document.getElementById('orderSearch').value.toLowerCase();
  const statusFilter = document.getElementById('orderStatusFilter').value;
  
  let filteredOrders = orders.slice().reverse();
  
  if (searchTerm) {
    filteredOrders = filteredOrders.filter(o => 
      o.orderNumber.toString().includes(searchTerm) ||
      o.items.some(item => item.name.toLowerCase().includes(searchTerm))
    );
  }
  
  if (statusFilter !== 'all') {
    filteredOrders = filteredOrders.filter(o => o.status === statusFilter);
  }
  
  const container = document.getElementById('ordersList');
  
  if (filteredOrders.length === 0) {
    container.innerHTML = '<p style="text-align: center; padding: 40px; color: #999;">No orders found</p>';
    return;
  }
  
  container.innerHTML = filteredOrders.map(order => `
    <div class="order-card">
      <span><strong>#${order.orderNumber}</strong><br><small style="color:#999;">${order.date} ${order.time}</small></span>
      <span style="font-size: 12px;">${order.items.map(i => i.name).join(', ')}</span>
      <span>₱${order.total}</span>
      <span>${order.payment}</span>
      <div>
        <span class="status-badge status-${order.status}">${order.status}</span>
        ${order.status !== 'Served' ? `
          <select onchange="updateOrderStatus(${order.id}, this.value)" style="padding: 4px 8px; border-radius: 5px; border: 1px solid #ddd; font-size: 12px; margin-top: 5px; display: block;">
            <option value="">Update</option>
            <option value="Preparing">Preparing</option>
            <option value="Ready">Ready</option>
            <option value="Served">Served</option>
          </select>
        ` : '<span style="color: #4caf50; font-size: 11px; display: block; margin-top: 5px;">✓ Done</span>'}
      </div>
    </div>
  `).join('');
}

// ========== MENU MANAGEMENT ==========
function loadMenuManagement() {
  const container = document.getElementById('menuManagementList');
  
  container.innerHTML = menuItems.map(item => `
    <div class="menu-card">
      <div class="menu-card-body">
        <div style="font-size: 45px; text-align: center; margin-bottom: 10px;">${item.emoji}</div>
        <h3>${item.name}</h3>
        <span class="category">${item.category}</span>
        <p class="price">₱${item.price}</p>
        <p class="description">Cost: ₱${item.cost} | Profit: ₱${item.price - item.cost}</p>
        <div class="menu-card-actions">
          <button type="button" onclick="editMenuItem(${item.id})" class="btn-small btn-edit">✏️ Edit</button>
          <button type="button" onclick="deleteMenuItem(${item.id})" class="btn-small btn-delete">🗑️ Delete</button>
        </div>
      </div>
    </div>
  `).join('');
}

function openAddMenuItem() {
  if (!isStaffLoggedIn) {
    showToast('Please login as staff first', 'error');
    showStaffLogin();
    return;
  }
  
  const name = prompt('Enter item name:');
  if (!name) return;
  
  const category = prompt('Enter category (burger/drink/side):');
  if (!category) return;
  
  const price = parseFloat(prompt('Enter selling price (₱):'));
  if (!price || isNaN(price)) return;
  
  const cost = parseFloat(prompt('Enter cost price (₱):'));
  if (!cost || isNaN(cost)) return;
  
  const emoji = prompt('Enter emoji:') || '🍽️';
  
  const newItem = {
    id: Date.now(),
    name: name,
    category: category,
    price: price,
    cost: cost,
    emoji: emoji
  };
  
  menuItems.push(newItem);
  loadMenuManagement();
  loadPOSMenu();
  showToast(`${name} added to menu!`, 'success');
}

function editMenuItem(id) {
  if (!isStaffLoggedIn) {
    showToast('Please login as staff first', 'error');
    return;
  }
  
  const item = menuItems.find(m => m.id === id);
  if (!item) return;
  
  const name = prompt('Edit name:', item.name);
  if (name) item.name = name;
  
  const price = parseFloat(prompt('Edit price (₱):', item.price));
  if (price && !isNaN(price)) item.price = price;
  
  const cost = parseFloat(prompt('Edit cost (₱):', item.cost));
  if (cost && !isNaN(cost)) item.cost = cost;
  
  loadMenuManagement();
  loadPOSMenu();
  showToast('Menu item updated!', 'success');
}

function deleteMenuItem(id) {
  if (!isStaffLoggedIn) {
    showToast('Please login as staff first', 'error');
    return;
  }
  
  if (confirm('Are you sure you want to delete this item?')) {
    menuItems = menuItems.filter(m => m.id !== id);
    loadMenuManagement();
    loadPOSMenu();
    showToast('Menu item deleted', 'info');
  }
}

// ========== STAFF MANAGEMENT ==========
function loadStaffList() {
  const container = document.getElementById('staffList');
  
  if (!isStaffLoggedIn) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px; grid-column: 1/-1;">
        <p style="font-size: 50px;">🔐</p>
        <p style="color: #999; margin-top: 10px;">Please login to view and manage staff</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = `
    <div style="grid-column: 1/-1; margin-bottom: 10px;">
      <button type="button" onclick="openAddStaff()" class="btn-action">+ Add Staff Member</button>
    </div>
    ${staffMembers.map(staff => `
      <div class="staff-card">
        <div class="avatar">${staff.emoji}</div>
        <h3>${staff.name}</h3>
        <p class="role">${staff.role}</p>
        <p style="font-size: 13px; color: #666; margin: 3px 0;">📧 ${staff.email}</p>
        <p style="font-size: 13px; color: #666; margin: 3px 0;">📱 ${staff.phone}</p>
        <p style="margin: 8px 0;">
          <span style="font-weight: 600; font-size: 12px; color: ${staff.status === 'Active' ? '#4caf50' : '#f44336'};">
            ● ${staff.status}
          </span>
        </p>
        <div class="menu-card-actions">
          <button type="button" onclick="editStaff(${staff.id})" class="btn-small btn-edit">✏️ Edit</button>
          <button type="button" onclick="toggleStaffStatus(${staff.id})" class="btn-small btn-delete" style="background: ${staff.status === 'Active' ? '#ff9800' : '#4caf50'};">
            ${staff.status === 'Active' ? 'Deactivate' : 'Activate'}
          </button>
        </div>
      </div>
    `).join('')}
  `;
}

function openAddStaff() {
  if (!isStaffLoggedIn) return;
  
  const name = prompt('Enter staff name:');
  if (!name) return;
  
  const role = prompt('Enter role (Manager/Chef/Cashier/etc):');
  if (!role) return;
  
  const email = prompt('Enter email:');
  if (!email) return;
  
  const phone = prompt('Enter phone number:');
  if (!phone) return;
  
  const newStaff = {
    id: Date.now(),
    name: name,
    role: role,
    email: email,
    phone: phone,
    status: 'Active',
    emoji: '👤'
  };
  
  staffMembers.push(newStaff);
  loadStaffList();
  updateDashboard();
  showToast(`${name} added to staff!`, 'success');
}

function editStaff(id) {
  if (!isStaffLoggedIn) return;
  
  const staff = staffMembers.find(s => s.id === id);
  if (!staff) return;
  
  const name = prompt('Edit name:', staff.name);
  if (name) staff.name = name;
  
  const role = prompt('Edit role:', staff.role);
  if (role) staff.role = role;
  
  const email = prompt('Edit email:', staff.email);
  if (email) staff.email = email;
  
  const phone = prompt('Edit phone:', staff.phone);
  if (phone) staff.phone = phone;
  
  loadStaffList();
  showToast('Staff updated!', 'success');
}

function toggleStaffStatus(id) {
  if (!isStaffLoggedIn) return;
  
  const staff = staffMembers.find(s => s.id === id);
  if (staff) {
    staff.status = staff.status === 'Active' ? 'Inactive' : 'Active';
    loadStaffList();
    updateDashboard();
    showToast(`${staff.name} is now ${staff.status}`, 'info');
  }
}

// ========== INVENTORY MANAGEMENT ==========
function loadInventory() {
  const container = document.getElementById('inventoryList');
  
  container.innerHTML = `
    <div class="inv-row header">
      <span>Item Name</span>
      <span>Quantity</span>
      <span>Min Stock</span>
      <span>Actions</span>
    </div>
    ${inventoryItems.map(item => `
      <div class="inv-row">
        <span>
          <strong>${item.name}</strong>
          <p style="font-size: 11px; color: #999;">Cost: ₱${item.cost}/${item.unit}</p>
        </span>
        <span class="${item.quantity <= item.minStock ? 'stock-low' : 'stock-ok'}">
          ${item.quantity} ${item.unit}
          ${item.quantity <= item.minStock ? ' ⚠️' : ''}
        </span>
        <span>${item.minStock} ${item.unit}</span>
        <span>
          <button type="button" onclick="updateInventoryQuantity(${item.id})" class="btn-small btn-edit" style="margin-right: 5px;">Update</button>
          <button type="button" onclick="deleteInventoryItem(${item.id})" class="btn-small btn-delete">Delete</button>
        </span>
      </div>
    `).join('')}
  `;
}

function openAddInventory() {
  const name = prompt('Enter item name:');
  if (!name) return;
  
  const quantity = parseInt(prompt('Enter current quantity:'));
  if (!quantity || isNaN(quantity)) return;
  
  const unit = prompt('Enter unit (pcs, kg, liters, etc.):');
  if (!unit) return;
  
  const minStock = parseInt(prompt('Enter minimum stock level:'));
  if (!minStock || isNaN(minStock)) return;
  
  const cost = parseFloat(prompt('Enter cost per unit (₱):'));
  if (!cost || isNaN(cost)) return;
  
  const newItem = {
    id: Date.now(),
    name: name,
    quantity: quantity,
    unit: unit,
    minStock: minStock,
    cost: cost
  };
  
  inventoryItems.push(newItem);
  loadInventory();
  updateDashboard();
  showToast(`${name} added to inventory!`, 'success');
}

function updateInventoryQuantity(id) {
  const item = inventoryItems.find(i => i.id === id);
  if (!item) return;
  
  const quantity = parseInt(prompt(`Update quantity for ${item.name} (current: ${item.quantity}):`, item.quantity));
  if (quantity !== null && !isNaN(quantity)) {
    item.quantity = quantity;
    loadInventory();
    updateDashboard();
    showToast(`${item.name} updated to ${quantity} ${item.unit}`, 'success');
  }
}

function deleteInventoryItem(id) {
  if (confirm('Delete this inventory item?')) {
    inventoryItems = inventoryItems.filter(i => i.id !== id);
    loadInventory();
    updateDashboard();
    showToast('Inventory item deleted', 'info');
  }
}

// ========== BILLS MANAGEMENT ==========
function loadBills() {
  const container = document.getElementById('billsList');
  
  const totalBills = bills.reduce((sum, bill) => sum + bill.amount, 0);
  const thisMonth = new Date().getMonth();
  const thisYear = new Date().getFullYear();
  const monthlyBills = bills
    .filter(bill => {
      const billDate = new Date(bill.date);
      return billDate.getMonth() === thisMonth && billDate.getFullYear() === thisYear;
    })
    .reduce((sum, bill) => sum + bill.amount, 0);
  
  document.getElementById('totalBills').textContent = '₱' + totalBills.toLocaleString();
  document.getElementById('monthlyBills').textContent = '₱' + monthlyBills.toLocaleString();
  
  container.innerHTML = `
    <div class="bill-row header">
      <span>Description</span>
      <span>Amount</span>
      <span>Date</span>
      <span>Category</span>
      <span>Status</span>
    </div>
    ${bills.map(bill => `
      <div class="bill-row">
        <span>${bill.description}</span>
        <span>₱${bill.amount.toLocaleString()}</span>
        <span>${bill.date}</span>
        <span>${bill.category}</span>
        <span style="color: ${bill.status === 'Paid' ? '#4caf50' : '#ff9800'}; font-weight: bold;">
          ${bill.status}
        </span>
      </div>
    `).join('')}
  `;
}

function openAddBill() {
  const description = prompt('Enter bill description:');
  if (!description) return;
  
  const amount = parseFloat(prompt('Enter amount (₱):'));
  if (!amount || isNaN(amount)) return;
  
  const category = prompt('Enter category (Utilities/Rent/Supplies/Other):');
  if (!category) return;
  
  const newBill = {
    id: Date.now(),
    description: description,
    amount: amount,
    date: new Date().toISOString().split('T')[0],
    category: category,
    status: 'Pending'
  };
  
  bills.push(newBill);
  loadBills();
  showToast('Bill added!', 'success');
}

// ========== KITCHEN DISPLAY ==========
function toggleKDS() {
  const kds = document.getElementById('kdsScreen');
  kds.classList.toggle('hidden');
  if (!kds.classList.contains('hidden')) {
    updateKDS();
  }
}

function updateKDS() {
  const activeOrders = orders.filter(o => o.status !== 'Served');
  
  document.getElementById('kdsPending').textContent = activeOrders.filter(o => o.status === 'Pending').length;
  document.getElementById('kdsPreparing').textContent = activeOrders.filter(o => o.status === 'Preparing').length;
  document.getElementById('kdsReady').textContent = activeOrders.filter(o => o.status === 'Ready').length;
  
  const container = document.getElementById('kdsOrders');
  
  if (activeOrders.length === 0) {
    container.innerHTML = '<p style="text-align: center; font-size: 20px; padding: 50px; color: #00ff00; grid-column: 1/-1;">No active orders 🎉</p>';
    return;
  }
  
  container.innerHTML = activeOrders.map(order => `
    <div class="kds-order-card">
      <h3>ORDER #${order.orderNumber}</h3>
      <p style="color: #00ff00; font-size: 12px;">${order.time} | ${order.payment}</p>
      <div class="kds-items">
        ${order.items.map(item => `<div class="kds-item">• ${item.name}</div>`).join('')}
      </div>
      <div class="kds-actions">
        ${order.status === 'Pending' ? `<button type="button" class="btn-status btn-prepare" onclick="updateOrderStatusFromKDS(${order.id}, 'Preparing')">Start Preparing</button>` : ''}
        ${order.status === 'Preparing' ? `<button type="button" class="btn-status btn-ready" onclick="updateOrderStatusFromKDS(${order.id}, 'Ready')">Mark Ready</button>` : ''}
        ${order.status === 'Ready' ? `<button type="button" class="btn-status btn-serve" onclick="updateOrderStatusFromKDS(${order.id}, 'Served')">Serve Order</button>` : ''}
      </div>
    </div>
  `).join('');
}

function updateOrderStatusFromKDS(orderId, newStatus) {
  updateOrderStatus(orderId, newStatus);
}

// ========== TOAST NOTIFICATIONS ==========
function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  
  if (toast.hideTimeout) {
    clearTimeout(toast.hideTimeout);
  }
  
  toast.textContent = message;
  toast.className = `toast ${type}`;
  toast.classList.add('show');
  
  toast.hideTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// ========== RESPONSIVE HANDLING ==========
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    document.getElementById('sidebar').classList.add('open');
  }
});

console.log('🍔 Urban Patty Management System Ready!');
console.log('📊 Dashboard | 🛒 POS | 📋 Orders | 🍽️ Menu | 👥 Staff | 📦 Inventory | 💰 Bills');