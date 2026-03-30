import React from 'react';

const HeroBanner = () => {
  return (
    <section 
      className="position-relative" 
      style={{ 
        height: '350px',
        // Thêm ảnh nền ở đây
        backgroundImage: "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000&auto=format&fit=crop')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Lớp phủ (Overlay) gradient tối màu để làm nổi bật chữ */}
      <div 
        className="position-absolute top-0 start-0 w-100 h-100" 
        style={{ background: 'linear-gradient(90deg, rgba(13, 110, 253, 0.9) 0%, rgba(0, 0, 0, 0.6) 100%)' }}
      ></div>

      {/* Nội dung chữ */}
      <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center">
        <div className="container px-4">
          {/* Thêm z-index để chữ nổi lên trên lớp overlay */}
          <div className="text-white col-lg-8 position-relative" style={{ zIndex: 2 }}>
            <h1 className="display-5 fw-bold mb-3">Thư Viện Số Trực Tuyến</h1>
            <p className="fs-5 mb-4 text-light opacity-75" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}>
              Tra cứu, mượn sách và quản lý tài liệu học tập dễ dàng, nhanh chóng.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;