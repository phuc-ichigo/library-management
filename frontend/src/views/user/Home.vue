<template>
  <div class="home-page pb-5">
    <!-- LARGE SCREEN-WIDE HERO BANNER -->
    <div class="row align-items-center text-white rounded-5 p-5 shadow-lg overflow-hidden position-relative mb-5 hero-gradient">
      <!-- Ambient Animated Blobs -->
      <div class="position-absolute rounded-circle animate-blob" style="width: 300px; height: 300px; background: rgba(13, 148, 136, 0.1); filter: blur(80px); right: -50px; top: -50px; z-index: 1;"></div>
      <div class="position-absolute rounded-circle animate-blob-delay" style="width: 450px; height: 450px; background: rgba(59, 130, 246, 0.08); filter: blur(100px); left: -100px; bottom: -100px; z-index: 1;"></div>
      
      <div class="col-12 col-md-8 position-relative" style="z-index: 2;">
        <!-- Badge -->
        <span v-if="authStore.isAuthenticated" class="badge bg-teal-subtle text-teal border border-teal-subtle rounded-pill px-3 py-2 mb-4 d-inline-flex align-items-center gap-2">
          <span class="spinner-grow spinner-grow-sm text-teal" style="width: 8px; height: 8px;" role="status"></span>
          Chào mừng trở lại, {{ authStore.user?.ten || authStore.user?.hoTenNV }}! 👋
        </span>
        <span v-else class="badge bg-teal-gradient rounded-pill px-3 py-2 mb-4 d-inline-flex align-items-center gap-2">
          <i class="bi bi-stars"></i> Thư Viện Thế Hệ Mới
        </span>

        <h1 class="display-4 fw-black text-gradient mb-3">
          TRI THỨC VÔ TẬN
        </h1>
        <p class="lead text-light opacity-75 mb-4" style="max-width: 550px; font-size: 15px; line-height: 1.6;">
          Khám phá và mượn hàng ngàn đầu sách trực tuyến 24/7. Trải nghiệm học tập và nghiên cứu dễ dàng hơn bao giờ hết cùng thư viện của chúng tôi.
        </p>

        <div class="d-flex gap-3">
          <button @click="goToCatalog" class="btn btn-teal-gradient rounded-pill px-4 py-3 fw-bold shadow d-flex align-items-center gap-2" style="font-size: 13px;">
            Khám Phá Ngay <i class="bi bi-arrow-right"></i>
          </button>
          <router-link v-if="authStore.isAuthenticated" to="/history" class="btn btn-outline-light rounded-pill px-4 py-3 fw-bold d-flex align-items-center gap-2" style="font-size: 13px;">
            <i class="bi bi-clock-history"></i> Lịch sử mượn
          </router-link>
        </div>
      </div>

      <!-- Right Side Visual -->
      <div class="col-12 col-md-4 d-none d-md-flex align-items-center justify-content-center position-relative" style="z-index: 2;">
        <div class="animate-floating">
          <div class="banner-glass-card rounded-5 p-4 shadow-lg text-center text-white" @mousemove="handleMouseMove">
            <div class="card-glow-effect"></div>
            <div class="icon-wrapper rounded-4 shadow-lg d-flex align-items-center justify-content-center mx-auto mb-3 text-white">
              <i class="bi bi-book-half fs-2"></i>
            </div>
            <h4 class="fw-bold tracking-wider mb-0 card-title-text">LibVie</h4>
            <span class="card-subtitle-text mt-1 d-block">ĐỌC SÁCH TIỆN LỢI</span>
            <hr class="card-divider my-3">
            <div class="row g-2 small card-stats-container">
              <div class="col-6 text-center border-end border-white border-opacity-10">
                <span class="d-block fw-bold stat-value">24/7</span>
                <span class="stat-label">Mở cửa</span>
              </div>
              <div class="col-6 text-center">
                <span class="d-block fw-bold stat-value">Miễn phí</span>
                <span class="stat-label">Thành viên</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- READER BENEFITS SECTION -->
    <div class="mb-5 py-2">
      <div class="text-center mb-4">
        <h3 class="fw-bold text-dark mt-1">Trải nghiệm dịch vụ mượn sách tối ưu</h3>
      </div>
      <div class="row g-4">
        <div class="col-12 col-md-4">
          <div class="card h-100 border-0 shadow-sm rounded-4 p-4 text-center hover-lift bg-white">
            <div class="rounded-circle bg-teal-subtle text-teal d-flex align-items-center justify-content-center mx-auto mb-3" style="width: 72px; height: 72px;">
              <i class="bi bi-clock-fill fs-2 animate-pulse"></i>
            </div>
            <h5 class="fw-bold text-dark mb-2" style="font-size: 15px;">Truy Cập 24/7</h5>
          </div>
        </div>
        <div class="col-12 col-md-4">
          <div class="card h-100 border-0 shadow-sm rounded-4 p-4 text-center hover-lift bg-white">
            <div class="rounded-circle bg-blue bg-opacity-10 text-blue d-flex align-items-center justify-content-center mx-auto mb-3" style="width: 72px; height: 72px; color: #3b82f6 !important; background-color: rgba(59, 130, 246, 0.1) !important;">
              <i class="bi bi-bookmark-star-fill fs-2 animate-bounce"></i>
            </div>
            <h5 class="fw-bold text-dark mb-2" style="font-size: 15px;">Quản Lý Trực Quan</h5>
          </div>
        </div>
        <div class="col-12 col-md-4">
          <div class="card h-100 border-0 shadow-sm rounded-4 p-4 text-center hover-lift bg-white">
            <div class="rounded-circle bg-warning bg-opacity-10 text-warning d-flex align-items-center justify-content-center mx-auto mb-3" style="width: 72px; height: 72px;">
              <i class="bi bi-shield-fill-check fs-2"></i>
            </div>
            <h5 class="fw-bold text-dark mb-2" style="font-size: 15px;">Mượn Nhiều Hơn</h5>
          </div>
        </div>
      </div>
    </div>

    <!-- MAIN UPDATES SECTION -->
    <div class="mb-5">
      <div class="d-flex justify-content-between align-items-end mb-4 border-bottom pb-2">
        <h4 class="fw-bold text-dark border-start border-4 border-teal ps-3 mb-0 d-flex align-items-center gap-2" style="font-size: 24px;">
          Các sách mới
        </h4>
        <router-link to="/books" class="text-teal small fw-bold text-decoration-none hover-underline d-flex align-items-center" style="font-size: 16px;">
          Xem tất cả <i class="bi bi-arrow-right ms-1"></i>
        </router-link>
      </div>

      <div v-if="isLoading" class="text-center py-5">
        <div class="spinner-border text-teal" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-3 text-muted small fw-semibold">Đang tải dữ liệu thư viện...</p>
      </div>

      <div v-else-if="recentBooks.length === 0" class="text-center py-5 text-muted small border border-dashed rounded-4 bg-light">
        Chưa có sách nào khả dụng trong hệ thống.
      </div>

      <div v-else class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-4">
        <div v-for="book in recentBooks" :key="book._id" class="col">
          <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden position-relative hover-lift cursor-pointer bg-white" @click="$router.push(`/books/${book._id}`)">
            <!-- Book Cover Frame with Overlay on Hover -->
            <div class="d-flex align-items-center justify-content-center p-3 bg-light position-relative text-center overflow-hidden" style="height: 220px;">
              <img :src="getImageUrl(book.hinhAnh)" class="img-fluid rounded shadow-sm hover-zoom" :alt="book.tenSach" @error="handleImageError" style="height: 100%; object-fit: contain; transition: transform 0.3s ease;">
              
              <!-- Image Hover Overlay -->
              <div class="book-card-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style="background: rgba(15, 23, 42, 0.65); opacity: 0; transition: opacity 0.3s ease;">
                <span class="btn btn-light btn-sm rounded-pill fw-bold text-teal px-3 py-2 shadow d-flex align-items-center gap-1.5" style="font-size: 11px;">
                  <i class="bi bi-eye-fill"></i> Chi Tiết
                </span>
              </div>

              <!-- Status badge -->
              <div class="position-absolute" style="top: 10px; right: 10px; z-index: 10;">
                <span v-if="book.soQuyenHienTai > 0" class="badge bg-success-subtle text-success border border-success-subtle px-2 py-1 rounded shadow-sm" style="font-size: 10px;">
                  Còn sách
                </span>
                <span v-else class="badge bg-danger-subtle text-danger border border-danger-subtle px-2 py-1 rounded shadow-sm" style="font-size: 10px;">
                  Hết sách
                </span>
              </div>
            </div>

            <!-- Info details -->
            <div class="card-body p-3 text-start d-flex flex-column justify-content-between">
              <div>
                <h6 class="card-title fw-bold text-dark mb-1 text-truncate hover-text-teal" :title="book.tenSach" style="font-size: 13px;">{{ book.tenSach }}</h6>
                <div class="text-muted small mb-3 text-truncate" style="font-size: 11px;">{{ book.tacGia }}</div>
              </div>
              <div class="pt-2 border-top d-flex align-items-center justify-content-between">
                <span class="badge bg-light text-teal fw-bold px-2 py-1 rounded" style="background-color: rgba(13, 148, 136, 0.08) !important; color: #0d9488 !important; font-size: 11px;">{{ formatPrice(book.donGia) }}đ</span>
                <span class="small text-muted" style="font-size: 10px;">{{ book.namXuatBan }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../store/auth.store';
import api from '../../services/api';

const router = useRouter();
const authStore = useAuthStore();

const recentBooks = ref([]);
const isLoading = ref(true);

const fetchRecentBooks = async () => {
    isLoading.value = true;
    try {
        const res = await api.get('/books', { params: { limit: 5 } });
        const allBooks = res.data?.data?.books || res.data?.data || res.data || [];
        recentBooks.value = Array.isArray(allBooks) ? allBooks.slice(0, 5) : [];
    } catch (error) {
        console.error("Lỗi Home:", error);
        recentBooks.value = [];
    } finally {
        isLoading.value = false;
    }
};

const formatPrice = (val) => {
    if (!val) return '0';
    return val.toLocaleString('vi-VN');
};

const goToCatalog = () => {
    router.push('/books');
};

const defaultImage = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%2250%22%20height%3D%2270%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2050%2070%22%20preserveAspectRatio%3D%22none%22%3E%3Crect%20width%3D%2250%22%20height%3D%2270%22%20fill%3D%22%23eeeeee%22%2F%3E%3Ctext%20text-anchor%3D%22middle%22%20x%3D%2225%22%20y%3D%2238%22%20style%3D%22fill%3A%23aaaaaa%3Bfont-weight%3Abold%3Bfont-size%3A10px%3Bfont-family%3AArial%2CHelvetica%2Csans-serif%22%3ENo%20Image%3C%2Ftext%3E%3C%2Fsvg%3E';

const getImageUrl = (path) => {
    if (!path) return defaultImage;
    if (path.startsWith('http') || path.startsWith('data:')) return path;
    const baseUrl = 'http://localhost:3000';
    return path.startsWith('/') ? `${baseUrl}${path}` : `${baseUrl}/${path}`;
};

const handleImageError = (e) => {
    e.target.src = defaultImage;
    e.target.onerror = null; 
};

const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
};

onMounted(() => {
    fetchRecentBooks();
});
</script>

<style scoped>
.hover-text-teal:hover {
  color: #0d9488 !important;
}
.text-teal {
  color: #0d9488 !important;
}
.border-teal {
  border-color: #0d9488 !important;
}
.bg-teal-subtle {
  background-color: rgba(13, 148, 136, 0.1) !important;
}
.bg-teal-gradient {
  background-color: #0d9488;
}
.btn-teal-gradient {
  background-color: #0d9488;
  border: none;
  color: white;
}
.btn-teal-gradient:hover {
  background-color: #0f766e;
  color: white;
}
.card:hover .book-card-overlay {
  opacity: 1 !important;
}
.card:hover .hover-zoom {
  transform: scale(1.05) rotate(1deg);
}
.hero-gradient {
  background-color: #0f172a;
}
.text-gradient {
  color: #ffffff;
}
.fw-black {
  font-weight: 900;
}

.banner-glass-card {
  width: 260px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  position: relative;
  overflow: hidden;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2), 
              inset 0 1px 1px rgba(255, 255, 255, 0.1);
}

.banner-glass-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -150%;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.05);
  transition: 0.8s;
  z-index: 1;
}

.banner-glass-card:hover::before {
  left: 150%;
}

.banner-glass-card:hover {
  transform: translateY(-8px) scale(1.05);
  background: rgba(255, 255, 255, 0.07);
  border-color: rgba(13, 148, 136, 0.4);
  box-shadow: 0 20px 40px rgba(13, 148, 136, 0.25),
              inset 0 1px 2px rgba(255, 255, 255, 0.2);
}

.card-glow-effect {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: inherit;
  background: rgba(13, 148, 136, 0.15);
  opacity: 0;
  transition: opacity 0.5s ease;
  pointer-events: none;
  z-index: 0;
}

.banner-glass-card:hover .card-glow-effect {
  opacity: 1;
}

.icon-wrapper {
  width: 60px;
  height: 60px;
  background-color: #0d9488;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.5s ease;
  z-index: 2;
  position: relative;
}

.banner-glass-card:hover .icon-wrapper {
  transform: rotateY(360deg) scale(1.1);
  box-shadow: 0 0 20px rgba(13, 148, 136, 0.6);
  background-color: #0f766e;
}

.card-title-text {
  font-family: 'Poppins', sans-serif;
  font-size: 1.25rem;
  letter-spacing: 0.05em;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  z-index: 2;
  position: relative;
}

.card-subtitle-text {
  color: #2dd4bf !important;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.15em;
  z-index: 2;
  position: relative;
}

.card-divider {
  border-color: rgba(255, 255, 255, 0.1) !important;
  z-index: 2;
  position: relative;
}

.card-stats-container {
  z-index: 2;
  position: relative;
}

.stat-value {
  color: #ffffff;
  font-size: 12px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.stat-label {
  color: rgba(255, 255, 255, 0.6);
  font-size: 10px;
}
</style>
