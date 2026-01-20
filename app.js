// Car Sale Application - Main Application Controller
class CarSaleApp {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        this.checkAuth();
        this.setupEventListeners();
        this.initializeApp();
    }

    checkAuth() {
        const session = JSON.parse(localStorage.getItem('userSession') || sessionStorage.getItem('userSession') || 'null');
        this.currentUser = session;
        
        // Update UI based on auth status
        this.updateAuthUI();
        
        // Redirect if needed
        const currentPage = window.location.pathname.split('/').pop();
        if (session && (currentPage === 'login.html' || currentPage === 'register.html')) {
            window.location.href = 'dashboard.html';
        } else if (!session && currentPage === 'dashboard.html') {
            window.location.href = 'login.html';
        }
    }

    updateAuthUI() {
        const navLogin = document.querySelector('.nav-login');
        if (navLogin && this.currentUser) {
            navLogin.textContent = 'แผงควบคุม';
            navLogin.href = 'dashboard.html';
        }
    }

    setupEventListeners() {
        // Global notification handler
        window.showNotification = (message, type = 'info') => this.showNotification(message, type);
        
        // Form submissions
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }

        // Logout
        const logoutBtn = document.querySelector('.btn-logout');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }
    }

    initializeApp() {
        // Load initial data
        this.loadCars();
        this.setupAnimations();
        this.setupNavigation();
    }

    // Authentication Methods
    async handleLogin(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const username = formData.get('username') || document.getElementById('username').value;
        const password = formData.get('password') || document.getElementById('password').value;
        const remember = document.getElementById('remember')?.checked;

        try {
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => (u.username === username || u.email === username) && u.password === password);

            if (user) {
                const session = {
                    userId: user.id,
                    username: user.username,
                    email: user.email,
                    fullName: user.fullName,
                    loginTime: new Date().toISOString(),
                    remember: remember
                };

                const storage = remember ? localStorage : sessionStorage;
                storage.setItem('userSession', JSON.stringify(session));
                
                this.showNotification('เข้าสู่ระบบสำเร็จ!', 'success');
                setTimeout(() => window.location.href = 'dashboard.html', 1500);
            } else {
                this.showNotification('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง', 'error');
            }
        } catch (error) {
            this.showNotification('เกิดข้อผิดพลาด กรุณาลองใหม่', 'error');
        }
    }

    async handleRegister(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        
        const userData = {
            id: Date.now().toString(),
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            username: document.getElementById('username').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            password: document.getElementById('password').value,
            confirmPassword: document.getElementById('confirmPassword').value,
            terms: document.getElementById('terms').checked
        };

        // Validation
        if (!this.validateRegistration(userData)) {
            return;
        }

        try {
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const existingUser = users.find(u => u.username === userData.username || u.email === userData.email);

            if (existingUser) {
                this.showNotification('ชื่อผู้ใช้หรืออีเมลนี้มีอยู่แล้ว', 'error');
                return;
            }

            const newUser = {
                ...userData,
                fullName: `${userData.firstName} ${userData.lastName}`,
                createdAt: new Date().toISOString(),
                role: 'user'
            };

            delete newUser.confirmPassword;
            delete newUser.terms;

            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));

            this.showNotification('สมัครสมาชิกสำเร็จ!', 'success');
            setTimeout(() => window.location.href = 'login.html', 2000);
        } catch (error) {
            this.showNotification('เกิดข้อผิดพลาด กรุณาลองใหม่', 'error');
        }
    }

    validateRegistration(userData) {
        if (!userData.firstName || !userData.lastName || !userData.username || !userData.email || !userData.phone || !userData.password) {
            this.showNotification('กรุณากรอกข้อมูลให้ครบถ้วน', 'error');
            return false;
        }

        if (userData.password !== userData.confirmPassword) {
            this.showNotification('รหัสผ่านไม่ตรงกัน', 'error');
            return false;
        }

        if (userData.password.length < 6) {
            this.showNotification('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร', 'error');
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userData.email)) {
            this.showNotification('กรุณากรอกอีเมลให้ถูกต้อง', 'error');
            return false;
        }

        const phoneRegex = /^[0-9]{9,10}$/;
        if (!phoneRegex.test(userData.phone.replace(/[-\s]/g, ''))) {
            this.showNotification('กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง', 'error');
            return false;
        }

        if (!userData.terms) {
            this.showNotification('กรุณายอมรับเงื่อนไขการใช้งาน', 'error');
            return false;
        }

        return true;
    }

    handleLogout() {
        if (confirm('คุณต้องการออกจากระบบหรือไม่?')) {
            localStorage.removeItem('userSession');
            sessionStorage.removeItem('userSession');
            this.currentUser = null;
            window.location.href = 'login.html';
        }
    }

    // Car Management Methods
    loadCars() {
        const cars = JSON.parse(localStorage.getItem('cars') || '[]');
        this.cars = cars;
        this.displayCars(cars);
    }

    displayCars(cars) {
        const container = document.getElementById('carsGrid') || document.querySelector('.cars-grid');
        if (!container) return;

        container.innerHTML = cars.map(car => this.createCarCard(car)).join('');
    }

    createCarCard(car) {
        return `
            <div class="car-card" data-car-id="${car.id}">
                <div class="car-image">
                    <img src="${car.image || 'https://via.placeholder.com/400x300'}" alt="${car.name}">
                    ${car.discount ? `<div class="discount-badge">-${car.discount}%</div>` : ''}
                </div>
                <div class="car-info">
                    <h3>${car.name}</h3>
                    <div class="car-details">
                        <span><i class="fas fa-tachometer-alt"></i> ${car.mileage || '0'} กม.</span>
                        <span><i class="fas fa-gas-pump"></i> ${car.fuel || 'เบนซิน'}</span>
                    </div>
                    <div class="car-price">
                        ${car.oldPrice ? `<span class="old-price">฿${car.oldPrice.toLocaleString()}</span>` : ''}
                        <span class="new-price">฿${car.price.toLocaleString()}</span>
                    </div>
                    <button class="btn btn-car" onclick="app.showCarDetails('${car.id}')">ดูรายละเอียด</button>
                </div>
            </div>
        `;
    }

    showCarDetails(carId) {
        const car = this.cars.find(c => c.id === carId);
        if (!car) return;

        this.showCarModal(car);
    }

    showCarModal(car) {
        // Remove existing modal
        const existingModal = document.querySelector('.car-modal');
        if (existingModal) existingModal.remove();

        const modal = document.createElement('div');
        modal.className = 'car-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>${car.name}</h2>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <img src="${car.image || 'https://via.placeholder.com/400x300'}" alt="${car.name}">
                        <div class="modal-info">
                            <div class="modal-price">฿${car.price.toLocaleString()}</div>
                            <div class="modal-details">
                                <p><i class="fas fa-tachometer-alt"></i> ${car.mileage || '0'} กม.</p>
                                <p><i class="fas fa-gas-pump"></i> ${car.fuel || 'เบนซิน'}</p>
                                <p><i class="fas fa-check-circle"></i> รับประกันเครื่องยนต์ 1 ปี</p>
                                <p><i class="fas fa-check-circle"></i> ประกันภัยฟรี 1 ปี</p>
                            </div>
                            <div class="modal-actions">
                                ${this.currentUser ? 
                                    `<button class="btn btn-primary" onclick="app.contactSeller('${car.id}')">ติดต่อผู้ขาย</button>
                                     <button class="btn btn-secondary" onclick="app.requestTestDrive('${car.id}')">ทดลองขับ</button>` :
                                    `<button class="btn btn-primary" onclick="app.showLoginPrompt()">เข้าสู่ระบบเพื่อติดต่อ</button>`
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        this.setupModalEvents(modal);
    }

    setupModalEvents(modal) {
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');

        closeBtn.addEventListener('click', () => modal.remove());
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) modal.remove();
        });

        // Escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    }

    contactSeller(carId) {
        const modal = document.querySelector('.car-modal');
        if (modal) modal.remove();
        
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
        this.showNotification('กรุณากรอกข้อมูลเพื่อติดต่อผู้ขาย', 'info');
    }

    requestTestDrive(carId) {
        const modal = document.querySelector('.car-modal');
        if (modal) modal.remove();
        
        this.showNotification('จะมีผู้ติดต่อกลับเพื่อนัดวันทดลองขับ', 'success');
    }

    showLoginPrompt() {
        const modal = document.querySelector('.car-modal');
        if (modal) modal.remove();
        
        this.showNotification('กรุณาเข้าสู่ระบบเพื่อติดต่อผู้ขาย', 'info');
        setTimeout(() => window.location.href = 'login.html', 1500);
    }

    // Dashboard Methods
    loadDashboardData() {
        if (!this.currentUser) return;

        const userCars = JSON.parse(localStorage.getItem('userCars') || '[]');
        const myCars = userCars.filter(car => car.userId === this.currentUser.userId);

        // Update stats
        this.updateDashboardStats(myCars);
        
        // Update recent cars
        this.updateRecentCars(myCars);
    }

    updateDashboardStats(cars) {
        const stats = {
            totalCars: cars.length,
            totalViews: cars.reduce((sum, car) => sum + (car.views || 0), 0),
            totalMessages: Math.floor(Math.random() * 20),
            totalSales: cars.filter(car => car.status === 'sold').length
        };

        Object.keys(stats).forEach(key => {
            const element = document.getElementById(key);
            if (element) {
                element.textContent = stats[key];
            }
        });
    }

    updateRecentCars(cars) {
        const container = document.getElementById('recentCars');
        if (!container) return;

        if (cars.length === 0) {
            container.innerHTML = '<p>ยังไม่มีรถที่ลงประกาศ</p>';
            return;
        }

        container.innerHTML = cars.slice(0, 3).map(car => `
            <div class="car-item">
                <img src="${car.image || 'https://via.placeholder.com/120x90'}" alt="${car.name}" class="car-item-image">
                <div class="car-item-info">
                    <h3>${car.name}</h3>
                    <div class="car-item-details">
                        <span><i class="fas fa-tachometer-alt"></i> ${car.mileage || '0'} กม.</span>
                        <span><i class="fas fa-gas-pump"></i> ${car.fuel || 'เบนซิน'}</span>
                    </div>
                    <div class="car-item-price">฿${car.price ? car.price.toLocaleString() : '0'}</div>
                </div>
                <div class="car-item-actions">
                    <span class="car-item-status ${this.getStatusClass(car.status)}">
                        ${this.getStatusText(car.status)}
                    </span>
                </div>
            </div>
        `).join('');
    }

    getStatusClass(status) {
        const statusClasses = {
            'sold': 'status-sold',
            'pending': 'status-pending',
            'active': 'status-active'
        };
        return statusClasses[status] || 'status-active';
    }

    getStatusText(status) {
        const statusTexts = {
            'sold': 'ขายแล้ว',
            'pending': 'รอดำเนินการ',
            'active': 'กำลังขาย'
        };
        return statusTexts[status] || 'กำลังขาย';
    }

    // UI Methods
    showNotification(message, type = 'info') {
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) existingNotification.remove();

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;

        const colors = {
            success: 'linear-gradient(45deg, #27ae60, #2ecc71)',
            error: 'linear-gradient(45deg, #e74c3c, #c0392b)',
            info: 'linear-gradient(45deg, #3498db, #2980b9)'
        };

        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            background: ${colors[type] || colors.info};
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    setupAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe elements
        document.querySelectorAll('.car-card, .feature-card').forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `all 0.6s ease ${index * 0.1}s`;
            observer.observe(el);
        });
    }

    setupNavigation() {
        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Mobile menu toggle
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            document.querySelectorAll('.nav-menu a').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
        }

        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            if (header && window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.15)';
            } else if (header) {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            }
        });
    }
}

// Initialize app
const app = new CarSaleApp();

// Export for global access
window.app = app;

// Social login functions
window.socialLogin = function(provider) {
    app.showNotification(`กำลังเชื่อมต่อกับ ${provider}...`, 'info');
    
    setTimeout(() => {
        const session = {
            userId: 'social_' + provider,
            username: provider + '_user',
            email: `user@${provider}.com`,
            fullName: `${provider} User`,
            loginTime: new Date().toISOString(),
            provider: provider
        };
        
        sessionStorage.setItem('userSession', JSON.stringify(session));
        app.showNotification('เข้าสู่ระบบสำเร็จ!', 'success');
        
        setTimeout(() => window.location.href = 'dashboard.html', 1500);
    }, 2000);
};

// Utility functions
window.showForgotPassword = function() {
    const email = prompt('กรุณากรอกอีเมลของคุณ:');
    if (email) {
        app.showNotification('ส่งลิงก์รีเซ็ตรหัสผ่านไปยังอีเมลแล้ว', 'success');
    }
};

window.showRegister = function() {
    window.location.href = 'register.html';
};

window.showSection = function(section) {
    document.querySelectorAll('.sidebar-menu a').forEach(link => {
        link.classList.remove('active');
    });
    event.target.classList.add('active');
    app.showNotification(`กำลังโหลดส่วน ${section}...`, 'info');
};
