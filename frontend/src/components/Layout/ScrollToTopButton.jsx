import React, { useState, useEffect } from 'react';

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  // Điền link ảnh của bạn vào giữa 2 dấu nháy kép này nhé:
  const imageUrl = "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774866387/d8b0c677-7fb4-45c7-9ba5-2b4ff404842e_zaxdul.jpg"; 

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          // Xóa class btn-primary để mất nền xanh, thêm border-0 và p-0 để ảnh full viền
          className="rounded-circle shadow d-flex align-items-center justify-content-center border-0 p-0"
          style={{
            position: 'fixed',
            bottom: '40px',
            right: '40px',
            width: '55px', // Bạn có thể tăng giảm size nút ở đây
            height: '55px',
            zIndex: 9999,
            opacity: 0.85,
            transition: 'all 0.3s ease-in-out',
            backgroundColor: 'transparent', // Nền trong suốt
            overflow: 'hidden' // Đảm bảo ảnh bị cắt tròn theo khung
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '1';
            e.currentTarget.style.transform = 'translateY(-5px) scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '0.85';
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
          }}
          title="Cuộn lên đầu trang"
        >
          {/* Dùng thẻ img thay cho i */}
          <img 
            src={imageUrl} 
            alt="Scroll to top" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
        </button>
      )}
    </>
  );
}