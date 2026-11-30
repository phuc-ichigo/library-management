<template>
  <div class="pt-0 pb-2">
    <!-- HORIZONTAL FILTER PANEL -->
    <div class="card border-0 shadow-sm rounded-4 px-4 py-3 mb-4 bg-white">
      <form @submit.prevent="handleSearch" class="row g-3 align-items-end">
        <!-- Keyword input -->
        <div class="col-12 col-md-5">
          <label class="form-label text-muted text-uppercase tracking-wider mb-2" style="font-size: 10px; font-weight: 700;">Tìm kiếm từ khóa</label>
          <div class="input-group bg-light border-0 rounded-3 px-3 py-2 align-items-center shadow-inner-custom" style="height: 43px;">
            <i class="bi bi-search text-muted me-2" style="font-size: 14px;"></i>
            <input type="text" class="form-control bg-transparent border-0 p-0 text-dark focus-none" 
              style="font-size: 13px;"
              v-model="searchQuery" 
              placeholder="Tên sách, tác giả...">
          </div>
        </div>

        <!-- Publisher input (Custom Dropdown) -->
        <div class="col-12 col-md-4">
          <label class="form-label text-muted text-uppercase tracking-wider mb-2" style="font-size: 10px; font-weight: 700;">Nhà xuất bản</label>
          <div class="position-relative" ref="dropdownRef">
            <button type="button" 
                    class="form-select bg-light border-0 rounded-3 px-3 py-2 text-dark focus-none cursor-pointer d-flex align-items-center justify-content-between text-start"
                    style="font-size: 13px; height: 43px; width: 100%;"
                    @click="isDropdownOpen = !isDropdownOpen">
              <span>{{ selectedPublisherName }}</span>
            </button>
            
            <ul v-if="isDropdownOpen" 
                class="dropdown-menu show shadow-lg border-0 p-2 rounded-3 mt-1 position-absolute w-100 start-0 overflow-y-auto custom-dropdown-menu"
                style="max-height: 250px; z-index: 1000; border-radius: 12px; background-color: white;">
              <li>
                <button type="button" 
                        class="dropdown-item rounded-2 py-2 px-3 text-dark text-start" 
                        style="font-size: 13px; border: 0; background: transparent; width: 100%;"
                        :class="{ 'bg-teal-subtle text-teal fw-bold': selectedPublisher === '' }"
                        @click="selectPublisher('')">
                  Tất cả NXB
                </button>
              </li>
              <li v-for="nxb in publishers" :key="nxb._id">
                <button type="button" 
                        class="dropdown-item rounded-2 py-2 px-3 text-dark text-start text-truncate" 
                        style="font-size: 13px; border: 0; background: transparent; width: 100%;"
                        :class="{ 'bg-teal-subtle text-teal fw-bold': selectedPublisher === nxb._id }"
                        :title="nxb.tenNXB"
                        @click="selectPublisher(nxb._id)">
                  {{ nxb.tenNXB }}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <!-- Action buttons -->
        <div class="col-12 col-md-3 d-flex gap-2">
          <button class="btn btn-teal-gradient rounded-3 py-2.5 fw-bold shadow-sm hover-lift text-white grow" style="font-size: 13px; height: 43px;" type="submit">
            Tìm kiếm
          </button>
          <button v-if="searchQuery || selectedPublisher" class="btn btn-outline-teal rounded-3 py-2 px-3 fw-bold hover-lift" style="font-size: 13px; height: 43px;" type="button" @click="clearFilters">
            <i class="bi bi-arrow-counterclockwise"></i>
          </button>
        </div>
      </form>
    </div>

    <!-- MAIN GRID CONTAINER -->
    <div class="row g-4">
      <div class="col-12">
        <!-- Loader component -->
        <div v-if="isLoading" class="text-center py-5 bg-white border-0 shadow-sm rounded-4">
          <div class="spinner-border text-teal" style="width: 3rem; height: 3rem;" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
          <p class="mt-3 text-muted fw-semibold" style="font-size: 14px;">Đang truy xuất tủ sách...</p>
        </div>

        <!-- Empty Results component -->
        <div v-else-if="!books || books.length === 0" class="text-center py-5 bg-white border-0 shadow-sm rounded-4 p-5">
          <i class="bi bi-journal-x text-muted mb-3" style="font-size: 64px;"></i>
          <h4 class="fw-bold text-dark" style="font-size: 18px;">Không tìm thấy sách phù hợp</h4>
          <p class="text-muted mx-auto mb-4" style="max-width: 400px; font-size: 13px;">Vui lòng thử điều chỉnh lại từ khóa hoặc nhà xuất bản khác để có kết quả tốt hơn.</p>
          <button v-if="searchQuery || selectedPublisher" class="btn btn-teal-gradient rounded-3 px-4 py-2.5 fw-bold hover-lift" style="font-size: 13px;" @click="clearFilters">
            Xem tất cả sách hiện có
          </button>
        </div>

        <!-- Inventory Grid -->
        <div v-else class="row g-4">
          <div v-for="book in books" :key="book._id" class="col-12 col-sm-6 col-md-4 col-lg-3">
            <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden hover-lift bg-white book-card d-flex flex-column">
              <!-- Book Cover Image Box -->
              <div class="position-relative bg-light text-center p-3 d-flex align-items-center justify-content-center cursor-pointer overflow-hidden border-bottom border-light" 
                   style="height: 240px;"
                   @click="$router.push(`/books/${book._id}`)">
                <img :src="getImageUrl(book.hinhAnh)"
                  class="h-100 object-contain shadow-sm rounded-3 transition-transform duration-300 hover-zoom" 
                  :alt="book.tenSach"
                  @error="handleImageError">
                
                <!-- Out of Stock Overlay -->
                <div v-if="book.soQuyenHienTai <= 0"
                  class="position-absolute inset-0 bg-dark bg-opacity-75 d-flex align-items-center justify-content-center text-white px-3 py-1" style="z-index: 2;">
                  <span class="badge bg-danger rounded-pill px-3 py-2 text-uppercase tracking-wider" style="font-size: 10px; font-weight: 700;">
                    <i class="bi bi-info-circle mr-1"></i> Đã hết sách
                  </span>
                </div>
              </div>

              <!-- Card Details -->
              <div class="card-body p-4 d-flex flex-column align-items-start text-start grow">
                <div class="text-uppercase tracking-wider text-muted mb-2 truncate-1" style="font-size: 9px; font-weight: 700;" :title="book.maNXB?.tenNXB">
                  <i class="bi bi-building me-1 text-teal"></i> {{ book.maNXB?.tenNXB || 'N/A' }}
                </div>
                
                <h6 class="fw-bold text-dark mb-2 text-line-clamp-2 cursor-pointer hover-text-teal transition-colors" 
                    style="font-size: 14px; line-height: 1.5; min-height: 42px;" 
                    :title="book.tenSach" 
                    @click="$router.push(`/books/${book._id}`)">
                  {{ book.tenSach }}
                </h6>
                
                <div class="small text-muted mb-3 truncate-1" style="font-size: 12px;">
                  <i class="bi bi-pen me-1 text-muted"></i> {{ book.tacGia }}
                </div>

                <!-- Metadata & Quantities -->
                <div class="mt-auto w-100 d-flex justify-content-between align-items-center pt-3 border-top border-light">
                  <div class="d-flex flex-column align-items-start">
                    <span class="fw-bold text-teal fs-5 mt-1">{{ formatCurrency(book.donGia) }}</span>
                  </div>
                  <span class="badge bg-light text-dark border border-light-subtle rounded-3 px-2 py-1.5" style="font-size: 11px;">
                    Kho: {{ book.soQuyenHienTai }}
                  </span>
                </div>
              </div>

              <!-- Action buttons -->
              <div v-if="!authStore.isAdmin" class="px-4 pb-4 pt-0 mt-auto">
                <button class="btn btn-teal-gradient rounded-3 w-100 py-2.5 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-1.5 hover-lift"
                  style="font-size: 12px;"
                  :disabled="book.soQuyenHienTai <= 0 || cartStore.totalItems >= maxBorrowBooks"
                  @click.stop="handleAddToCart(book)">
                  <span v-if="book.soQuyenHienTai <= 0"><i class="bi bi-x-circle mr-1"></i> Hết Sách</span>
                  <span v-else class="d-flex align-items-center justify-content-center gap-1.5">
                    <i class="bi bi-cart-plus me-2 fs-6"></i> Mượn Sách
                    <span v-if="cartStore.getQuantityInCart && cartStore.getQuantityInCart(book._id) > 0"
                      class="badge bg-danger rounded-pill ms-1 text-white border border-white" style="font-size: 9px; padding: 3px 6px;">
                      {{ cartStore.getQuantityInCart(book._id) }}
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Pagination Panel -->
        <nav v-if="totalPages > 1 && !isLoading" class="mt-5 d-flex justify-content-center">
          <ul class="pagination pagination-sm shadow-sm border border-light-subtle rounded-3 bg-white p-1 gap-1">
            <li class="page-item" :class="{ 'disabled opacity-50': currentPage === 1 }">
              <button class="page-link border-0 text-dark bg-transparent rounded-3 hover-text-teal px-3 py-2"
                style="font-weight: 600; font-size: 12px;"
                @click="changePage(currentPage - 1)">Trước</button>
            </li>
            <li class="page-item" v-for="page in totalPages" :key="page">
              <button class="page-link border-0 rounded-3 px-3 py-2"
                style="font-weight: 700; font-size: 12px;"
                :class="page === currentPage ? 'bg-teal-gradient text-white shadow-sm' : 'text-dark bg-transparent hover-text-teal'"
                @click="changePage(page)">{{ page }}</button>
            </li>
            <li class="page-item" :class="{ 'disabled opacity-50': currentPage === totalPages }">
              <button class="page-link border-0 text-dark bg-transparent rounded-3 hover-text-teal px-3 py-2"
                style="font-weight: 600; font-size: 12px;"
                @click="changePage(currentPage + 1)">Sau</button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed } from 'vue';
import { useRoute } from 'vue-router';
import api from '../../services/api';
import { useCartStore } from '../../store/cart.store';
import { useAuthStore } from '../../store/auth.store';

const route = useRoute();
const cartStore = useCartStore();
const authStore = useAuthStore();

const isDropdownOpen = ref(false);
const dropdownRef = ref(null);

const selectedPublisherName = computed(() => {
    if (!selectedPublisher.value) return 'Tất cả NXB';
    const found = publishers.value.find(p => p._id === selectedPublisher.value);
    return found ? found.tenNXB : 'Tất cả NXB';
});

const selectPublisher = (id) => {
    selectedPublisher.value = id;
    isDropdownOpen.value = false;
    handleSearch();
};

const handleClickOutside = (event) => {
    if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
        isDropdownOpen.value = false;
    }
};

const books = ref([]);
const publishers = ref([]);
const selectedPublisher = ref('');
const isLoading = ref(true);

const searchQuery = ref(route.query.search || '');
const currentPage = ref(1);
const totalPages = ref(1);
const maxBorrowBooks = ref(5);

const fetchBooks = async () => {
    isLoading.value = true;
    try {
        const url = `/books?page=${currentPage.value}&limit=12&search=${encodeURIComponent(searchQuery.value)}&maNXB=${selectedPublisher.value}`;
        const res = await api.get(url);
        
        if (res.data && res.data.success && res.data.data) {
            books.value = res.data.data.books || [];
            totalPages.value = res.data.data.totalPages || 1;
            currentPage.value = res.data.data.currentPage || 1;
        } else {
            const rawData = res.data?.data || res.data;
            books.value = Array.isArray(rawData) ? rawData : [];
            totalPages.value = 1;
        }
    } catch (error) {
        console.error("Lỗi fetchBooks:", error);
        books.value = [];
    } finally {
        isLoading.value = false;
    }
};

const handleSearch = () => {
    currentPage.value = 1;
    fetchBooks();
};

const clearFilters = () => {
    searchQuery.value = '';
    selectedPublisher.value = '';
    handleSearch();
};

const changePage = (page) => {
    if (page >= 1 && page <= totalPages.value) {
        currentPage.value = page;
        fetchBooks();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
};

const fetchPublishers = async () => {
    try {
        const res = await api.get('/publishers');
        publishers.value = res.data?.data || res.data || [];
    } catch (error) { console.error("Lỗi fetchPublishers:", error); }
};

const fetchSettings = async () => {
    try {
        const res = await api.get('/settings');
        const settingsData = res.data?.data || res.data;
        if (settingsData?.soSachMuonToiDa) {
            maxBorrowBooks.value = settingsData.soSachMuonToiDa;
        }
    } catch (error) { console.error("Lỗi fetchSettings:", error); }
};

const handleAddToCart = (book) => {
    cartStore.addToCart(book, maxBorrowBooks.value);
};

const formatCurrency = (val) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);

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
watch(() => route.query.search, (newSearch) => {
    searchQuery.value = newSearch || '';
    currentPage.value = 1;
    fetchBooks();
});

onMounted(() => {
    window.addEventListener('click', handleClickOutside);
    fetchSettings();
    fetchPublishers();
    fetchBooks();
});

onUnmounted(() => {
    window.removeEventListener('click', handleClickOutside);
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
.bg-light-teal-subtle {
  background-color: rgba(13, 148, 136, 0.05) !important;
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
.btn-outline-teal {
  border: 1px solid #0d9488;
  color: #0d9488;
  background-color: transparent;
}
.btn-outline-teal:hover {
  background-color: #0d9488;
  color: white;
}
.hero-gradient {
  background-color: #0f172a;
}
.text-gradient {
  color: #ffffff;
}
.focus-none:focus {
  outline: none !important;
  box-shadow: none !important;
}
.shadow-inner-custom {
  box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06);
}
.hover-zoom {
  transition: transform 0.3s ease;
}
.book-card:hover .hover-zoom {
  transform: scale(1.05) rotate(1deg);
}
.truncate-1 {
  display: -webkit-box;
  line-clamp: 1;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
.text-line-clamp-2 {
  display: -webkit-box;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dropdown-item:hover {
  background-color: rgba(13, 148, 136, 0.08) !important;
  color: #0d9488 !important;
}
.custom-dropdown-menu::-webkit-scrollbar {
  width: 6px;
}
.custom-dropdown-menu::-webkit-scrollbar-track {
  background: transparent;
}
.custom-dropdown-menu::-webkit-scrollbar-thumb {
  background: rgba(13, 148, 136, 0.15);
  border-radius: 10px;
}
.custom-dropdown-menu::-webkit-scrollbar-thumb:hover {
  background: rgba(13, 148, 136, 0.3);
}
.grow {
  flex-grow: 1;
}
</style>
