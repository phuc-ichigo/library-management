<template>
  <div class="d-flex vh-100 overflow-hidden bg-slate-50 font-sans text-slate-800">
    
    <!-- Sidebar Overlay for mobile -->
    <div 
      v-if="isSidebarOpen" 
      class="position-fixed inset-0 bg-dark bg-opacity-50 z-40 d-md-none backdrop-blur"
      @click="toggleSidebar">
    </div>

    <!-- Sidebar -->
    <aside 
      class="admin-sidebar bg-slate-900 text-white d-flex flex-column z-50 flex-shrink-0 transition-all shadow-lg"
      :class="[isSidebarOpen ? 'sidebar-expanded' : 'sidebar-collapsed']">
      
      <!-- Brand Header -->
      <div class="sidebar-brand d-flex align-items-center justify-content-between p-3 border-bottom border-slate-800">
        <router-link to="/admin" class="text-decoration-none d-flex align-items-center gap-3 overflow-hidden text-white">
          <div class="brand-icon rounded-3 bg-teal d-flex align-items-center justify-content-center text-white flex-shrink-0 shadow-sm" style="width: 38px; height: 38px; background-color: #0d9488;">
            <i class="bi bi-shield-lock-fill fs-5"></i>
          </div>
          <div v-if="isSidebarOpen" class="brand-text text-truncate">
            <h6 class="fw-bold mb-0 fs-5 tracking-wide text-white" style="letter-spacing: 0.5px;">Trang quản trị</h6>
          </div>
        </router-link>

        <button class="btn btn-sm text-slate-400 hover-text-white d-md-none border-0 p-1" @click="toggleSidebar">
          <i class="bi bi-x-lg fs-5"></i>
        </button>
      </div>

      <!-- Navigation Links -->
      <div class="sidebar-menu flex-grow-1 overflow-y-auto p-3 custom-scrollbar">
        
        <div v-if="isSidebarOpen" class="menu-label text-uppercase text-slate-400 fw-bold mb-2 px-2" style="font-size: 10px; letter-spacing: 1px;">
          Bảng Điều Khiển
        </div>

        <ul class="nav nav-pills flex-column gap-1 mb-4">
          <li class="nav-item">
            <router-link to="/admin" class="nav-link admin-nav-link d-flex align-items-center gap-3 rounded-3 px-3 py-2.5 text-slate-300" exact-active-class="active">
              <i class="bi bi-grid-1x2-fill fs-5 me-1"></i>
              <span v-if="isSidebarOpen" class="text-truncate fw-medium small">Tổng Quan</span>
            </router-link>
          </li>
        </ul>

        <div v-if="isSidebarOpen" class="menu-label text-uppercase text-slate-400 fw-bold mb-2 px-2" style="font-size: 10px; letter-spacing: 1px;">
          Quản Lý Kho & Độc Giả
        </div>

        <ul class="nav nav-pills flex-column gap-1 mb-4">
          <li class="nav-item">
            <router-link to="/admin/books" class="nav-link admin-nav-link d-flex align-items-center gap-3 rounded-3 px-3 py-2.5 text-slate-300" active-class="active">
              <i class="bi bi-journal-bookmark-fill fs-5 me-1"></i>
              <span v-if="isSidebarOpen" class="text-truncate fw-medium small">Kho Sách</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/admin/borrows" class="nav-link admin-nav-link d-flex align-items-center gap-3 rounded-3 px-3 py-2.5 text-slate-300" active-class="active">
              <i class="bi bi-card-checklist fs-5 me-1"></i>
              <span v-if="isSidebarOpen" class="text-truncate fw-medium small">Mượn / Trả Sách</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/admin/readers" class="nav-link admin-nav-link d-flex align-items-center gap-3 rounded-3 px-3 py-2.5 text-slate-300" active-class="active">
              <i class="bi bi-people-fill fs-5 me-1"></i>
              <span v-if="isSidebarOpen" class="text-truncate fw-medium small">Độc Giả</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/admin/publishers" class="nav-link admin-nav-link d-flex align-items-center gap-3 rounded-3 px-3 py-2.5 text-slate-300" active-class="active">
              <i class="bi bi-building fs-5 me-1"></i>
              <span v-if="isSidebarOpen" class="text-truncate fw-medium small">Nhà Xuất Bản</span>
            </router-link>
          </li>
        </ul>

        <div v-if="isSidebarOpen" class="menu-label text-uppercase text-slate-400 fw-bold mb-2 px-2" style="font-size: 10px; letter-spacing: 1px;">
          Hệ Thống
        </div>

        <ul class="nav nav-pills flex-column gap-1">
          <li class="nav-item">
            <router-link to="/admin/settings" class="nav-link admin-nav-link d-flex align-items-center gap-3 rounded-3 px-3 py-2.5 text-slate-300" active-class="active">
              <i class="bi bi-gear-fill fs-5 me-1"></i>
              <span v-if="isSidebarOpen" class="text-truncate fw-medium small">Cài Đặt Quy Định</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/" class="nav-link admin-nav-link text-emerald-400 d-flex align-items-center gap-3 rounded-3 px-3 py-2.5" style="color: #34d399;">
              <i class="bi bi-box-arrow-up-right fs-5 me-1"></i>
              <span v-if="isSidebarOpen" class="text-truncate fw-medium small">Xem Trang Khách</span>
            </router-link>
          </li>
        </ul>

      </div>

      <!-- User Info & Logout Footer -->
      <div class="sidebar-footer p-3 border-top border-slate-800 bg-slate-950">
        <div class="d-flex align-items-center justify-content-between">
          <div class="d-flex align-items-center gap-2 overflow-hidden">
            <div class="rounded-circle bg-teal text-white fw-bold d-flex align-items-center justify-content-center flex-shrink-0 shadow-sm" style="width: 36px; height: 36px; background-color: #0d9488;">
              {{ adminInitials }}
            </div>
            <div v-if="isSidebarOpen" class="text-truncate">
              <div class="fw-bold text-white small leading-tight text-truncate">{{ authStore.user?.hoTenNV || 'Thủ thư' }}</div>
              <span class="badge bg-teal-subtle text-teal-300 p-0" style="font-size: 10px; color: #5eead4;">
                {{ authStore.user?.chucVu || 'Quản trị' }}
              </span>
            </div>
          </div>

          <button 
            @click="handleLogout" 
            class="btn btn-sm btn-outline-danger border-0 rounded-2 p-2 text-red-400 hover-bg-red-500" 
            title="Đăng xuất khỏi hệ thống">
            <i class="bi bi-box-arrow-right fs-5"></i>
          </button>
        </div>
      </div>

    </aside>

    <!-- Main Content Wrapper -->
    <div class="flex-grow-1 d-flex flex-column min-w-0 vh-100 overflow-y-auto">
      
      <!-- Top Navigation Bar -->
      <header class="bg-white border-bottom sticky-top z-30 px-3 px-md-4 py-2.5 d-flex align-items-center justify-content-between shadow-xs" style="height: 64px;">
        
        <div class="d-flex align-items-center gap-3">
          <button class="btn btn-light btn-sm rounded-3 border d-flex align-items-center justify-content-center p-2 text-slate-600" @click="toggleSidebar" title="Thu gọn / Mở rộng Sidebar">
            <i class="bi bi-list fs-5"></i>
          </button>

          <div class="d-none d-sm-flex align-items-center gap-2 text-slate-500 small">
            <span class="fw-semibold text-slate-800">{{ currentRouteName }}</span>
          </div>
        </div>

        <div class="d-flex align-items-center gap-2 gap-md-3">
          
          <!-- Home page button -->
          <router-link to="/" class="btn btn-sm border-teal text-teal hover-bg-teal-light rounded-pill px-3 py-1.5 fw-bold d-flex align-items-center gap-1.5 shadow-2xs" style="color: #0d9488; border-color: #0d9488; background-color: #f0fdfa;">
            <i class="bi bi-house-door-fill"></i>
            <span>Về Trang Chủ</span>
          </router-link>

          <!-- Profile Menu -->
          <div class="dropdown position-relative">
            <button 
              class="btn btn-white border rounded-pill px-3 py-1.5 d-flex align-items-center gap-2 shadow-xs" 
              type="button" 
              @click="isDropdownOpen = !isDropdownOpen">
              <i class="bi bi-person-circle fs-5 text-teal" style="color: #0d9488;"></i>
              <span class="small fw-bold text-slate-700 d-none d-sm-inline">{{ authStore.user?.hoTenNV || 'Quản trị viên' }}</span>
              <i class="bi bi-chevron-down text-slate-400 fs-7"></i>
            </button>

            <ul class="dropdown-menu dropdown-menu-end position-absolute shadow-md border-slate-200 rounded-3 p-2 mt-2" :class="{ show: isDropdownOpen }" style="min-width: 200px; right: 0; left: auto;">
              <li class="px-3 py-2 border-bottom mb-1">
                <div class="fw-bold text-slate-800 small">{{ authStore.user?.hoTenNV }}</div>
                <div class="text-slate-500 text-truncate" style="font-size: 11px;">Chức vụ: {{ authStore.user?.chucVu || 'N/A' }}</div>
              </li>
              <li>
                <router-link to="/admin/profile" class="dropdown-item rounded-2 py-2 small fw-semibold text-slate-700 d-flex align-items-center gap-2" @click="isDropdownOpen = false">
                  <i class="bi bi-person-vcard text-teal" style="color: #0d9488;"></i> Hồ sơ tài khoản
                </router-link>
              </li>
              <li>
                <router-link to="/admin/settings" class="dropdown-item rounded-2 py-2 small fw-semibold text-slate-700 d-flex align-items-center gap-2" @click="isDropdownOpen = false">
                  <i class="bi bi-gear text-slate-500"></i> Cài đặt quy định
                </router-link>
              </li>
              <li><hr class="dropdown-divider my-1"></li>
              <li>
                <button class="dropdown-item rounded-2 py-2 small fw-semibold text-red-600 d-flex align-items-center gap-2 w-100 border-0 bg-transparent text-start" @click="handleLogout" style="color: #dc2626;">
                  <i class="bi bi-box-arrow-right"></i> Đăng xuất
                </button>
              </li>
            </ul>
          </div>

        </div>

      </header>

      <!-- Main Content Canvas -->
      <main class="flex-grow-1 p-3 p-md-4 p-xl-5 bg-slate-100">
        <router-view v-slot="{ Component }">
          <transition name="fade-slide" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>



    </div>

  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../store/auth.store';
import { useNotificationStore } from '../store/notification.store';
import notify from '../utils/notify';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const notifStore = useNotificationStore();

const isSidebarOpen = ref(true);
const isDropdownOpen = ref(false);
const isNotifOpen = ref(false);

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};

const currentDateStr = computed(() => {
  const now = new Date();
  return now.toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: '2-digit', day: '2-digit' });
});

const adminInitials = computed(() => {
  const name = authStore.user?.hoTenNV || 'A';
  const words = name.trim().split(' ');
  return words[words.length - 1].charAt(0).toUpperCase();
});

const currentRouteName = computed(() => {
  switch (route.name) {
    case 'Dashboard':
    case 'AdminDashboard': 
      return 'Bảng Điều Khiển Tổng Quan';
    case 'AdminBooks': 
      return 'Quản Lý Kho Sách';
    case 'AdminPublishers': 
      return 'Quản Lý Nhà Xuất Bản';
    case 'AdminReaders': 
      return 'Quản Lý Độc Giả';
    case 'AdminBorrows': 
      return 'Quản Lý Mượn Trả Sách';
    case 'AdminSettings': 
      return 'Cài Đặt Quy Định Thư Viện';
    case 'AdminProfile': 
      return 'Hồ Sơ Cá Nhân';
    default: 
      return 'Quản Trị Viên';
  }
});

const handleClickOutside = (e) => {
  if (isDropdownOpen.value && !e.target.closest('.dropdown')) {
    isDropdownOpen.value = false;
  }
  if (isNotifOpen.value && !e.target.closest('.admin-notif-dropdown')) {
    isNotifOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});

const handleLogout = async () => {
  const isConfirmed = await notify.confirm({
    title: 'Đăng xuất tài khoản?',
    text: 'Bạn có muốn đăng xuất khỏi hệ thống thư viện?',
    confirmText: 'Đăng xuất',
    cancelText: 'Quay lại',
    icon: null
  });
  if (isConfirmed) {
    isDropdownOpen.value = false;
    isNotifOpen.value = false;
    authStore.logout();
    router.push('/login');
  }
};
</script>

<style scoped>
/* Color Palette Standards (No Gradients) */
.bg-slate-50 { background-color: #f8fafc; }
.bg-slate-100 { background-color: #f1f5f9; }
.bg-slate-200 { background-color: #e2e8f0; }
.bg-slate-800 { background-color: #1e293b; }
.bg-slate-900 { background-color: #0f172a; }
.bg-slate-950 { background-color: #020617; }

.border-slate-800 { border-color: #1e293b !important; }
.border-slate-200 { border-color: #e2e8f0 !important; }

.text-slate-300 { color: #cbd5e1 !important; }
.text-slate-400 { color: #94a3b8 !important; }
.text-slate-500 { color: #64748b !important; }
.text-slate-600 { color: #475569 !important; }
.text-slate-700 { color: #334155 !important; }
.text-slate-800 { color: #1e293b !important; }

.backdrop-blur {
  backdrop-filter: blur(4px);
}

/* Sidebar Sizing & Transitions */
.admin-sidebar {
  transition: width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  height: 100vh;
  position: sticky;
  top: 0;
}

@media (min-width: 768px) {
  .sidebar-expanded { width: 250px; }
  .sidebar-collapsed { width: 72px; }
  
  /* Collapsed Sidebar Styles */
  .sidebar-collapsed .sidebar-brand {
    justify-content: center !important;
    padding-left: 0.5rem !important;
    padding-right: 0.5rem !important;
  }
  .sidebar-collapsed .sidebar-brand a {
    justify-content: center !important;
    width: 100%;
  }
  
  .sidebar-collapsed .sidebar-menu {
    padding-left: 0.5rem !important;
    padding-right: 0.5rem !important;
  }
  .sidebar-collapsed .admin-nav-link {
    justify-content: center;
    padding-left: 0 !important;
    padding-right: 0 !important;
    gap: 0 !important;
    border-left: none !important;
  }
  .sidebar-collapsed .admin-nav-link i {
    margin-right: 0 !important;
    margin-left: 0 !important;
  }
  
  .sidebar-collapsed .sidebar-footer {
    padding: 0.75rem 0.5rem !important;
  }
  .sidebar-collapsed .sidebar-footer > div {
    flex-direction: column !important;
    gap: 0.75rem;
    align-items: center !important;
    justify-content: center !important;
  }
}

@media (max-width: 767.98px) {
  .admin-sidebar {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    width: 260px;
  }
  .sidebar-collapsed { transform: translateX(-100%); }
  .sidebar-expanded { transform: translateX(0); }
}

/* Active Nav Links */
.admin-nav-link {
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
}

.admin-nav-link:hover {
  background-color: rgba(255, 255, 255, 0.08);
  color: #ffffff !important;
}

.admin-nav-link.active {
  background-color: #0d9488 !important;
  color: #ffffff !important;
  border-left-color: #2dd4bf;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
}

.shadow-xs {
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}

/* Transitions */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #334155;
  border-radius: 4px;
}
</style>
