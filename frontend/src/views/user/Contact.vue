<template>
  <div class="contact-page position-relative overflow-hidden min-vh-100 py-3">
    <div class="container position-relative z-1 py-2 py-lg-3">
      <!-- Top Section: Large Text -->
      <div class="text-center mb-4">
        <h1 class="display-5 fw-black text-dark mb-0 tracking-tight">
          Kết Nối Với <span class="text-gradient">Thư viện Online</span>
        </h1>
      </div>

      <!-- Middle Section: Form in the center -->
      <div class="row mb-4 justify-content-center">
        <div class="col-lg-8 col-xl-7">
          <div class="form-glass-card p-3 p-md-4 rounded-5 shadow-sm bg-white border border-light position-relative overflow-hidden">
            <div class="card-glow-effect bg-success-glow"></div>
            
            <h3 class="fw-bold mb-4 text-dark text-center position-relative z-1">Gửi Lời Nhắn</h3>
            
            <div class="position-relative z-1">
              <form @submit.prevent="submitForm">
                <div class="row g-3">
                  <div class="col-md-6">
                    <div class="form-floating">
                      <input type="text" class="form-control custom-input" id="nameInput" placeholder="Họ và Tên" required>
                      <label for="nameInput"><i class="bi bi-person me-2"></i>Họ và Tên</label>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="form-floating">
                      <input type="email" class="form-control custom-input" id="emailInput" placeholder="Email" required>
                      <label for="emailInput"><i class="bi bi-envelope me-2"></i>Email</label>
                    </div>
                  </div>
                  <div class="col-12">
                    <div class="form-floating">
                      <input type="text" class="form-control custom-input" id="subjectInput" placeholder="Tiêu Đề" required>
                      <label for="subjectInput"><i class="bi bi-chat-square-text me-2"></i>Tiêu Đề</label>
                    </div>
                  </div>
                  <div class="col-12">
                    <div class="form-floating">
                      <textarea class="form-control custom-input" id="messageInput" placeholder="Nội Dung" style="height: 110px" required></textarea>
                      <label for="messageInput"><i class="bi bi-pencil me-2"></i>Nội Dung Lời Nhắn...</label>
                    </div>
                  </div>
                  <div class="col-12 mt-3">
                    <button type="submit" class="btn btn-primary btn-lg w-100 fw-bold rounded-pill shadow-sm py-2.5 btn-glow">
                      <i class="bi bi-send-fill me-2"></i> Gửi Tin Nhắn
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Section: 3 horizontal cards -->
      <div class="row g-3 justify-content-center">
        <!-- Item 1: Dia Chi -->
        <div class="col-md-4">
          <div class="contact-card-item d-flex align-items-center p-3 rounded-4 bg-white border border-light shadow-sm hover-lift h-100">
            <div class="icon-circle icon-accent me-4 shadow-sm rounded-3">
              <i class="bi bi-geo-alt-fill fs-3"></i>
            </div>
            <div>
              <h6 class="fw-bold mb-1 text-dark">Địa Chỉ</h6>
              <span class="text-muted small">123 Đường 3/2, Phường Tân An, TP. Cần Thơ</span>
            </div>
          </div>
        </div>

        <!-- Item 2: Email -->
        <div class="col-md-4">
          <div class="contact-card-item d-flex align-items-center p-3 rounded-4 bg-white border border-light shadow-sm hover-lift h-100">
            <div class="icon-circle icon-accent me-4 shadow-sm rounded-3">
              <i class="bi bi-envelope-fill fs-3"></i>
            </div>
            <div>
              <h6 class="fw-bold mb-1 text-dark">Email</h6>
              <span class="text-muted small">thuvien@online.vn</span>
            </div>
          </div>
        </div>

        <!-- Item 3: Dien Thoai -->
        <div class="col-md-4">
          <div class="contact-card-item d-flex align-items-center p-3 rounded-4 bg-white border border-light shadow-sm hover-lift h-100">
            <div class="icon-circle icon-accent me-4 shadow-sm rounded-3">
              <i class="bi bi-telephone-fill fs-3"></i>
            </div>
            <div>
              <h6 class="fw-bold mb-1 text-dark">Điện Thoại</h6>
              <span class="text-muted small">+84 123 456 789</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Swal from 'sweetalert2';

const submitForm = () => {
    Swal.fire({
        icon: 'success',
        title: 'Đã gửi thành công!',
        text: 'Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi sớm nhất có thể.',
        confirmButtonColor: '#0284c7',
        background: '#fff',
        backdrop: `rgba(0,0,0,0.4)`
    });
};
</script>

<style scoped>
.text-primary { color: var(--accent) !important; }
.bg-primary { background-color: var(--accent) !important; }
.border-primary { border-color: var(--accent) !important; }
.btn-primary { background-color: var(--accent) !important; border-color: var(--accent) !important; }
.btn-primary:hover { background-color: var(--accent-dark) !important; border-color: var(--accent-dark) !important; }
.text-gradient {
  color: var(--accent);
}

.form-glass-card {
  border: 1px solid #f1f5f9;
}

.card-glow-effect {
  position: absolute;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  filter: blur(60px);
  z-index: 0;
  pointer-events: none;
}

.bg-success-glow {
  background-color: rgba(40, 167, 69, 0.06) !important;
  bottom: -90px;
  left: -90px;
}

.icon-circle {
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.4s ease;
}

.icon-accent {
  background-color: rgba(var(--accent-rgb), 0.1) !important;
  color: var(--accent) !important;
}

.contact-card-item {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  border: 1px solid #f1f5f9 !important;
}

.contact-card-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.06) !important;
  border-color: rgba(var(--accent-rgb), 0.15) !important;
}

.contact-card-item:hover .icon-circle {
  transform: scale(1.1) rotate(5deg);
}

.custom-input {
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 0.75rem;
  transition: all 0.3s ease;
}

.custom-input:focus {
  background-color: #fff;
  border-color: var(--accent);
  box-shadow: 0 0 0 0.25rem rgba(var(--accent-rgb), 0.15) !important;
}

.form-floating > input.custom-input.form-control {
  height: 3rem;
  padding-top: 1.15rem;
  padding-bottom: 0.25rem;
}

.form-floating > input.custom-input.form-control:focus ~ label,
.form-floating > input.custom-input.form-control:not(:placeholder-shown) ~ label {
  transform: scale(0.85) translateY(-0.6rem) translateX(0.15rem);
}

.form-floating label {
  color: #6c757d;
  padding-left: 1.25rem;
  padding-top: 0.8rem;
}

.form-floating > .form-control {
  padding-left: 1.25rem;
}

.btn-glow {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.btn-glow:hover {
  box-shadow: 0 10px 25px rgba(var(--accent-rgb), 0.3) !important;
  transform: translateY(-2px);
}

.fw-black {
  font-weight: 900;
}

.tracking-tight {
  letter-spacing: -0.02em;
}
</style>
