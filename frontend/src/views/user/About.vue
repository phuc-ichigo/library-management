<template>
  <div class="about-page position-relative overflow-hidden">
    <!-- Decorative background elements -->
    <div class="position-absolute rounded-circle floating-element-1" style="width: 200px; height: 200px; background: rgba(var(--accent-rgb), 0.08); filter: blur(60px); right: 10%; top: 20%; pointer-events: none;"></div>
    <div class="position-absolute rounded-circle floating-element-2" style="width: 300px; height: 300px; background: rgba(40, 167, 69, 0.06); filter: blur(80px); left: 5%; bottom: 15%; pointer-events: none;"></div>

    <div class="container py-4 position-relative z-1">
      <!-- Top Section: Large Text -->
      <div class="text-center mb-5">
        <h1 class="display-5 fw-black text-dark mb-3 tracking-tight">
          Về <span class="text-gradient">Thư Viện Online</span>
        </h1>
        <div class="heading-line mx-auto mt-3"></div>
      </div>
      <!-- Section 1: Mission & Vision -->
      <div class="row g-4 mb-5 pb-4">
        <!-- Mission Card -->
        <div class="col-md-6">
          <div class="mission-vision-card h-100 p-5 rounded-5 shadow-sm border border-light position-relative overflow-hidden bg-white hover-lift">
            <div class="card-glow-effect bg-success-glow"></div>
            <div class="d-flex align-items-center mb-4 position-relative z-1">
              <div class="icon-circle bg-success bg-opacity-10 text-success me-3 shadow-sm rounded-4">
                <i class="bi bi-compass-fill fs-3"></i>
              </div>
              <h3 class="fw-bold mb-0 text-dark">Sứ Mệnh Của Chúng Tôi</h3>
            </div>
            <p class="text-muted fs-5 lh-lg mb-0 position-relative z-1" style="text-align: justify;">
              Thư Viện Online được thành lập với mục tiêu mang tri thức đến gần hơn với mọi người. Chúng tôi tin rằng mỗi cuốn sách là một cánh cửa mở ra thế giới mới, và việc tiếp cận những cánh cửa này cần phải dễ dàng, thuận tiện cho tất cả độc giả.
            </p>
          </div>
        </div>

        <!-- Vision Card -->
        <div class="col-md-6">
          <div class="mission-vision-card h-100 p-5 rounded-5 shadow-sm border border-light position-relative overflow-hidden bg-white hover-lift">
            <div class="card-glow-effect bg-accent-glow"></div>
            <div class="d-flex align-items-center mb-4 position-relative z-1">
              <div class="icon-circle icon-accent me-3 shadow-sm rounded-4">
                <i class="bi bi-eye-fill fs-3"></i>
              </div>
              <h3 class="fw-bold mb-0 text-dark">Tầm Nhìn Phát Triển</h3>
            </div>
            <p class="text-muted fs-5 lh-lg mb-0 position-relative z-1" style="text-align: justify;">
              Trở thành nền tảng thư viện số hàng đầu, kiến tạo một hệ sinh thái học tập hiện đại và thông minh. Nơi kết nối hàng triệu tâm hồn yêu sách, đồng thời nuôi dưỡng tinh thần tự học, tự nghiên cứu sáng tạo suốt đời trong cộng đồng.
            </p>
          </div>
        </div>
      </div>

      <!-- Section 2: Core Values -->
      <div class="mb-5 pb-4">
        <div class="text-center mb-5">
          <h2 class="fw-bolder text-gradient display-6">Giá Trị Cốt Lõi</h2>
          <div class="heading-line mx-auto"></div>
        </div>
        <div class="row g-4">
          <!-- Value 1 -->
          <div class="col-lg-4">
            <div class="value-card h-100 p-4 rounded-4 bg-white border border-light shadow-sm text-center hover-lift">
              <div class="icon-circle-lg bg-success bg-opacity-10 text-success mx-auto mb-4 rounded-circle shadow-sm">
                <i class="bi bi-journal-bookmark-fill fs-2"></i>
              </div>
              <h4 class="fw-bold text-dark mb-3">Đa Dạng & Chất Lượng</h4>
            </div>
          </div>

          <!-- Value 2 -->
          <div class="col-lg-4">
            <div class="value-card h-100 p-4 rounded-4 bg-white border border-light shadow-sm text-center hover-lift">
              <div class="icon-circle-lg icon-accent mx-auto mb-4 rounded-circle shadow-sm">
                <i class="bi bi-arrow-left-right fs-2"></i>
              </div>
              <h4 class="fw-bold text-dark mb-3">Tối Ưu & Nhanh Chóng</h4>
            </div>
          </div>

          <!-- Value 3 -->
          <div class="col-lg-4">
            <div class="value-card h-100 p-4 rounded-4 bg-white border border-light shadow-sm text-center hover-lift">
              <div class="icon-circle-lg bg-warning bg-opacity-10 text-warning mx-auto mb-4 rounded-circle shadow-sm">
                <i class="bi bi-people-fill fs-2"></i>
              </div>
              <h4 class="fw-bold text-dark mb-3">Văn Minh & Kết Nối</h4>
            </div>
          </div>
        </div>
      </div>

      <!-- Section 3: Commitment Card -->
      <div class="commitment-card p-5 rounded-5 shadow-sm border border-light text-center position-relative overflow-hidden hover-lift bg-white">
        <div class="position-absolute top-0 start-0 w-100 h-3 bg-primary bg-opacity-75"></div>
        <div class="position-relative z-1 max-w-700 mx-auto">
          <i class="bi bi-patch-check-fill text-primary display-5 mb-3 d-inline-block"></i>
          <h3 class="fw-bold text-dark mb-3">Cam Kết Của Chúng Tôi</h3>
          <p class="text-muted fs-5 lh-lg mb-4">
            Chúng tôi cam kết không ngừng đổi mới công nghệ, nâng cao chất lượng dịch vụ và cập nhật tài nguyên tri thức phong phú nhất để đồng hành cùng bạn trên con đường chinh phục đỉnh cao tri thức mới.
          </p>
          <router-link to="/books" class="btn btn-primary btn-lg rounded-pill px-5 py-3 fw-bold shadow-sm btn-glow">
            <i class="bi bi-journal-richtext me-2"></i>Khám Phá Thư Viện Ngay
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.text-primary { color: var(--accent) !important; }
.bg-primary { background-color: var(--accent) !important; }
.btn-primary { background-color: var(--accent) !important; border-color: var(--accent) !important; }
.icon-accent {
  background-color: rgba(var(--accent-rgb), 0.1) !important;
  color: var(--accent) !important;
}
.bg-accent-glow {
  background-color: rgba(var(--accent-rgb), 0.1) !important;
}
.bg-success-glow {
  background-color: rgba(40, 167, 69, 0.1) !important;
}
.btn-primary:hover { background-color: var(--accent-dark) !important; border-color: var(--accent-dark) !important; }

.max-w-700 { max-width: 700px; margin-left: auto; margin-right: auto; }

.text-gradient {
  color: var(--accent);
}

.icon-circle {
  width: 54px;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.4s ease;
}

.icon-circle-lg {
  width: 76px;
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.4s ease;
}

.hover-lift {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.hover-lift:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08) !important;
  border-color: rgba(var(--accent-rgb), 0.15) !important;
}

.mission-vision-card {
  border: 1px solid #f1f5f9;
}

.card-glow-effect {
  position: absolute;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  filter: blur(50px);
  top: -75px;
  right: -75px;
  z-index: 0;
  pointer-events: none;
}

.value-card {
  border: 1px solid #f1f5f9;
}

.value-card:hover .icon-circle-lg {
  transform: scale(1.1) rotate(10deg);
}

.heading-line {
  width: 60px;
  height: 4px;
  background: var(--accent);
  border-radius: 2px;
  margin-top: 15px;
}

.fw-black {
  font-weight: 900;
}

.btn-glow {
  transition: all 0.3s ease;
}

.btn-glow:hover {
  box-shadow: 0 0 20px rgba(var(--accent-rgb), 0.4) !important;
  transform: translateY(-2px);
}

.floating-element-1 {
  animation: float 12s ease-in-out infinite;
  z-index: 0;
}

.floating-element-2 {
  animation: float 15s ease-in-out infinite reverse;
  z-index: 0;
}

@keyframes float {
  0% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(30px) rotate(8deg); }
  100% { transform: translateY(0px) rotate(0deg); }
}

@media (min-width: 768px) {
  .border-start-md {
    border-left: 1px solid #e2e8f0 !important;
  }
}
</style>
