import React from 'react';

const HeroBanner = () => {
  return (
    <section className="position-relative bg-primary" style={{ height: '350px' }}>
      <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center" style={{ background: 'linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%)' }}>
        <div className="container px-4">
          <div className="text-white col-lg-8">
            <h1 className="display-5 fw-bold mb-3">Thư Viện Số Trực Tuyến</h1>
            <p className="fs-5 mb-4 opacity-75">Tra cứu, mượn sách và quản lý tài liệu học tập dễ dàng, nhanh chóng.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;