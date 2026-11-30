<template>
  <div class="min-vh-100 d-flex flex-column justify-content-center align-items-center bg-light py-4 px-3 position-relative overflow-hidden">
    
    <div class="w-100 mx-auto" style="max-width: 960px;">
            <!-- Main Auth Card Centered -->
      <div class="card border-0 shadow-lg rounded-4 overflow-hidden my-2">
        <div class="row g-0">
          
          <!-- Left Banner Column -->
          <div class="col-md-5 bg-teal-banner text-white p-4 p-lg-5 d-flex flex-column justify-content-center position-relative">
            <!-- Brand Title -->
            <div class="position-relative z-1 text-center">
              <div class="d-inline-flex align-items-center justify-content-center rounded-4 bg-white bg-opacity-10 border border-white border-opacity-25 p-3 mb-3 shadow-sm">
                <i class="bi bi-person-badge-fill text-white" style="font-size: 2rem;"></i>
              </div>
              <h1 class="fw-bold tracking-tight text-white mb-2 fs-2">Đăng Ký</h1>
              <p class="small text-white-80 leading-relaxed mb-0">Trở thành thành viên chính thức để mượn và trải nghiệm hàng ngàn cuốn sách hấp dẫn.</p>
            </div>
          </div>

          <!-- Right Register Form Column -->
          <div class="col-md-7 p-4 p-lg-5 bg-white d-flex flex-column justify-content-center text-start">
            <div class="mb-4 text-center">
              <h3 class="fw-bold text-dark m-0 fs-3">Tạo Tài Khoản</h3>
            </div>

            <!-- Form -->
            <form @submit.prevent="handleRegister" class="d-flex flex-column gap-3">
              
              <!-- Full Name (Họ lót & Tên) -->
              <div class="row g-2">
                <div class="col-md-7">
                  <label class="form-label text-dark fw-semibold small mb-1">Họ lót <span class="text-danger">*</span></label>
                  <div class="input-group">
                    <span class="input-group-text bg-light text-secondary border-end-0">
                      <i class="bi bi-person"></i>
                    </span>
                    <input type="text" 
                      class="form-control bg-light border-start-0 fs-6" 
                      v-model="formData.hoLot" 
                      placeholder="Nguyễn Văn" 
                      required>
                  </div>
                </div>

                <div class="col-md-5">
                  <label class="form-label text-dark fw-semibold small mb-1">Tên <span class="text-danger">*</span></label>
                  <input type="text" 
                    class="form-control bg-light fs-6" 
                    v-model="formData.ten" 
                    placeholder="An" 
                    required>
                </div>
              </div>

              <!-- Phone & Gender -->
              <div class="row g-2">
                <div class="col-md-7">
                  <label class="form-label text-dark fw-semibold small mb-1">Số điện thoại <span class="text-danger">*</span></label>
                  <div class="input-group">
                    <span class="input-group-text bg-light text-secondary border-end-0">
                      <i class="bi bi-telephone-fill"></i>
                    </span>
                    <input type="tel" 
                      class="form-control bg-light border-start-0 fs-6" 
                      v-model="formData.dienThoai" 
                      placeholder="0912345678" 
                      required 
                      pattern="[0-9]{10,11}" 
                      title="Vui lòng nhập số điện thoại từ 10 đến 11 chữ số">
                  </div>
                </div>

                <div class="col-md-5">
                  <label class="form-label text-dark fw-semibold small mb-1">Giới tính</label>
                  <select class="form-select bg-light fs-6 cursor-pointer" v-model="formData.phai">
                    <option value="Nam">Nam</option>
                    <option value="Nữ">Nữ</option>
                    <option value="Khác">Khác</option>
                  </select>
                </div>
              </div>

              <!-- Password Input -->
              <div>
                <label class="form-label text-dark fw-semibold small mb-1">Mật khẩu <span class="text-danger">*</span></label>
                <div class="input-group">
                  <span class="input-group-text bg-light text-secondary border-end-0">
                    <i class="bi bi-lock-fill"></i>
                  </span>
                  <input :type="showPassword ? 'text' : 'password'" 
                    class="form-control bg-light border-start-0 border-end-0 fs-6" 
                    v-model="formData.password" 
                    placeholder="Tối thiểu 6 ký tự" 
                    required 
                    minlength="6">
                  <button type="button" 
                    class="input-group-text bg-light text-secondary border-start-0 cursor-pointer"
                    @click="showPassword = !showPassword"
                    :title="showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'">
                    <i class="bi" :class="showPassword ? 'bi-eye-slash-fill' : 'bi-eye-fill'"></i>
                  </button>
                </div>
              </div>

              <!-- Birthday & Address -->
              <div class="row g-2">
                <div class="col-md-5">
                  <label class="form-label text-dark fw-semibold small mb-1">Ngày sinh</label>
                  <input type="date" 
                    class="form-control bg-light fs-6 cursor-pointer" 
                    v-model="formData.ngaySinh">
                </div>

                <div class="col-md-7">
                  <label class="form-label text-dark fw-semibold small mb-1">Địa chỉ liên hệ</label>
                  <div class="input-group">
                    <span class="input-group-text bg-light text-secondary border-end-0">
                      <i class="bi bi-geo-alt-fill"></i>
                    </span>
                    <input type="text" 
                      class="form-control bg-light border-start-0 fs-6" 
                      v-model="formData.diaChi" 
                      placeholder="3/2, phường Tân An">
                  </div>
                </div>
              </div>

              <!-- Agreement Checkbox -->
              <div class="form-check pt-1 m-0">
                <input type="checkbox" v-model="agreeTerms" required class="form-check-input cursor-pointer" id="agreeTerms">
                <label class="form-check-label text-secondary small cursor-pointer" for="agreeTerms">
                  Tôi đồng ý với <a href="#" @click.prevent="showTerms" class="text-teal fw-bold text-decoration-none">Quy định mượn trả sách</a> của Thư viện.
                </label>
              </div>

              <!-- Submit Button -->
              <button type="submit" 
                class="btn btn-teal btn-lg rounded-3 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2 py-3 mt-2 text-white" 
                :disabled="isLoading">
                <span v-if="isLoading" class="spinner-border spinner-border-sm me-2" role="status"></span>
                <i v-else class="bi bi-check-circle-fill fs-5"></i>
                <span>{{ isLoading ? 'Đang xử lý...' : 'ĐĂNG KÝ' }}</span>
              </button>
            </form>

            <!-- Bottom Redirect -->
            <div class="text-center mt-4 pt-3 border-top">
              <span class="text-muted small">Bạn đã có tài khoản rồi? </span>
              <router-link to="/login" class="fw-bold text-teal small text-decoration-none ms-1">
                Đăng nhập ngay <i class="bi bi-arrow-right"></i>
              </router-link>
            </div>

          </div>

        </div>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import api from '../../services/api';
import Swal from 'sweetalert2';

const router = useRouter();
const isLoading = ref(false);
const showPassword = ref(false);
const agreeTerms = ref(true);

const formData = ref({
    hoLot: '',
    ten: '',
    dienThoai: '',
    phai: 'Nam',
    password: '',
    diaChi: '',
    ngaySinh: ''
});

const showTerms = () => {
    Swal.fire({
        title: 'Quy Định Thư Viện',
        html: `
          <div class="text-start small text-secondary">
            <p><strong>1. Hạn mượn sách:</strong> Mỗi độc giả được mượn tối đa 5 quyển sách trong thời gian tối đa 14 ngày.</p>
            <p><strong>2. Gia hạn:</strong> Có thể gia hạn sách 1 lần trực tuyến trước khi hết hạn mượn.</p>
            <p><strong>3. Bảo quản:</strong> Độc giả có trách nhiệm giữ gìn sách nguyên vẹn. Sách hư hỏng hoặc mất sẽ bị xử lý theo quy định.</p>
          </div>
        `,
        confirmButtonColor: '#0d9488',
        confirmButtonText: 'Đã hiểu'
    });
};

const handleRegister = async () => {
    if (!agreeTerms.value) {
        Swal.fire('Thông báo', 'Vui lòng đồng ý với Quy định thư viện để tiếp tục', 'warning');
        return;
    }

    isLoading.value = true;
    try {
        await api.post('/auth/register', formData.value);
        
        Swal.fire({
            icon: 'success',
            title: 'Đăng ký thành công!',
            text: 'Tài khoản độc giả của bạn đã được khởi tạo. Vui lòng đăng nhập!',
            confirmButtonColor: '#0d9488',
            confirmButtonText: 'Đăng nhập ngay'
        }).then(() => {
            router.push('/login');
        });
    } catch (error) {
        const errorMsg = error.response?.data?.message || 'Không thể đăng ký tài khoản. Vui lòng kiểm tra lại thông tin!';
        Swal.fire('Đăng ký thất bại', errorMsg, 'error');
    } finally {
        isLoading.value = false;
    }
};
</script>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}
.bg-teal-banner {
  background-color: #0d9488;
  min-height: 380px;
}
.btn-teal {
  background-color: #0d9488;
  border-color: #0d9488;
  color: white;
}
.btn-teal:hover {
  background-color: #0f766e;
  border-color: #0f766e;
  color: white;
}
.text-teal {
  color: #0d9488 !important;
}
.bg-teal-subtle {
  background-color: rgba(13, 148, 136, 0.1) !important;
}
.border-teal-subtle {
  border-color: rgba(13, 148, 136, 0.25) !important;
}
</style>
