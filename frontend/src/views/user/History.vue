<template>
  <div class="pt-20 text-start">
    <!-- Header Page -->
    <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-4">
        <h3 class="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
          <i class="bi bi-clock-history text-teal"></i> Lịch Sử Mượn Trả Sách
        </h3>
    </div>

    <!-- Quick Stats Cards (Click to filter) -->
    <div class="row g-3 mb-4 flex-nowrap overflow-x-auto pb-2">
      <!-- Total -->
      <div class="col-10 col-sm-6 col-md-4 col-lg flex-shrink-0 flex-lg-shrink-1">
        <div 
          class="stat-card p-3 d-flex align-items-center gap-3"
          :class="{ 'active-all': selectedFilter === 'ALL' }"
          @click="selectedFilter = 'ALL'"
        >
          <div class="icon-box bg-light text-secondary">
            <i class="bi bi-journals"></i>
          </div>
          <div>
            <span class="stat-label">Tất cả đơn</span>
            <h4 class="stat-value mb-0">{{ stats.total }}</h4>
          </div>
        </div>
      </div>
      <!-- Waiting -->
      <div class="col-10 col-sm-6 col-md-4 col-lg flex-shrink-0 flex-lg-shrink-1">
        <div 
          class="stat-card p-3 d-flex align-items-center gap-3"
          :class="{ 'active-warning': selectedFilter === 'CHO_DUYET' }"
          @click="selectedFilter = 'CHO_DUYET'"
        >
          <div class="icon-box bg-warning-subtle text-warning">
            <i class="bi bi-hourglass-split"></i>
          </div>
          <div>
            <span class="stat-label text-warning">Chờ duyệt</span>
            <h4 class="stat-value mb-0">{{ stats.waiting }}</h4>
          </div>
        </div>
      </div>
      <!-- Active -->
      <div class="col-10 col-sm-6 col-md-4 col-lg flex-shrink-0 flex-lg-shrink-1">
        <div 
          class="stat-card p-3 d-flex align-items-center gap-3"
          :class="{ 'active-teal': selectedFilter === 'DANG_MUON' }"
          @click="selectedFilter = 'DANG_MUON'"
        >
          <div class="icon-box bg-teal-subtle text-teal">
            <i class="bi bi-book-half"></i>
          </div>
          <div>
            <span class="stat-label text-teal">Đang mượn</span>
            <h4 class="stat-value mb-0">{{ stats.active - stats.overdue }}</h4>
          </div>
        </div>
      </div>
      <!-- Overdue -->
      <div class="col-10 col-sm-6 col-md-4 col-lg flex-shrink-0 flex-lg-shrink-1">
        <div 
          class="stat-card p-3 d-flex align-items-center gap-3"
          :class="{ 'active-danger': selectedFilter === 'QUA_HAN' }"
          @click="selectedFilter = 'QUA_HAN'"
        >
          <div class="icon-box bg-danger-subtle text-danger">
            <i class="bi bi-exclamation-triangle-fill"></i>
          </div>
          <div>
            <span class="stat-label text-danger">Trễ hạn</span>
            <h4 class="stat-value mb-0">{{ stats.overdue }}</h4>
          </div>
        </div>
      </div>
      <!-- Returned -->
      <div class="col-10 col-sm-6 col-md-4 col-lg flex-shrink-0 flex-lg-shrink-1">
        <div 
          class="stat-card p-3 d-flex align-items-center gap-3"
          :class="{ 'active-success': selectedFilter === 'DA_TRA' }"
          @click="selectedFilter = 'DA_TRA'"
        >
          <div class="icon-box bg-success-subtle text-success">
            <i class="bi bi-check2-circle"></i>
          </div>
          <div>
            <span class="stat-label text-success">Đã trả</span>
            <h4 class="stat-value mb-0">{{ history.filter(p => p.trangThai === 'DA_TRA').length }}</h4>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Container -->
    <div class="history-card p-4">
      <div class="table-responsive">
        <table class="table table-hover align-middle custom-table mb-0">
          <thead>
            <tr>
              <th scope="col" class="border-0 text-muted uppercase-label px-3">Mã Phiếu</th>
              <th scope="col" class="border-0 text-muted uppercase-label px-3">Sách mượn</th>
              <th scope="col" class="border-0 text-muted uppercase-label px-3">Ngày mượn</th>
              <th scope="col" class="border-0 text-muted uppercase-label px-3">Hạn trả</th>
              <th scope="col" class="border-0 text-muted uppercase-label px-3 text-center">Trạng thái</th>
              <th scope="col" class="border-0 text-muted uppercase-label px-3 text-end">Tiền phạt</th>
              <th scope="col" class="border-0 text-muted uppercase-label px-3 text-end">Gia hạn</th>
            </tr>
          </thead>
          <tbody>
            <!-- Loader -->
            <tr v-if="isLoading">
              <td colspan="7" class="text-center py-5">
                <div class="spinner-border text-teal" style="width: 2rem; height: 2rem;" role="status"></div>
                <p class="mt-2 text-muted fw-semibold mb-0" style="font-size: 13px;">Đang tải lịch sử...</p>
              </td>
            </tr>

            <!-- Empty -->
            <tr v-else-if="!filteredHistory || filteredHistory.length === 0">
              <td colspan="7" class="text-center py-5 text-muted">
                <i class="bi bi-journal-x display-6 d-block mb-3 text-muted"></i>
                Không tìm thấy đơn mượn sách nào phù hợp.
              </td>
            </tr>

            <!-- Row items -->
            <tr v-else v-for="phieu in filteredHistory" :key="phieu._id">
              <!-- ID -->
              <td class="px-3 font-monospace fw-bold text-muted" style="font-size: 12px;">
                #{{ phieu._id ? phieu._id.slice(-6).toUpperCase() : 'N/A' }}
              </td>

              <!-- Book Info -->
              <td class="px-3">
                <div class="d-flex align-items-center gap-3">
                  <img :src="getImageUrl(phieu.maSach?.hinhAnh)" class="book-cover rounded-3 border" @error="handleImageError">
                  <div class="min-w-0">
                    <div class="fw-bold text-dark text-truncate" style="max-width: 200px; font-size: 14px;" :title="phieu.maSach?.tenSach">
                      {{ phieu.maSach?.tenSach || 'Sách đã bị xóa' }}
                    </div>
                    <div class="text-muted d-flex align-items-center gap-1 mt-1" style="font-size: 11px;">
                      <i class="bi bi-pen text-secondary"></i> {{ phieu.maSach?.tacGia || 'N/A' }}
                    </div>
                  </div>
                </div>
              </td>

              <!-- Borrow Date -->
              <td class="px-3 text-secondary fw-semibold" style="font-size: 13px;">
                {{ formatDate(phieu.createdAt) }}
              </td>

              <!-- Due Date -->
              <td class="px-3">
                <div v-if="phieu.trangThai === 'CHO_DUYET'" class="text-muted italic" style="font-size: 13px;">Chờ thủ thư duyệt</div>
                <div v-else-if="phieu.trangThai === 'DA_HUY'" class="text-muted" style="font-size: 13px;">-</div>
                <div v-else style="font-size: 13px;">
                  <div :class="[isOverdue(phieu.hanTra) && phieu.trangThai === 'DANG_MUON' ? 'text-danger fw-bold' : 'text-dark fw-semibold']">
                    {{ formatDate(phieu.hanTra) }}
                  </div>
                  <div v-if="phieu.trangThai === 'DA_TRA'" class="text-success fw-bold mt-1" style="font-size: 10px;">
                    Đã trả: {{ formatDate(phieu.ngayTraThucTe) }}
                  </div>
                  <div v-else-if="phieu.trangThai === 'MAT_SACH'" class="text-danger fw-bold mt-1" style="font-size: 10px;">
                    Báo mất: {{ formatDate(phieu.ngayTraThucTe) }}
                  </div>
                </div>
              </td>

              <!-- Status Badge -->
              <td class="px-3 text-center">
                <span class="badge rounded-pill px-2.5 py-1.5 fw-bold uppercase-label border" :class="getStatusBadgeClasses(phieu)">
                  {{ getStatusText(phieu) }}
                </span>
              </td>

              <!-- Fine -->
              <td class="px-3 text-end">
                <div v-if="phieu.tienPhat > 0">
                  <span class="fw-bold text-danger" style="font-size: 14px;">{{ formatCurrency(phieu.tienPhat) }}</span>
                  <div class="mt-1">
                    <span v-if="phieu.daThanhToanPhat" class="badge bg-success-subtle text-success border border-success-subtle">
                      Đã đóng
                    </span>
                    <span v-else class="badge bg-danger-subtle text-danger border border-danger-subtle animate-pulse-custom">
                      Chưa đóng
                    </span>
                  </div>
                </div>
                <span v-else class="text-muted" style="font-size: 13px;">-</span>
              </td>

              <!-- Renewal Option -->
              <td class="px-3 text-end">
                <template v-if="phieu.trangThai === 'DANG_MUON' && !isOverdue(phieu.hanTra)">
                  <button v-if="phieu.trangThaiGiaHan === 'KHONG'"
                    class="btn btn-outline-teal btn-sm rounded-pill fw-bold"
                    style="font-size: 11px; padding: 6px 14px;"
                    @click="requestExtension(phieu._id)">
                    <i class="bi bi-calendar-plus me-1"></i> Xin gia hạn
                  </button>
                  <span v-else-if="phieu.trangThaiGiaHan === 'CHO_DUYET_GIA_HAN'" class="text-warning fw-bold" style="font-size: 11px;">
                    <i class="bi bi-hourglass-split"></i> Đang chờ...
                  </span>
                  <span v-else-if="phieu.trangThaiGiaHan === 'DA_GIA_HAN'" class="text-success fw-bold" style="font-size: 11px;">
                    <i class="bi bi-check2-circle"></i> Đã gia hạn
                  </span>
                  <span v-else-if="phieu.trangThaiGiaHan === 'TU_CHOI_GIA_HAN'" class="text-danger fw-bold" style="font-size: 11px;">
                    <i class="bi bi-x-circle"></i> Bị từ chối
                  </span>
                </template>
                <span v-else class="text-muted" style="font-size: 13px;">-</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import Swal from 'sweetalert2';
import { computed, onMounted, ref } from 'vue';
import api from '../../services/api';
import { useAuthStore } from '../../store/auth.store';

const history = ref([]);
const isLoading = ref(true);
const authStore = useAuthStore();
const selectedFilter = ref('ALL');

const fetchHistory = async () => {
  isLoading.value = true;
  try {
    const res = await api.get('/borrows');
    if (res.data && res.data.success) {
      history.value = res.data.data || [];
    } else {
      history.value = Array.isArray(res.data) ? res.data : [];
    }
  } catch (error) {
    console.error("Lỗi fetchHistory:", error);
    history.value = [];
  } finally {
    isLoading.value = false;
  }
};

const formatCurrency = (val) => {
    if(!val) return '0 ₫';
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);
};

const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

const isOverdue = (hanTraString) => {
  if (!hanTraString) return false;
  const hanTra = new Date(hanTraString);
  const today = new Date();
  hanTra.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  return hanTra < today;
};

// Computed statistics
const stats = computed(() => {
  const total = history.value.length;
  const active = history.value.filter(p => p.trangThai === 'DANG_MUON').length;
  const waiting = history.value.filter(p => p.trangThai === 'CHO_DUYET').length;
  const overdue = history.value.filter(p => p.trangThai === 'DANG_MUON' && isOverdue(p.hanTra)).length;
  return { total, active, waiting, overdue };
});

// Filtered list computed
const filteredHistory = computed(() => {
  if (selectedFilter.value === 'ALL') return history.value;
  if (selectedFilter.value === 'CHO_DUYET') return history.value.filter(p => p.trangThai === 'CHO_DUYET');
  if (selectedFilter.value === 'DANG_MUON') return history.value.filter(p => p.trangThai === 'DANG_MUON' && !isOverdue(p.hanTra));
  if (selectedFilter.value === 'DA_TRA') return history.value.filter(p => p.trangThai === 'DA_TRA');
  if (selectedFilter.value === 'QUA_HAN') return history.value.filter(p => p.trangThai === 'DANG_MUON' && isOverdue(p.hanTra));
  return history.value;
});

const getStatusText = (phieu) => {
  if (phieu.trangThai === 'DANG_MUON' && isOverdue(phieu.hanTra)) return 'Quá hạn';
  switch (phieu.trangThai) {
    case 'CHO_DUYET': return 'Chờ duyệt';
    case 'DANG_MUON': return 'Đang mượn';
    case 'DA_TRA': return 'Đã trả';
    case 'MAT_SACH': return 'Mất sách';
    case 'DA_HUY': return 'Đã hủy';
    default: return phieu.trangThai;
  }
};

const getStatusBadgeClasses = (phieu) => {
  if (phieu.trangThai === 'DANG_MUON' && isOverdue(phieu.hanTra)) {
    return 'bg-danger-subtle text-danger border-danger-subtle';
  }
  switch (phieu.trangThai) {
    case 'CHO_DUYET': return 'bg-warning-subtle text-warning border-warning-subtle';
    case 'DANG_MUON': return 'bg-teal-subtle text-teal border-teal-subtle';
    case 'DA_TRA': return 'bg-success-subtle text-success border-success-subtle';
    case 'MAT_SACH': return 'bg-danger-subtle text-danger border-danger-subtle';
    case 'DA_HUY': return 'bg-light text-secondary border-light-subtle';
    default: return 'bg-light text-secondary border-light-subtle';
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

const requestExtension = async (id) => {
  const confirmed = await Swal.fire({
    title: 'Xin gia hạn sách?',
    html: `<div class="text-slate-600 fs-6 mt-2">Yêu cầu gia hạn thêm thời gian mượn đang sách của bạn đang được xét duyệt.</div>`,
    showCancelButton: true,
    confirmButtonColor: '#0d9488',
    cancelButtonColor: '#64748b',
    cancelButtonText: 'Quay lại',
    confirmButtonText: 'Gửi yêu cầu',
    customClass: {
      popup: 'custom-alert-popup p-4 rounded-4 shadow-xl',
      title: 'fw-bold fs-5 text-dark mb-1',
      confirmButton: 'btn btn-teal rounded-pill px-4 py-2 fw-bold shadow-sm',
      cancelButton: 'btn btn-light border rounded-pill px-4 py-2'
    },
    buttonsStyling: false
  });

  if (confirmed.isConfirmed) {
    try {
      await api.put(`/borrows/${id}/extend-request`);
      await Swal.fire({
        title: 'Đã gửi yêu cầu!',
        html: `
          <div class="text-start mt-2" style="font-size: 14px; color: #475569; line-height: 1.7;">
            <p class="mb-2">Yêu cầu xin gia hạn sách của bạn đã được chuyển đến hệ thống.</p>
            <p class="mb-0">Vui lòng chờ thủ thư phê duyệt hoặc kiểm tra lại trạng thái trong lịch sử.</p>
          </div>
        `,
        confirmButtonText: 'Đã Hiểu',
        customClass: {
          popup: 'custom-alert-popup p-4 rounded-4 shadow-xl',
          title: 'fw-bold fs-5 text-dark mb-1',
          confirmButton: 'btn btn-teal rounded-pill px-4 py-2 fw-bold shadow-sm'
        },
        buttonsStyling: false
      });
      fetchHistory(); 
    } catch (error) {
      console.error(error);
    }
  }
};

onMounted(() => {
  fetchHistory();
});
</script>

<style scoped>
.history-card {
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 24px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
}

.stat-card {
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 18px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.02);
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  user-select: none;
}

.stat-card:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.05);
}

.stat-card.active-all {
  background: rgba(255, 255, 255, 1);
  border-color: #64748b;
  box-shadow: 0 8px 25px rgba(100, 116, 139, 0.1);
}

.stat-card.active-warning {
  background: rgba(255, 255, 255, 1);
  border-color: #f59e0b;
  box-shadow: 0 8px 25px rgba(245, 158, 11, 0.1);
}

.stat-card.active-teal {
  background: rgba(255, 255, 255, 1);
  border-color: #0d9488;
  box-shadow: 0 8px 25px rgba(13, 148, 136, 0.1);
}

.stat-card.active-danger {
  background: rgba(255, 255, 255, 1);
  border-color: #ef4444;
  box-shadow: 0 8px 25px rgba(239, 68, 68, 0.1);
}

.stat-card.active-success {
  background: rgba(255, 255, 255, 1);
  border-color: #10b981;
  box-shadow: 0 8px 25px rgba(16, 185, 129, 0.1);
}

.icon-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.stat-label {
  font-size: 10px;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: block;
}

.stat-value {
  font-weight: 800;
  color: #1e293b;
}

.filter-btn {
  border-radius: 12px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 700;
  transition: all 0.2s ease;
  cursor: pointer;
}

.btn-teal {
  background-color: #0d9488;
  color: white !important;
  border-color: #0d9488;
}

.btn-teal:hover {
  background-color: #0f766e;
  border-color: #0f766e;
}

.btn-outline-teal {
  color: #0d9488;
  border-color: #0d9488;
  background-color: transparent;
}

.btn-outline-teal:hover {
  background-color: #0d9488;
  color: white !important;
}

.text-teal {
  color: #0d9488 !important;
}

.bg-teal-subtle {
  background-color: rgba(13, 148, 136, 0.1) !important;
}

.bg-warning-subtle {
  background-color: rgba(245, 158, 11, 0.1) !important;
}

.bg-danger-subtle {
  background-color: rgba(239, 68, 68, 0.1) !important;
}

.bg-success-subtle {
  background-color: rgba(16, 185, 129, 0.1) !important;
}

.uppercase-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.book-cover {
  width: 40px;
  height: 56px;
  object-fit: cover;
  flex-shrink: 0;
  background-color: #f8fafc;
}

.custom-table th {
  padding-top: 16px;
  padding-bottom: 16px;
  border-bottom: 2px solid #f1f5f9;
}

.custom-table td {
  padding-top: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f1f5f9;
}

@keyframes pulse-custom {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.animate-pulse-custom {
  animation: pulse-custom 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>
