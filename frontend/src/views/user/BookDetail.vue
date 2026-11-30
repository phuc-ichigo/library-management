<template>
  <div class="pt-3 text-start">
    <button class="btn btn-back btn-sm rounded-pill shadow-sm px-3 py-2 mb-4 d-inline-flex align-items-center fw-semibold" @click="router.go(-1)">
      <i class="bi bi-arrow-left me-2"></i> Quay lại
    </button>

    <div v-if="isLoading" class="text-center py-5 bg-white border border-light-subtle rounded-4 shadow-sm">
      <div class="spinner-border" style="color: #0d9488;" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-3 text-muted small fw-semibold">Đang tải thông tin sách...</p>
    </div>

    <div v-else-if="book" class="row g-4 align-items-start">
      <!-- Left Column: Image Box -->
      <div class="col-12 col-md-4 d-flex justify-content-center">
        <div class="book-img-container w-100 max-w-sm sticky-top" style="top: 110px; z-index: 10;">
          <img :src="getImageUrl(book.hinhAnh)" class="img-fluid rounded-4 shadow-sm w-100 object-fit-contain" style="max-height: 440px;" @error="handleImageError">
        </div>
      </div>

      <!-- Right Column: Details -->
      <div class="col-12 col-md-8">
        <div class="ps-md-3">
          <div class="mb-3">
            <span class="book-badge d-inline-flex align-items-center gap-1">
              <i class="bi bi-building"></i> {{ book.maNXB?.tenNXB || 'N/A' }}
            </span>
          </div>

          <h1 class="book-title mb-3">{{ book.tenSach }}</h1>
          <div class="text-secondary fw-semibold d-flex align-items-center gap-2 mb-4">
            <i class="bi bi-pen text-muted"></i> Tác giả: <span class="text-dark fw-bold">{{ book.tacGia }}</span>
          </div>

          <!-- Meta Grid -->
          <div class="row g-4 py-4 border-top border-bottom my-4">
            <div class="col-12 col-sm-4">
              <span class="meta-label">Đơn giá</span>
              <div class="meta-value-price mt-1">{{ formatCurrency(book.donGia) }}</div>
            </div>
            <div class="col-12 col-sm-4">
              <span class="meta-label">Số lượng trong kho</span>
              <div class="fw-bold mt-1" :class="book.soQuyenHienTai > 0 ? 'text-success' : 'text-danger'">
                <i :class="book.soQuyenHienTai > 0 ? 'bi bi-check-circle-fill' : 'bi bi-x-circle-fill'"></i>
                {{ book.soQuyenHienTai > 0 ? ` Còn ${book.soQuyenHienTai} cuốn` : ' Đã hết sách' }}
              </div>
            </div>
            <div class="col-12 col-sm-4">
              <span class="meta-label">Năm xuất bản</span>
              <div class="fw-bold text-dark mt-1">{{ book.namXuatBan || 'N/A' }}</div>
            </div>
          </div>

          <!-- Buttons -->
          <div class="d-flex align-items-center gap-3 mt-4">
            <button v-if="!authStore.isAdmin" class="btn btn-borrow d-flex align-items-center gap-2"
              :disabled="book.soQuyenHienTai <= 0 || cartStore.totalItems >= maxBorrowBooks"
              @click.stop="handleAddToCart(book)">
              <span v-if="book.soQuyenHienTai <= 0" class="d-flex align-items-center gap-1">
                <i class="bi bi-x-circle"></i> Đã Hết Sách
              </span>
              <span v-else class="d-flex align-items-center gap-2">
                <i class="bi bi-cart-plus-fill"></i> Mượn Sách Ngay
                <span v-if="cartStore.getQuantityInCart && cartStore.getQuantityInCart(book._id) > 0"
                  class="badge bg-danger rounded-pill px-2 py-1 align-middle ms-1">
                  {{ cartStore.getQuantityInCart(book._id) }}
                </span>
              </span>
            </button>
          </div>

          <!-- System Alert warning -->
          <div class="alert-custom d-flex gap-3 mt-4">
            <i class="bi bi-info-circle-fill shrink-0 mt-0.5" style="color: #0d9488; font-size: 1.1rem;"></i>
            <span>Độc giả vui lòng mang theo thẻ thư viện/CCCD đến thư viện để làm thủ tục nhận sách</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Not found state -->
    <div v-else class="text-center py-5 bg-white border border-light-subtle rounded-4 p-4 shadow-sm">
      <h4 class="fw-bold text-dark mb-2">Không tìm thấy thông tin sách</h4>
      <p class="text-muted small mb-4">Sách có thể đã bị xóa hoặc đường dẫn không chính xác.</p>
      <router-link to="/books" class="btn btn-borrow no-underline d-inline-flex align-items-center">
        Quay lại danh sách sách
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../../services/api';
import { useCartStore } from '../../store/cart.store';
import { useAuthStore } from '../../store/auth.store';

const route = useRoute();
const router = useRouter();
const cartStore = useCartStore();
const authStore = useAuthStore();

const book = ref(null);
const isLoading = ref(true);
const maxBorrowBooks = ref(5);

const fetchBookDetail = async () => {
    isLoading.value = true;
    try {
        const res = await api.get(`/books/${route.params.id}`);
        if (res.data?.success && res.data?.data) {
            book.value = res.data.data;
        } else {
            book.value = res.data; 
        }
    } catch (error) {
        console.error("Lỗi fetchBookDetail:", error);
        router.push('/books');
    } finally {
        isLoading.value = false;
    }
};

const fetchSettings = async () => {
    try {
        const res = await api.get('/settings');
        const settings = res.data?.data || res.data;
        if (settings) {
            maxBorrowBooks.value = settings.soSachMuonToiDa;
        }
    } catch (error) {
        console.error("Lỗi fetchSettings:", error);
    }
};

const handleAddToCart = (b) => {
    cartStore.addToCart(b, maxBorrowBooks.value);
};

const formatCurrency = (val) => {
    if (!val && val !== 0) return "0 ₫";
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);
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

onMounted(() => {
    fetchSettings();
    fetchBookDetail();
});
</script>

<style scoped>
.btn-back {
  background-color: #fff;
  border: 1px solid #dee2e6;
  color: #495057;
  transition: all 0.2s ease;
}
.btn-back:hover {
  background-color: #f8f9fa;
  transform: translateX(-3px);
}
.book-img-container {
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(226, 232, 240, 0.8);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 1.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
  transition: transform 0.3s ease;
}
.book-img-container:hover {
  transform: translateY(-5px);
}
.book-badge {
  background-color: rgba(13, 148, 136, 0.1);
  color: #0d9488;
  border: 1px solid rgba(13, 148, 136, 0.2);
  font-weight: 700;
  padding: 0.35rem 0.85rem;
  border-radius: 50px;
}
.book-title {
  font-size: 2.25rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.025em;
  line-height: 1.25;
}
.meta-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #94a3b8;
  font-weight: 700;
}
.meta-value-price {
  font-size: 1.5rem;
  font-weight: 900;
  color: #0d9488;
}
.btn-borrow {
  background-color: #0d9488;
  color: #ffffff;
  border: none;
  font-weight: 700;
  padding: 0.85rem 2rem;
  border-radius: 16px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(13, 148, 136, 0.2);
}
.btn-borrow:hover:not(:disabled) {
  background-color: #0f766e;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(13, 148, 136, 0.3);
}
.btn-borrow:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}
.alert-custom {
  background-color: rgba(13, 148, 136, 0.05);
  border: 1px solid rgba(13, 148, 136, 0.1);
  color: #0f766e;
  border-radius: 16px;
  padding: 1rem 1.25rem;
  font-size: 0.85rem;
  line-height: 1.6;
}
</style>
