import React, { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import { scrollToTop } from '../Layout/ScrollToTop';

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <>
      {isVisible && (
        <Button
          variant="primary" // Dùng màu primary chuẩn của Bootstrap
          onClick={scrollToTop}
          className="rounded-circle shadow d-flex align-items-center justify-content-center"
          style={{
            position: 'fixed',
            bottom: '40px',
            right: '40px',
            width: '50px',
            height: '50px',
            zIndex: 9999,
            opacity: 0.85,
            transition: 'all 0.3s ease-in-out',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '1';
            e.currentTarget.style.transform = 'translateY(-5px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '0.85';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
          title="Cuộn lên đầu trang"
        >
          {/* Dùng icon mũi tên lên của FontAwesome thay cho ảnh */}
          <i className="fas fa-arrow-up fs-5"></i> 
        </Button>
      )}
    </>
  );
}