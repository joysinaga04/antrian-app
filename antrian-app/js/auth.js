// ============================================
// Auth.js — Authentication & Navigation
// ============================================

const Auth = {
  login(username, password) {
    const users = Utils.get('users');
    const hashed = Utils.hash(password);
    const user = users.find(u => u.username === username && u.password === hashed);
    if (user) {
      Utils.setOne('currentUser', { id: user.id, nama: user.nama, role: user.role, username: user.username });
      return { success: true, user };
    }
    return { success: false, message: 'Username atau password salah' };
  },

  logout() {
    localStorage.removeItem('currentUser');
    window.location.href = this.getBasePath() + 'login.html';
  },

  getCurrentUser() {
    return Utils.getOne('currentUser');
  },

  isLoggedIn() {
    return !!this.getCurrentUser();
  },

  requireAuth(allowedRoles) {
    const user = this.getCurrentUser();
    if (!user) { window.location.href = this.getBasePath() + 'login.html'; return null; }
    if (allowedRoles && !allowedRoles.includes(user.role)) {
      window.location.href = this.getBasePath() + 'index.html';
      return null;
    }
    return user;
  },

  getBasePath() {
    const path = window.location.pathname;
    if (path.includes('/admin/') || path.includes('/dokter/') || path.includes('/pasien/') || path.includes('/display/')) return '../';
    return '';
  },

  getDokterForUser(userId) {
    return Utils.get('dokter').find(d => d.user_id === userId);
  },

  // --- Render Sidebar Navigation ---
  renderSidebar(activePage) {
    const user = this.getCurrentUser();
    if (!user) return;
    const base = this.getBasePath();
    const initials = user.nama.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();

    let navItems = '';
    if (user.role === 'admin') {
      navItems = `
        <div class="nav-label">Menu Utama</div>
        <a href="${base}admin/dashboard.html" class="${activePage === 'admin-dashboard' ? 'active' : ''}"><span class="nav-icon">📊</span> Dashboard</a>
        <a href="${base}admin/monitor.html" class="${activePage === 'admin-monitor' ? 'active' : ''}"><span class="nav-icon">📺</span> Monitor Antrian</a>
        <div class="nav-label">Kelola Data</div>
        <a href="${base}admin/kelola-poli.html" class="${activePage === 'admin-poli' ? 'active' : ''}"><span class="nav-icon">🏥</span> Kelola Poli</a>
        <a href="${base}admin/kelola-dokter.html" class="${activePage === 'admin-dokter' ? 'active' : ''}"><span class="nav-icon">👨‍⚕️</span> Kelola Dokter</a>
        <div class="nav-label">Laporan</div>
        <a href="${base}admin/laporan.html" class="${activePage === 'admin-laporan' ? 'active' : ''}"><span class="nav-icon">📋</span> Laporan Harian</a>
        <div class="nav-label">Lainnya</div>
        <a href="${base}display/monitor.html" target="_blank"><span class="nav-icon">🖥️</span> Display Monitor</a>
      `;
    } else if (user.role === 'dokter') {
      navItems = `
        <div class="nav-label">Menu Utama</div>
        <a href="${base}dokter/dashboard.html" class="${activePage === 'dokter-dashboard' ? 'active' : ''}"><span class="nav-icon">📊</span> Dashboard</a>
        <a href="${base}dokter/pasien-hari-ini.html" class="${activePage === 'dokter-pasien' ? 'active' : ''}"><span class="nav-icon">👥</span> Pasien Hari Ini</a>
      `;
    }

    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.innerHTML = `
        <div class="sidebar-header">
          <div class="logo">
            <div class="logo-icon">🏥</div>
            <div>
              <div class="logo-text">AntrianKu</div>
              <div class="logo-sub">UPT Puskesmas Pariwisata Bukit Lawang</div>
            </div>
          </div>
        </div>
        <nav class="sidebar-nav">${navItems}</nav>
        <div class="sidebar-footer">
          <div class="user-info">
            <div class="user-avatar">${initials}</div>
            <div>
              <div class="user-name">${user.nama}</div>
              <div class="user-role">${user.role}</div>
            </div>
          </div>
          <a href="#" onclick="Auth.logout();return false;" style="color:#ef4444;padding:10px 12px;display:flex;align-items:center;gap:12px;font-size:0.9rem;"><span class="nav-icon">🚪</span> Logout</a>
        </div>
      `;
    }
  },

  // --- Render Top Navigation (for pasien/public) ---
  renderTopNav(activePage) {
    const user = this.getCurrentUser();
    const base = this.getBasePath();
    const nav = document.getElementById('topnav');
    if (!nav) return;

    let links = '';
    if (user) {
      if (user.role === 'pasien' || user.role === 'admin' || user.role === 'dokter') {
        const home = user.role === 'admin' ? `${base}admin/dashboard.html` : user.role === 'dokter' ? `${base}dokter/dashboard.html` : `${base}pasien/ambil-antrian.html`;
        links = `<a href="${home}">Dashboard</a>`;
      }
      links += `<a href="#" onclick="Auth.logout();return false;" class="btn btn-sm btn-outline">Logout</a>`;
    } else {
      links = `
        <a href="${base}index.html" class="${activePage === 'home' ? 'active' : ''}">Beranda</a>
        <a href="${base}login.html" class="btn btn-sm btn-primary">Masuk</a>
      `;
    }

    nav.innerHTML = `
      <a href="${base}index.html" class="nav-brand"><span class="brand-icon">🏥</span> Puskesmas Bukit Lawang</a>
      <div class="nav-links">${links}</div>
    `;
  }
};
