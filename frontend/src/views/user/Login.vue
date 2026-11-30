<template>
  <div class="min-vh-100 d-flex flex-column justify-content-center align-items-center bg-light py-4 px-3 position-relative overflow-hidden">
    
    <div class="w-100 mx-auto" style="max-width: 960px;">
      <!-- Main Auth Card Centered -->
      <div class="card border-0 shadow-lg rounded-4 overflow-hidden my-2">
        <div class="row g-0">
          
          <!-- Left Banner Column -->
          <div class="col-md-5 bg-teal-banner text-white p-4 p-lg-5 d-flex flex-column justify-content-between position-relative">
            <!-- Brand Title -->
            <div class="position-relative z-1 text-center">
              <div class="d-inline-flex align-items-center justify-content-center rounded-4 bg-white bg-opacity-10 border border-white border-opacity-25 p-3 mb-3 shadow-sm">
                <i class="bi bi-journal-bookmark-fill text-white" style="font-size: 2.2rem;"></i>
              </div>
              <h1 class="fw-bold tracking-tight text-white mb-2 fs-2">Thư Viện Online</h1>
              <p class="small text-white-80 leading-relaxed mb-0">Nền tảng mượn trả & tra cứu sách trực tuyến hiện đại, nhanh chóng và thân thiện.</p>
            </div>
            <!-- Bottom Quote Box -->
            <div class="position-relative z-1 bg-white bg-opacity-10 border border-white border-opacity-25 p-3 rounded-3 text-start">
              <p class="small fst-italic text-white-80 m-0 leading-relaxed">
                <i class="bi bi-quote text-white fs-5 me-1"></i>
                "Một cuốn sách hay có thể thay đổi suy nghĩ, một thư viện tốt có thể thay đổi cuộc đời."
              </p>
            </div>
          </div>

          <!-- Right Form Column -->
          <div class="col-md-7 p-4 p-lg-5 bg-white d-flex flex-column justify-content-center text-start">
            <div class="mb-4 text-center">
              <h3 class="fw-bold text-dark m-0 fs-3">Đăng Nhập</h3>
            </div>

            <!-- Role Select Segmented Buttons -->
            <div class="mb-4">
              <div class="btn-group w-100 p-1 bg-light rounded-3 border" role="group">
                <button type="button" 
                  class="btn btn-sm py-2 px-3 rounded-2 border-0 fw-bold d-flex align-items-center justify-content-center gap-2"
                  :class="role === 'user' ? 'btn-teal shadow-sm text-white' : 'btn-light text-secondary'" 
                  @click="role = 'user'">
                  <i class="bi bi-person-fill fs-6"></i> 
                  <span>Độc giả</span>
                </button>
                <button type="button" 
                  class="btn btn-sm py-2 px-3 rounded-2 border-0 fw-bold d-flex align-items-center justify-content-center gap-2"
                  :class="role === 'admin' ? 'btn-teal shadow-sm text-white' : 'btn-light text-secondary'" 
                  @click="role = 'admin'">
                  <i class="bi bi-shield-lock-fill fs-6"></i> 
                  <span>Quản trị viên</span>
                </button>
              </div>
            </div>

            <!-- Form -->
            <form @submit.prevent="handleLogin" class="d-flex flex-column gap-3">
              <!-- Phone Input -->
              <div>
                <label class="form-label text-dark fw-semibold small mb-1">Số điện thoại <span class="text-danger">*</span></label>
                <div class="input-group">
                  <span class="input-group-text bg-light text-secondary border-end-0">
                    <i class="bi bi-telephone-fill"></i>
                  </span>
                  <input type="text" 
                    class="form-control form-control-lg bg-light border-start-0 fs-6" 
                    v-model="dienThoai" 
                    placeholder="Nhập số điện thoại đăng ký" 
                    required>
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
                    class="form-control form-control-lg bg-light border-start-0 border-end-0 fs-6" 
                    v-model="password" 
                    placeholder="Nhập mật khẩu" 
                    required>
                  <button type="button" 
                    class="input-group-text bg-light text-secondary border-start-0 cursor-pointer"
                    @click="showPassword = !showPassword"
                    :title="showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'">
                    <i class="bi" :class="showPassword ? 'bi-eye-slash-fill' : 'bi-eye-fill'"></i>
                  </button>
                </div>
              </div>
              
              <!-- Submit Button -->
              <button type="submit" 
                class="btn btn-teal btn-lg rounded-3 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2 py-3 mt-2 text-white" 
                :disabled="isLoading">
                <span v-if="isLoading" class="spinner-border spinner-border-sm me-2" role="status"></span>
                <i v-else class="bi bi-box-arrow-in-right fs-5"></i>
                <span>{{ isLoading ? 'Đang xác thực...' : 'ĐĂNG NHẬP' }}</span>
              </button>
            </form>

            <!-- Bottom Redirect -->
            <div class="text-center mt-4 pt-3 border-top" v-if="role === 'user'">
              <span class="text-muted small">Bạn chưa có tài khoản độc giả? </span>
              <router-link to="/register" class="fw-bold text-teal small text-decoration-none ms-1">
                Đăng ký ngay <i class="bi bi-arrow-right"></i>
              </router-link>
            </div>

            <div class="text-center mt-4 pt-3 border-top" v-else>
              <span class="text-muted small">Chế độ quản trị thư viện. </span>
              <button type="button" @click="role = 'user'" class="btn btn-link btn-sm p-0 fw-bold text-teal text-decoration-none ms-1">
                Chuyển sang giao diện Độc Giả
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import Swal from 'sweetalert2';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../store/auth.store';

const router = useRouter();
const authStore = useAuthStore();

const dienThoai = ref('');
const password = ref('');
const role = ref('user');
const isLoading = ref(false);
const showPassword = ref(false);
const rememberMe = ref(true);
const showQuickFill = ref(false);

const showHelpModal = () => {
    showQuickFill.value = true;
};

const fillAccount = (phone, pwd, targetRole) => {
    dienThoai.value = phone;
    password.value = pwd;
    role.value = targetRole;
    showQuickFill.value = false;
};

const handleLogin = async () => {
    isLoading.value = true;
    try {
        await authStore.login({
            dienThoai: dienThoai.value,
            password: password.value,
            role: role.value
        });
        
        if (authStore.isAdmin) {
            router.push('/admin');
        } else {
            router.push('/');
        }
        
        Swal.fire({
            icon: 'success',
            title: 'Đăng nhập thành công',
            text: `Chào mừng ${authStore.user?.ten || 'bạn'} quay trở lại!`,
            timer: 1500,
            showConfirmButton: false
        });
    } catch (error) {
        const errorMsg = error.response?.data?.message || 'Số điện thoại hoặc mật khẩu không chính xác';
        Swal.fire({
            title: 'Đăng nhập thất bại',
            text: errorMsg,
            icon: null,
            confirmButtonColor: '#0d9488'
        });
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
