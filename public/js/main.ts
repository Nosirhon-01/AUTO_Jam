// ============================================
// AUTO_JAM FRONTEND - Main TypeScript/JavaScript
// Premium Car Marketplace Frontend Logic
// ============================================

// ============================================
// GLOBAL STATE & VARIABLES
// ============================================
interface Car {
  id: number;
  name: string;
  brand: string;
  year: number;
  price: number;
  mileage?: number;
  fuelType?: string;
  transmission?: string;
  description: string;
  phone?: string;
  email?: string;
  location?: string;
  status?: string;  // NEW, TOP, SOLD
  image?: string;
  images?: Array<{ id: number; imageUrl: string; caption?: string; order: number }>;
  createdAt?: string;
  updatedAt?: string;
}

interface AuthToken {
  access_token: string;
}

interface AuthResponse {
  message: string;
  admin?: {
    id: number;
    email: string;
  };
}

let allCars: Car[] = [];
let currentUser: any = null;
let isAdminUser = false;
let authToken: string | null = null;
let currentEditingCarId: number | null = null;
let carsPollingInterval: any = null;
let favorites: number[] = [];
let currentPage: number = 1;
let totalPages: number = 1;
let carLimit: number = 9;

const API_BASE = 'http://localhost:3000/api';

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  console.log('🚗 AUTO_JAM Frontend Loaded');
  initializeApp();
});

function initializeApp(): void {
  // Load stored auth token
  const storedToken = localStorage.getItem('authToken');
  if (storedToken) {
    authToken = storedToken;
    updateProfileUI();
  }

  // Load favorites
  loadFavorites();

  // Setup event listeners
  setupEventListeners();

  // Load cars on page load
  loadAllCars();

  // Set up auto-refresh for cars (every 10 seconds)
  setupCarsAutoRefresh();
}

function setupCarsAutoRefresh(): void {
  loadAllCars(); // Load immediately
  if (carsPollingInterval) clearInterval(carsPollingInterval);
  carsPollingInterval = setInterval(() => {
    loadAllCars();
  }, 10000); // Refresh every 10 seconds
}

function setupEventListeners(): void {
  // Menu toggle for mobile
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  // Profile icon click
  const profileIcon = document.getElementById('profileIcon');
  const profileDropdown = document.getElementById('profileDropdown');
  
  if (profileIcon && profileDropdown) {
    const setDropdownState = (isOpen: boolean) => {
      profileDropdown.classList.toggle('active', isOpen);
      profileIcon.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      profileDropdown.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    };

    profileIcon.addEventListener('click', (e) => {
      e.stopPropagation();
      
      // If not logged in, open login modal
      if (!isAdminUser) {
        showLoginModal();
        setDropdownState(false);
        return;
      }
      
      // If logged in, toggle dropdown
      const isOpen = profileDropdown.classList.contains('active');
      setDropdownState(!isOpen);
    });

    profileDropdown.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    profileDropdown.querySelectorAll('.dropdown-link').forEach((link) => {
      link.addEventListener('click', () => setDropdownState(false));
    });

    document.addEventListener('click', () => setDropdownState(false));
    document.addEventListener('keydown', (e) => {
      if ((e as KeyboardEvent).key === 'Escape') {
        setDropdownState(false);
      }
    });
  }

  // Login button
  const loginBtn = document.getElementById('loginBtn');
  if (loginBtn) {
    loginBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showLoginModal();
    });
  }

  // Logout button
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      handleLogout();
    });
  }

  // Search
  const searchInput = document.getElementById('searchInput') as HTMLInputElement;
  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if ((e as KeyboardEvent).key === 'Enter') {
        filterCars();
      }
    });
  }

  // Modal background click handling
  const loginModal = document.getElementById('loginModal');
  const carModal = document.getElementById('carModal');
  const carDetailModal = document.getElementById('carDetailModal');

  if (loginModal) {
    loginModal.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).id === 'loginModal') {
        closeLoginModal();
      }
    });
  }

  if (carModal) {
    carModal.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).id === 'carModal') {
        closeCarModal();
      }
    });
  }

  if (carDetailModal) {
    carDetailModal.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).id === 'carDetailModal') {
        closeCarDetailModal();
      }
    });
  }

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if ((e as KeyboardEvent).key === 'Escape') {
      if (loginModal?.classList.contains('active')) {
        closeLoginModal();
      }
      if (carModal?.classList.contains('active')) {
        closeCarModal();
      }
      if (carDetailModal?.classList.contains('active')) {
        closeCarDetailModal();
      }
    }
  });
}

// ============================================
// PROFILE ICON CLICK HANDLER
// ============================================

function handleProfileIconClick(event: Event): void {
  event.preventDefault();
  event.stopPropagation();
  
  console.log('🔵 Profile icon clicked');
  console.log('📊 isAdminUser:', isAdminUser);
  console.log('📊 authToken:', authToken);
  
  const profileDropdown = document.getElementById('profileDropdown');
  
  if (!profileDropdown) {
    console.error('❌ Profile dropdown element not found');
    return;
  }

  // If not logged in, open login modal
  if (!isAdminUser || !authToken) {
    console.log('🔓 User not logged in - opening login modal');
    showLoginModal();
    // Close dropdown if open
    profileDropdown.classList.remove('active');
    return;
  }

  // If logged in, toggle dropdown
  console.log('🔐 User logged in - toggling dropdown');
  const isOpen = profileDropdown.classList.contains('active');
  profileDropdown.classList.toggle('active', !isOpen);
  
  const profileIcon = document.getElementById('profileIcon');
  if (profileIcon) {
    profileIcon.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    profileDropdown.setAttribute('aria-hidden', isOpen ? 'true' : 'false');
  }
}

// ============================================
// AUTHENTICATION FUNCTIONS
// ============================================
function showLoginModal(): void {
  const modal = document.getElementById('loginModal');
  if (modal) {
    modal.classList.add('active');
  }
}

function closeLoginModal(): void {
  const modal = document.getElementById('loginModal');
  if (modal) {
    modal.classList.remove('active');
  }
}

async function handleLogin(event: Event): Promise<void> {
  event.preventDefault();

  const emailInput = document.getElementById('email') as HTMLInputElement;
  const passwordInput = document.getElementById('password') as HTMLInputElement;

  if (!emailInput || !passwordInput) return;

  const email = emailInput.value;
  const password = passwordInput.value;

  try {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data: any = await response.json();

    if (response.ok && data.access_token) {
      authToken = data.access_token;
      currentUser = data.admin;
      isAdminUser = true;

      // Save token
      if (authToken) {
        localStorage.setItem('authToken', authToken);
      }

      // Update UI
      updateProfileUI();
      closeLoginModal();
      emailInput.value = '';
      passwordInput.value = '';

      alert('✅ Login successful!');
      loadAllCars();
      
      // Open admin panel after successful login
      showAdminPanel();
    } else {
      alert('❌ Invalid credentials');
    }
  } catch (error) {
    console.error('Login error:', error);
    alert('❌ Login failed. Please try again.');
  }
}

function handleLogout(): void {
  authToken = null;
  currentUser = null;
  isAdminUser = false;

  localStorage.removeItem('authToken');
  updateProfileUI();

  alert('✅ Logged out successfully!');
  loadAllCars();
}

function updateProfileUI(): void {
  const profileHeader = document.getElementById('profileHeader');
  const adminPanel = document.getElementById('adminPanel');
  const loginBtn = document.getElementById('loginBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  const settingsLink = document.getElementById('settingsLink');
  const adminAddCarContainer = document.getElementById('adminAddCarContainer');

  if (!profileHeader || !adminPanel || !loginBtn || !logoutBtn || !settingsLink) return;

  if (isAdminUser && currentUser) {
    // User is logged in as admin
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');

    if (userName && userEmail) {
      userName.textContent = 'Admin User';
      userEmail.textContent = currentUser.email;
    }

    // Show admin-specific menu items
    adminPanel.style.display = 'block';
    settingsLink.style.display = 'flex';
    loginBtn.style.display = 'none';
    logoutBtn.style.display = 'flex';

    if (adminAddCarContainer) {
      adminAddCarContainer.style.display = 'block';
    }
  } else {
    // User is not logged in - show "My Profile" and Logout
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');

    if (userName && userEmail) {
      userName.textContent = 'Login Required';
      userEmail.textContent = 'Sign in to continue';
    }

    adminPanel.style.display = 'none';
    settingsLink.style.display = 'none';
    loginBtn.style.display = 'flex';
    logoutBtn.style.display = 'flex';

    if (adminAddCarContainer) {
      adminAddCarContainer.style.display = 'none';
    }
  }
}

// ============================================
// CAR FUNCTIONS
// ============================================
async function loadAllCars(page: number = 1): Promise<void> {
  try {
    currentPage = page;
    const response = await fetch(`${API_BASE}/cars?page=${page}&limit=${carLimit}`);
    const data = await response.json();
    
    // Handle both old format (array) and new format (object with data and pagination)
    if (Array.isArray(data)) {
      allCars = data;
      totalPages = 1;
    } else if (data.data && Array.isArray(data.data)) {
      allCars = data.data;
      totalPages = data.pagination?.totalPages || 1;
    } else {
      allCars = [];
      totalPages = 1;
    }

    displayCars(allCars);
    updatePaginationControls();
  } catch (error) {
    console.error('Error loading cars:', error);
    displayCars([]);
    updatePaginationControls();
  }
}

function displayCars(cars: Car[]): void {
  const carsGrid = document.getElementById('carsGrid');
  if (!carsGrid) return;

  if (cars.length === 0) {
    carsGrid.innerHTML = `
      <div class="empty-cars">
        <i class="fas fa-car-slash" style="font-size: 3rem; margin-bottom: 1rem; color: #ccc;"></i>
        <p>No cars available</p>
      </div>
    `;
    return;
  }

  const getStatusBadgeHTML = (status?: string) => {
    if (!status) return '';
    const statusColor: {[key: string]: string} = {
      'NEW': '#3498db',
      'TOP': '#e74c3c', 
      'SOLD': '#95a5a6'
    };
    const color = statusColor[status] || '#3498db';
    return `<span class="status-badge" style="background-color: ${color}; color: white; padding: 0.25rem 0.6rem; border-radius: 20px; font-size: 0.75rem; font-weight: bold; position: absolute; top: 12px; right: 12px; z-index: 2; box-shadow: 0 2px 5px rgba(0,0,0,0.2);">${status}</span>`;
  };

  carsGrid.innerHTML = cars
    .map((car) => {
      const firstImage = car.images && car.images.length > 0 ? car.images[0].imageUrl : (car.image || '/uploads/default.jpg');
      const mileageText = car.mileage ? `${car.mileage.toLocaleString()} km` : '0 km';
      const city = car.location || 'N/A';
      
      return `
        <a href="/car.html?id=${car.id}" class="car-card">
          <div class="car-image">
            <img src="${firstImage}" alt="${car.brand} ${car.name}" onerror="this.src='/uploads/default.jpg'">
            ${getStatusBadgeHTML(car.status)}
            <button class="favorite-btn ${isFavorite(car.id) ? 'active' : ''}" onclick="window.toggleFavoriteBtnClick(event, ${car.id})" style="position: absolute; top: 12px; left: 12px; z-index: 2;">
              <i class="fas fa-heart"></i>
            </button>
          </div>
          <div class="car-info">
            <div class="car-header">
              <h3 class="car-name">${car.brand} ${car.name}</h3>
            </div>
            <p class="car-price">$${car.price.toLocaleString()}</p>
            <div class="car-details-grid">
              <div class="detail-item"><i class="fas fa-calendar-alt"></i> ${car.year}</div>
              <div class="detail-item"><i class="fas fa-road"></i> ${mileageText}</div>
              <div class="detail-item"><i class="fas fa-map-marker-alt"></i> ${city}</div>
            </div>
          </div>
        </a>
      `;
    })
    .join('');
}

function updatePaginationControls(): void {
  const paginationContainer = document.getElementById('paginationControls');
  if (!paginationContainer) return;

  if (totalPages <= 1) {
    paginationContainer.innerHTML = '';
    return;
  }

  let html = '<div style="display: flex; gap: 0.5rem; justify-content: center; align-items: center; margin-top: 2rem; flex-wrap: wrap;">';
  
  // Previous button
  if (currentPage > 1) {
    html += `<button onclick="loadAllCars(${currentPage - 1})" style="padding: 0.5rem 1rem; background: #3498db; color: white; border: none; border-radius: 4px; cursor: pointer;">← Previous</button>`;
  }

  // Page numbers
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, currentPage + 2);

  if (startPage > 1) {
    html += `<button onclick="loadAllCars(1)" style="padding: 0.5rem 0.75rem; background: white; border: 1px solid #ddd; border-radius: 4px; cursor: pointer;">1</button>`;
    if (startPage > 2) {
      html += `<span style="padding: 0.5rem;">...</span>`;
    }
  }

  for (let i = startPage; i <= endPage; i++) {
    const bgColor = i === currentPage ? '#3498db' : 'white';
    const textColor = i === currentPage ? 'white' : 'black';
    const border = i === currentPage ? 'none' : '1px solid #ddd';
    html += `<button onclick="loadAllCars(${i})" style="padding: 0.5rem 0.75rem; background: ${bgColor}; color: ${textColor}; border: ${border}; border-radius: 4px; cursor: pointer; font-weight: ${i === currentPage ? 'bold' : 'normal'};">${i}</button>`;
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      html += `<span style="padding: 0.5rem;">...</span>`;
    }
    html += `<button onclick="loadAllCars(${totalPages})" style="padding: 0.5rem 0.75rem; background: white; border: 1px solid #ddd; border-radius: 4px; cursor: pointer;">${totalPages}</button>`;
  }

  // Next button
  if (currentPage < totalPages) {
    html += `<button onclick="loadAllCars(${currentPage + 1})" style="padding: 0.5rem 1rem; background: #3498db; color: white; border: none; border-radius: 4px; cursor: pointer;">Next →</button>`;
  }

  html += '</div>';
  paginationContainer.innerHTML = html;
}

function filterCars(): void {
  const searchInput = document.getElementById('searchInput') as HTMLInputElement;
  const brandFilter = document.getElementById('brandFilter') as HTMLSelectElement;
  const priceMin = parseFloat((document.getElementById('priceMin') as HTMLInputElement)?.value || '0');
  const priceMax = parseFloat((document.getElementById('priceMax') as HTMLInputElement)?.value || '999999');
  const yearMin = parseInt((document.getElementById('yearMin') as HTMLInputElement)?.value || '0');
  const yearMax = parseInt((document.getElementById('yearMax') as HTMLInputElement)?.value || '9999');
  const mileageMax = parseInt((document.getElementById('mileageMax') as HTMLInputElement)?.value || '999999');

  const query = searchInput?.value.toLowerCase() || '';
  const brand = brandFilter?.value || '';

  const filtered = allCars.filter((car) => {
    // Text search
    const matchesSearch =
      query === '' ||
      car.name.toLowerCase().includes(query) ||
      car.brand.toLowerCase().includes(query) ||
      car.description.toLowerCase().includes(query);

    // Brand filter
    const matchesBrand = brand === '' || car.brand === brand;

    // Price filter
    const matchesPrice = car.price >= priceMin && car.price <= priceMax;

    // Year filter
    const matchesYear = car.year >= yearMin && car.year <= yearMax;

    // Mileage filter
    const matchesMileage = !car.mileage || car.mileage <= mileageMax;

    return matchesSearch && matchesBrand && matchesPrice && matchesYear && matchesMileage;
  });

  displayCars(filtered);
}

function showCarDetail(carId: number): void {
  const car = allCars.find((c) => c.id === carId);
  if (!car) return;

  const modal = document.getElementById('carDetailModal');
  if (!modal) return;

  // Populate modal with car details
  const detailName = document.getElementById('detailCarName');
  const detailImage = document.getElementById('detailCarImage') as HTMLImageElement;
  const detailBrand = document.getElementById('detailCarBrand');
  const detailYear = document.getElementById('detailCarYear');
  const detailPrice = document.getElementById('detailCarPrice');
  const detailMileage = document.getElementById('detailCarMileage');
  const detailDescription = document.getElementById('detailCarDescription');
  const adminActions = document.getElementById('adminActions');

  if (detailName) detailName.textContent = `${car.brand} ${car.name}`;
  if (detailImage) {
    const firstImage = car.images && car.images.length > 0 ? car.images[0].imageUrl : (car.image || '');
    detailImage.src = firstImage || 'https://via.placeholder.com/400x300?text=Car+Image';
  }
  if (detailBrand) detailBrand.textContent = car.brand;
  if (detailYear) detailYear.textContent = car.year.toString();
  if (detailPrice) detailPrice.textContent = `$${car.price.toLocaleString()} USD`;
  if (detailMileage) detailMileage.textContent = car.mileage ? `${car.mileage.toLocaleString()} km` : 'N/A';
  if (detailDescription) detailDescription.textContent = car.description;

  // Show admin actions if user is admin
  if (adminActions) {
    adminActions.style.display = isAdminUser ? 'flex' : 'none';
  }

  // Setup edit/delete buttons
  const editBtn = document.getElementById('editCarBtn');
  const deleteBtn = document.getElementById('deleteCarBtn');

  if (editBtn) {
    editBtn.onclick = () => {
      closeCarDetailModal();
      showEditCarModal(carId);
    };
  }

  if (deleteBtn) {
    deleteBtn.onclick = async () => {
      if (confirm('Are you sure you want to delete this car?')) {
        await deleteCar(carId);
      }
    };
  }

  modal.classList.add('active');
}

function closeCarDetailModal(): void {
  const modal = document.getElementById('carDetailModal');
  if (modal) {
    modal.classList.remove('active');
  }
}

function showAddCarModal(): void {
  if (!isAdminUser) {
    alert('You must be logged in as admin');
    return;
  }

  currentEditingCarId = null;
  const modal = document.getElementById('carModal');
  const title = document.getElementById('carModalTitle');

  if (title) title.textContent = 'Add New Car';

  // Reset form
  const form = document.getElementById('carForm') as HTMLFormElement;
  if (form) form.reset();

  if (modal) {
    modal.classList.add('active');
  }
}

function showEditCarModal(carId: number): void {
  const car = allCars.find((c) => c.id === carId);
  if (!car) return;

  currentEditingCarId = carId;
  const modal = document.getElementById('carModal');
  const title = document.getElementById('carModalTitle');

  if (title) title.textContent = 'Edit Car';

  // Populate form with car data
  const nameInput = document.getElementById('carName') as HTMLInputElement;
  const brandInput = document.getElementById('carBrand') as HTMLInputElement;
  const yearInput = document.getElementById('carYear') as HTMLInputElement;
  const priceInput = document.getElementById('carPrice') as HTMLInputElement;
  const mileageInput = document.getElementById('carMileage') as HTMLInputElement;
  const descriptionInput = document.getElementById('carDescription') as HTMLTextAreaElement;
  const statusInput = document.getElementById('carStatus') as HTMLSelectElement;
  const imageInput = document.getElementById('carImage') as HTMLInputElement;

  if (nameInput) nameInput.value = car.name;
  if (brandInput) brandInput.value = car.brand;
  if (yearInput) yearInput.value = car.year.toString();
  if (priceInput) priceInput.value = car.price.toString();
  if (mileageInput) mileageInput.value = (car.mileage || 0).toString();
  if (descriptionInput) descriptionInput.value = car.description;
  if (statusInput) statusInput.value = car.status || 'NEW';
  if (imageInput) imageInput.value = car.image || '';

  if (modal) {
    modal.classList.add('active');
  }
}

function closeCarModal(): void {
  const modal = document.getElementById('carModal');
  if (modal) {
    modal.classList.remove('active');
  }
  currentEditingCarId = null;
}

async function handleAddCar(event: Event): Promise<void> {
  event.preventDefault();

  if (!authToken) {
    alert('You must be logged in');
    return;
  }

  const nameInput = document.getElementById('carName') as HTMLInputElement;
  const brandInput = document.getElementById('carBrand') as HTMLInputElement;
  const yearInput = document.getElementById('carYear') as HTMLInputElement;
  const priceInput = document.getElementById('carPrice') as HTMLInputElement;
  const mileageInput = document.getElementById('carMileage') as HTMLInputElement;
  const descriptionInput = document.getElementById('carDescription') as HTMLTextAreaElement;
  const statusInput = document.getElementById('carStatus') as HTMLSelectElement;
  const imageInput = document.getElementById('carImage') as HTMLInputElement;

  const carData = {
    name: nameInput.value,
    brand: brandInput.value,
    year: parseInt(yearInput.value),
    price: parseInt(priceInput.value),
    mileage: parseInt(mileageInput.value),
    description: descriptionInput.value,
    phone: '+998901234567', // Default phone
    email: 'contact@autojam.uz', // Default email
    location: 'Tashkent', // Default location
    status: statusInput.value,
    image: imageInput.value || undefined,
  };

  try {
    let response;
    const url = currentEditingCarId
      ? `${API_BASE}/cars/${currentEditingCarId}`
      : `${API_BASE}/cars`;
    const method = currentEditingCarId ? 'PATCH' : 'POST';

    response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify(carData),
    });

    if (response.ok) {
      alert(currentEditingCarId ? '✅ Car updated!' : '✅ Car added!');
      closeCarModal();
      loadAllCars();
    } else {
      alert('❌ Error saving car');
    }
  } catch (error) {
    console.error('Error saving car:', error);
    alert('❌ Error saving car. Please try again.');
  }
}

async function deleteCar(carId: number): Promise<void> {
  if (!authToken) {
    alert('You must be logged in');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/cars/${carId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    if (response.ok) {
      alert('✅ Car deleted!');
      closeCarDetailModal();
      loadAllCars();
    } else {
      alert('❌ Error deleting car');
    }
  } catch (error) {
    console.error('Error deleting car:', error);
    alert('❌ Error deleting car');
  }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function scrollToSection(sectionId: string): void {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

function editCar(carId: number): void {
  showEditCarModal(carId);
}

function scrollToCars(event?: Event): void {
  if (event) event.preventDefault();
  resetFilters();
  scrollToSection('cars');
}

// ============================================
// GLOBAL STATE - FAVORITES & FILTERS
// ============================================

function loadFavorites(): void {
  const stored = localStorage.getItem('favorites');
  favorites = stored ? JSON.parse(stored) : [];
}

function saveFavorites(): void {
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

function toggleFavorite(carId: number): void {
  const index = favorites.indexOf(carId);
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(carId);
  }
  saveFavorites();
  displayCars(allCars);
}

function isFavorite(carId: number): boolean {
  return favorites.includes(carId);
}

// ============================================
// ADVANCED FILTER FUNCTIONS
// ============================================
function toggleAdvancedFilters(): void {
  const panel = document.getElementById('filtersPanel');
  if (panel) {
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
  }
}

function resetFilters(): void {
  (document.getElementById('searchInput') as HTMLInputElement).value = '';
  (document.getElementById('brandFilter') as HTMLInputElement).value = '';
  (document.getElementById('priceMin') as HTMLInputElement).value = '';
  (document.getElementById('priceMax') as HTMLInputElement).value = '';
  (document.getElementById('yearMin') as HTMLInputElement).value = '';
  (document.getElementById('yearMax') as HTMLInputElement).value = '';
  (document.getElementById('mileageMax') as HTMLInputElement).value = '';
  displayCars(allCars);
}

// ============================================
// ADMIN PANEL FUNCTIONS
// ============================================
function showAdminPanel(event?: Event): void {
  if (event) event.preventDefault();
  const modal = document.getElementById('adminPanelModal');
  if (modal) {
    modal.classList.add('active');
    loadAdminCars();
  }
}

function closeAdminPanel(): void {
  const modal = document.getElementById('adminPanelModal');
  if (modal) {
    modal.classList.remove('active');
  }
}

function showAdminTab(tabName: string): void {
  // Hide all tabs
  document.querySelectorAll('.admin-tab-content').forEach(tab => {
    tab.classList.remove('active');
    (tab as HTMLElement).style.display = 'none';
  });

  // Remove active class from all buttons
  document.querySelectorAll('.admin-tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  // Show selected tab
  const tab = document.getElementById(`${tabName}CarTab`);
  if (tab) {
    tab.classList.add('active');
    (tab as HTMLElement).style.display = 'block';
  }

  // Add active class to clicked button
  const buttons = document.querySelectorAll('.admin-tab-btn');
  buttons.forEach((btn, index) => {
    if ((tabName === 'add' && index === 0) || (tabName === 'manage' && index === 1)) {
      btn.classList.add('active');
    }
  });
}

async function loadAdminCars(): Promise<void> {
  try {
    const response = await fetch(`${API_BASE}/cars`);
    if (!response.ok) throw new Error('Failed to load cars');
    const cars = await response.json();
    displayAdminCars(cars);
  } catch (error) {
    console.error('Error loading admin cars:', error);
    const list = document.getElementById('adminCarsList');
    if (list) list.innerHTML = '<p>Failed to load cars</p>';
  }
}

function displayAdminCars(cars: Car[]): void {
  const list = document.getElementById('adminCarsList');
  if (!list) return;

  if (!cars || cars.length === 0) {
    list.innerHTML = '<p>No cars available</p>';
    return;
  }

  list.innerHTML = cars
    .map(car => `
      <div class="admin-car-item">
        <div class="admin-car-info">
          <h4>${car.brand} ${car.name}</h4>
          <p>Price: $${car.price.toLocaleString()} | Year: ${car.year} | Mileage: ${car.mileage || 0}km</p>
          <p style="margin-top: 0.5rem; font-size: 0.85rem; color: #666;">${car.description.substring(0, 60)}...</p>
        </div>
        <div class="admin-car-actions">
          <button class="btn-warning" onclick="window.editCar(${car.id})">
            <i class="fas fa-edit"></i> Edit
          </button>
          <button class="btn-danger" onclick="window.deleteCar(${car.id})">
            <i class="fas fa-trash"></i> Delete
          </button>
        </div>
      </div>
    `)
    .join('');
}

// ============================================
// FAVORITES MODAL
// ============================================
function showFavoritesModal(event: Event): void {
  event.preventDefault();
  const modal = document.getElementById('favoritesModal');
  if (modal) {
    modal.classList.add('active');
    displayFavorites();
  }
}

function closeFavoritesModal(): void {
  const modal = document.getElementById('favoritesModal');
  if (modal) {
    modal.classList.remove('active');
  }
}

function displayFavorites(): void {
  const list = document.getElementById('favoritesList');
  if (!list) return;

  const favoriteCars = allCars.filter(car => favorites.includes(car.id));

  if (favoriteCars.length === 0) {
    list.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No favorites yet. Click the ❤️ icon on cars to add them!</p>';
    return;
  }

  list.innerHTML = favoriteCars
    .map(car => {
      const firstImage = car.images && car.images.length > 0 ? car.images[0].imageUrl : (car.image || '');
      return `
      <a href="/car.html?id=${car.id}" class="car-card" style="text-decoration: none; color: inherit;">
        <div class="car-image">
          ${firstImage ? `<img src="${firstImage}" alt="${car.name}">` : '<i class="fas fa-car" style="font-size: 3rem;"></i>'}
          <button class="favorite-btn ${isFavorite(car.id) ? 'active' : ''}" onclick="window.toggleFavoriteBtnClick(event, ${car.id})">
            <i class="fas fa-heart"></i>
          </button>
        </div>
        <div class="car-info">
          <div class="car-header">
            <h3 class="car-name">${car.brand} ${car.name}</h3>
          </div>
          <p class="car-price">$${car.price.toLocaleString()}</p>
          <p style="font-size: 0.9rem; color: #666;">Year: ${car.year} | ${car.mileage || 0}km</p>
        </div>
      </a>
    `;
    })
    .join('');
}

function toggleFavoriteBtnClick(event: Event, carId: number): void {
  event.stopPropagation();
  toggleFavorite(carId);
  displayFavorites();
}

// ============================================
// STATISTICS ANIMATION
// ============================================
function animateStats(): void {
  const stats = document.querySelectorAll('.stat-number');
  stats.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target') || '0');
    let current = 0;
    const increment = target / 50;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      stat.textContent = target === 4.9 ? current.toFixed(1) : Math.floor(current).toString();
    }, 20);
  });
}

window.addEventListener('load', () => {
  const statsSection = document.querySelector('.statistics-section');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStats();
          observer.unobserve(entry.target);
        }
      });
    });
    observer.observe(statsSection);
  }
});

// ============================================
// GLOBAL WINDOW EXPORTS
// ============================================
declare global {
  interface Window {
    handleLogin: (event: Event) => void;
    handleLogout: () => void;
    handleAddCar: (event: Event) => void;
    handleProfileIconClick: (event: Event) => void;
    showLoginModal: () => void;
    closeLoginModal: () => void;
    showAddCarModal: () => void;
    closeCarModal: () => void;
    showCarDetail: (carId: number) => void;
    closeCarDetailModal: () => void;
    filterCars: () => void;
    scrollToSection: (sectionId: string) => void;
    deleteCar: (carId: number) => void;
    editCar: (carId: number) => void;
    toggleAdvancedFilters: () => void;
    resetFilters: () => void;
    scrollToCars: (event?: Event) => void;
    showAdminPanel: (event?: Event) => void;
    closeAdminPanel: () => void;
    showAdminTab: (tabName: string) => void;
    showFavoritesModal: (event: Event) => void;
    closeFavoritesModal: () => void;
    toggleFavorite: (carId: number) => void;
    toggleFavoriteBtnClick: (event: Event, carId: number) => void;
  }
}

window.handleLogin = handleLogin;
window.handleLogout = handleLogout;
window.handleAddCar = handleAddCar;
window.handleProfileIconClick = handleProfileIconClick;
window.showLoginModal = showLoginModal;
window.closeLoginModal = closeLoginModal;
window.showAddCarModal = showAddCarModal;
window.closeCarModal = closeCarModal;
window.showCarDetail = showCarDetail;
window.closeCarDetailModal = closeCarDetailModal;
window.filterCars = filterCars;
window.scrollToSection = scrollToSection;
window.deleteCar = deleteCar;
window.editCar = editCar;
window.toggleAdvancedFilters = toggleAdvancedFilters;
window.resetFilters = resetFilters;
window.scrollToCars = scrollToCars;
window.showAdminPanel = showAdminPanel;
window.closeAdminPanel = closeAdminPanel;
window.showAdminTab = showAdminTab;
window.showFavoritesModal = showFavoritesModal;
window.closeFavoritesModal = closeFavoritesModal;
window.toggleFavorite = toggleFavorite;
window.toggleFavoriteBtnClick = toggleFavoriteBtnClick;

console.log('✅ All functions initialized');
