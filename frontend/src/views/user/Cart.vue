<template>
  <div class="cart-page py-4">
    <!-- Floating Alert Top-Right -->
    <transition name="fade-slide">
      <div v-if="showMaxNotification" class="max-qty-alert shadow-sm border rounded-3 px-3 py-2">
        <i class="bi bi-exclamation-triangle-fill me-2"></i> Đạt số lượng mượn tối đa
      </div>
    </transition>

    <!-- Header Bar -->
    <div class="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
      <!-- Title -->
      <h5 class="fw-black text-dark mb-0 d-flex align-items-center gap-2">
        <span class="icon-badge">
          <i class="bi bi-bag-heart-fill text-teal fs-6"></i>
        </span>
        Giỏ Sách
        <span v-if="cartStore.totalItems > 0" class="badge bg-teal-soft text-teal rounded-pill ms-1" style="font-size: 11px; font-weight: 700;">
          {{ cartStore.totalItems }}
        </span>
      </h5>

      <!-- Action Buttons -->
      <div class="d-flex align-items-center gap-2">
        <router-link to="/books" class="btn btn-light btn-sm rounded-pill px-3 fw-semibold d-flex align-items-center gap-1 border" style="font-size: 12px;">
          <i class="bi bi-arrow-left"></i> Tủ sách
        </router-link>
        <button v-if="cartStore.totalItems > 0"
          class="btn btn-outline-danger btn-sm rounded-pill px-3 fw-semibold d-flex align-items-center gap-1"
          style="font-size: 12px;"
          @click="clearCart">
          <i class="bi bi-trash3"></i> Xóa tất cả
        </button>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="cartStore.totalItems === 0" class="text-center py-5 bg-white shadow-sm rounded-4 p-5">
      <div class="empty-icon-wrap rounded-circle bg-light d-flex align-items-center justify-content-center mx-auto mb-4">
        <i class="bi bi-bag-x text-muted" style="font-size: 36px;"></i>
      </div>
      <h5 class="fw-bold text-dark mb-2">Giỏ sách đang trống</h5>
      <router-link to="/books" class="btn btn-teal-gradient rounded-pill px-5 py-2 fw-bold text-white no-underline shadow-sm" style="font-size: 13px;">
        <i class="bi bi-book me-1"></i> Khám phá tủ sách ngay
      </router-link>
    </div>

    <!-- Cart Layout -->
    <div v-else class="row g-4 align-items-start">
      <!-- Left Column: Book list -->
      <div class="col-12 col-lg-8">
        <div class="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
          <div class="px-4 py-3 border-bottom bg-light d-flex justify-content-between align-items-center">
            <span class="text-muted fw-semibold" style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em;">Danh sách sách đã chọn</span>
            <span class="text-muted" style="font-size: 12px;">{{ cartStore.totalItems }} cuốn</span>
          </div>
          <div class="p-4 d-flex flex-column gap-0">
            <div v-for="(book, index) in cartStore.items" :key="book._id"
                 class="book-row d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-3 py-3"
                 :class="{ 'border-bottom': index !== cartStore.items.length - 1 }">
              <!-- Book info -->
              <div class="d-flex align-items-center gap-3 flex-grow-1 min-w-0">
                <span class="text-muted fw-bold" style="font-size: 13px; width: 22px; flex-shrink: 0;">#{{ index + 1 }}</span>
                <img :src="getImageUrl(book.hinhAnh)"
                     class="rounded-3 border border-light-subtle shadow-sm cursor-pointer book-cover"
                     style="width: 48px; height: 70px; object-fit: cover; flex-shrink: 0;"
                     @error="handleImageError"
                     @click="$router.push(`/books/${book._id}`)">
                <div class="text-start min-w-0 flex-grow-1">
                  <h6 class="fw-bold text-dark mb-1 text-truncate hover-text-teal cursor-pointer"
                      style="font-size: 14px;"
                      @click="$router.push(`/books/${book._id}`)">
                    {{ book.tenSach }}
                  </h6>
                  <div class="text-muted mb-2 text-truncate" style="font-size: 12px;">
                    <i class="bi bi-pen me-1"></i>{{ book.tacGia }}
                  </div>
                  <span class="badge bg-light text-dark border border-light-subtle rounded-2" style="font-size: 10px; padding: 3px 7px;">
                    <i class="bi bi-building me-1 text-teal"></i>{{ book.maNXB?.tenNXB || 'N/A' }}
                  </span>
                </div>
              </div>

              <!-- Quantity & Remove -->
              <div class="d-flex align-items-center gap-2 ms-auto ms-sm-0">
                <div class="qty-control d-flex align-items-center bg-light border border-light-subtle rounded-pill p-1 gap-1">
                  <button class="qty-btn d-flex align-items-center justify-content-center rounded-circle fw-bold text-teal"
                          @click="cartStore.decreaseQuantity(book._id)">−</button>
                  <span class="fw-bold text-dark" style="font-size: 12px; min-width: 22px; text-align: center;">{{ book.soLuongMuon }}</span>
                  <button class="qty-btn d-flex align-items-center justify-content-center rounded-circle fw-bold"
                          :class="isAtMax(book) ? 'text-muted qty-btn-disabled' : 'text-teal'"
                          @click="increaseQuantity(book)">+</button>
                </div>
                <button class="remove-btn d-flex align-items-center justify-content-center rounded-circle border-0"
                        @click="cartStore.removeFromCart(book._id)"
                        title="Xóa khỏi giỏ">
                  <i class="bi bi-trash3 text-danger" style="font-size: 13px;"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Summary -->
      <div class="col-12 col-lg-4 sticky-top" style="top: 90px; z-index: 10;">
        <div class="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
          <div class="px-4 py-3 border-bottom bg-light">
            <span class="text-muted fw-semibold" style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em;">Thông Tin Mượn Sách</span>
          </div>
          <div class="p-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <span class="text-muted fw-semibold" style="font-size: 13px;">Số lượng sách:</span>
              <span class="fw-bold text-dark">{{ cartStore.totalItems }} <span class="text-muted small" style="font-weight: normal; font-size: 12px;">cuốn</span></span>
            </div>

            <div class="p-3 bg-teal-soft-subtle border border-teal-subtle rounded-3 mb-4 d-flex gap-2 align-items-start">
              <i class="bi bi-info-circle-fill text-teal mt-0.5" style="font-size: 13px; flex-shrink: 0;"></i>
              <span class="text-muted" style="font-size: 11px; line-height: 1.5;">
                Bạn có thể mượn tối đa các cuốn sách này trong vòng <strong>{{ settings.soNgayMuonToiDa || 14 }} ngày</strong>. Vui lòng trả đúng hạn.
              </span>
            </div>

            <button class="btn btn-teal-gradient rounded-3 w-100 py-2 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2 text-white border-0 hover-lift"
                    style="font-size: 13px;"
                    :disabled="cartStore.totalItems === 0 || isSubmitting"
                    @click="submitBorrowRequest">
              <span v-if="isSubmitting" class="spinner-border spinner-border-sm" role="status"></span>
              <i v-else class="bi bi-send-check fs-6"></i>
              Gửi Yêu Cầu Mượn
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '../../store/cart.store';
import { useNotificationStore } from '../../store/notification.store';
import notify from '../../utils/notify';
import api from '../../services/api';

const router = useRouter();
const cartStore = useCartStore();
const notifStore = useNotificationStore();
const isSubmitting = ref(false);
const settings = ref({});
const showMaxNotification = ref(false);
let alertTimeout = null;

const showMaxAlert = () => {
    showMaxNotification.value = true;
    if (alertTimeout) clearTimeout(alertTimeout);
    alertTimeout = setTimeout(() => {
        showMaxNotification.value = false;
    }, 3000);
};

const isAtMax = (book) => {
    const maxAllowed = settings.value.soSachMuonToiDa || 5;
    const qtyInCart = cartStore.getQuantityInCart(book._id);
    return cartStore.totalItems >= maxAllowed || qtyInCart >= (book.soQuyenHienTai ?? 0);
};

const increaseQuantity = (book) => {
    if (isAtMax(book)) {
        showMaxAlert();
        return;
    }
    const maxAllowed = settings.value.soSachMuonToiDa || 5;
    cartStore.addToCart(book, maxAllowed, { silent: true });
};

const fetchSettings = async () => {
    try {
        const res = await api.get('/settings');
        const settingsData = res.data?.data || res.data;
        if (settingsData) settings.value = settingsData;
    } catch (error) { console.error(error); }
};

const clearCart = async () => {
    const confirmed = await notify.confirm({
        title: 'Xóa giỏ hàng?',
        text: 'Bạn có xóa toàn bộ sách ra khỏi tủ không? ',
        icon: null,
        confirmText: 'Xóa',
        cancelText: 'Hủy',
        confirmButtonColor: '#ef4444'
    });
    if (confirmed) {
        cartStore.clearCart();
    }
};

const submitBorrowRequest = async () => {
    if (cartStore.totalItems === 0) return;
    isSubmitting.value = true;
    try {
        const dsMaSach = [];
        const bookTitles = cartStore.items.map(b => b.tenSach).join(', ');
        cartStore.items.forEach(book => {
            for (let i = 0; i < book.soLuongMuon; i++) {
                dsMaSach.push(book._id);
            }
        });

        console.log('[BORROW] Gửi yêu cầu mượn với payload:', { dsMaSach });
        console.log('[BORROW] Số lượng sách:', dsMaSach.length);

        const res = await api.post('/borrows', { dsMaSach });
        console.log('[BORROW] Thành công:', res.data);

        cartStore.clearCart();

        // Add to in-app notification center
        notifStore.addNotification({
            title: 'Gửi yêu cầu mượn thành công',
            message: `Bạn vừa gửi yêu cầu mượn sách: ${bookTitles}`,
            type: 'borrow',
            icon: 'bi-journal-arrow-up text-teal'
        });

        await notify.borrowSuccess(bookTitles, '14 ngày kể từ khi nhận sách');
        router.push('/history');
    } catch (error) {
        console.error('[BORROW] Lỗi gửi yêu cầu mượn:', error);
        console.error('[BORROW] Response data:', error.response?.data);
        const msg = error.response?.data?.message || 'Không thể gửi yêu cầu mượn, vui lòng thử lại sau.';
        notify.toastError(msg);
    } finally {
        isSubmitting.value = false;
    }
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
});
</script>

<style scoped>
.text-teal { color: #0d9488 !important; }
.hover-text-teal:hover { color: #0d9488 !important; }

.bg-teal-soft { background-color: rgba(13, 148, 136, 0.1) !important; }
.bg-teal-soft-subtle { background-color: rgba(13, 148, 136, 0.05) !important; }
.border-teal-subtle { border-color: rgba(13, 148, 136, 0.2) !important; }

.btn-teal-gradient {
  background-color: #0d9488;
  color: white;
  transition: background-color 0.2s ease;
}
.btn-teal-gradient:hover {
  background-color: #0f766e;
  color: white;
}
.btn-teal-gradient:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.icon-badge {
  width: 30px;
  height: 30px;
  background: rgba(13, 148, 136, 0.1);
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.empty-icon-wrap {
  width: 80px;
  height: 80px;
}

.book-row {
  transition: background-color 0.2s ease;
  border-radius: 0.5rem;
}
.book-row:hover {
  background-color: rgba(0, 0, 0, 0.015);
}

.book-cover {
  transition: transform 0.2s ease;
  cursor: pointer;
}
.book-cover:hover {
  transform: scale(1.06);
}

.qty-control { gap: 2px; }
.qty-btn {
  width: 24px;
  height: 24px;
  font-size: 14px;
  background: transparent;
  border: none;
  cursor: pointer;
  color: #0d9488;
  line-height: 1;
  transition: background-color 0.2s;
}
.qty-btn:hover {
  background-color: rgba(13, 148, 136, 0.12) !important;
}
.qty-btn-disabled {
  cursor: not-allowed;
  opacity: 0.35;
}
.qty-btn-disabled:hover {
  background-color: transparent !important;
}

.remove-btn {
  width: 34px;
  height: 34px;
  background-color: rgba(220, 53, 69, 0.07);
  transition: background-color 0.2s ease;
}
.remove-btn:hover {
  background-color: #dc3545;
}
.remove-btn:hover i {
  color: white !important;
}

.hover-lift { transition: transform 0.2s ease, box-shadow 0.2s ease; }
.hover-lift:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0,0,0,0.08) !important; }

.cursor-pointer { cursor: pointer; }

.max-qty-alert {
  position: fixed;
  top: 90px;
  right: 24px;
  z-index: 9999;
  background-color: #fef2f2;
  color: #dc2626;
  border: 1px solid #fca5a5 !important;
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05) !important;
  pointer-events: none;
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translate3d(20px, -20px, 0);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translate3d(20px, -20px, 0);
}
</style>
