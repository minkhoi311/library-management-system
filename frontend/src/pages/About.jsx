import React from 'react';
import Header from './../components/Layout/Header';
import Footer from './../components/Layout/Footer';
import { Container, Row, Col, Card, Image, Button } from 'react-bootstrap';

export default function About() {
  
  const teamMembers = [
    {
      id: 1,
      name: "Nguyễn Văn A",
      role: "Trưởng ban Quản trị",
      avatar: "https://res.cloudinary.com/desvczltb/image/upload/v1764835262/kenny-eliason-1-aA2Fadydc-unsplash_ckv1kf.jpg" 
    },
    {
      id: 2,
      name: "Trần Thị B",
      role: "Thủ thư trưởng",
      avatar: "https://res.cloudinary.com/desvczltb/image/upload/v1764835262/kenny-eliason-1-aA2Fadydc-unsplash_ckv1kf.jpg"
    },
    {
      id: 3,
      name: "Lê Văn C",
      role: "Chuyên viên IT Hệ thống",
      avatar: "https://res.cloudinary.com/desvczltb/image/upload/v1764835262/kenny-eliason-1-aA2Fadydc-unsplash_ckv1kf.jpg"
    }
  ];

  return (
    <main className="flex-grow-1">
      <Header />
      
      {/* SECTION 1: CÂU CHUYỆN THƯ VIỆN */}
      <section className="py-5">
        <Container className="py-lg-5">
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <div className="position-relative ps-4 pt-4">
                {/* Sử dụng component Image của react-bootstrap */}
                <Image 
                  src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1000&auto=format&fit=crop" 
                  className="rounded-4 shadow-lg position-relative z-1" 
                  alt="Thư Viện XYZ" 
                  fluid
                  style={{ objectFit: 'cover', height: '400px', width: '100%' }}
                />
                <div 
                  className="position-absolute top-0 start-0 bg-primary rounded-4 w-100 h-100 mt-n4 ms-n4"
                  style={{ zIndex: 0, transform: "translate(-20px, -20px)" }}
                ></div>
              </div>
            </Col>

            <Col lg={6}>
              <span className="text-primary fw-bold text-uppercase ls-1">Câu chuyện của chúng tôi</span>
              <h2 className="display-5 fw-bold mt-2 mb-4">Không chỉ lưu trữ sách,<br/>Chúng tôi lan tỏa tri thức.</h2>
              <p className="lead text-secondary mb-4">
                Thành lập năm 2026, Thư Viện XYZ được xây dựng với mục tiêu số hóa nguồn tài liệu, giúp sinh viên và cộng đồng tiếp cận tri thức một cách dễ dàng và nhanh chóng nhất.
              </p>
              <p className="text-muted mb-4">
                Chúng tôi tin rằng sách là chìa khóa mở ra tương lai. Vì thế, tại XYZ, chúng tôi không ngừng cải tiến hệ thống quản lý mượn/trả và mở rộng danh mục tài liệu từ Công nghệ thông tin, Kinh tế đến Văn học, mang đến trải nghiệm tra cứu tối ưu nhất cho độc giả.
              </p>

              <div className="border-start border-4 border-primary p-3 bg-light rounded-end">
                <p className="fst-italic fs-5 text-dark text-center mb-1">
                  “A reader lives a thousand lives before he dies. The man who never reads lives only one.”
                </p>
                <small className="text-muted text-center d-block mb-2">
                  (Người đọc sách sống ngàn cuộc đời trước khi chết. Kẻ không bao giờ đọc chỉ sống duy nhất một lần.)
                </small>
                <footer className="fw-bold text-dark text-end me-3">
                  - George R.R. Martin
                </footer>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* SECTION 2: THỐNG KÊ */}
      <section className="py-5 bg-primary bg-opacity-10">
        <Container>
          <Row className="text-center g-4">
            <Col xs={6} md={3}>
              <h2 className="fw-bold text-primary display-4">10k+</h2>
              <p className="fw-bold text-dark mb-0">Đầu sách đa dạng</p>
            </Col>
            <Col xs={6} md={3}>
              <h2 className="fw-bold text-primary display-4">5k+</h2>
              <p className="fw-bold text-dark mb-0">Độc giả thường xuyên</p>
            </Col>
            <Col xs={6} md={3}>
              <h2 className="fw-bold text-primary display-4">24/7</h2>
              <p className="fw-bold text-dark mb-0">Tra cứu trực tuyến</p>
            </Col>
            <Col xs={6} md={3}>
              <h2 className="fw-bold text-primary display-4">50+</h2>
              <p className="fw-bold text-dark mb-0">Danh mục tài liệu</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* SECTION 3: TẠI SAO CHỌN CHÚNG TÔI */}
      <section className="py-5">
        <Container className="py-lg-5">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Tại sao chọn Thư Viện XYZ?</h2>
            <p className="text-secondary w-75 mx-auto">3 Giá trị cốt lõi mang lại trải nghiệm tuyệt vời cho độc giả</p>
          </div>

          <Row className="g-4">
            <Col md={4}>
              <Card className="h-100 border-0 shadow-sm text-center p-4 hover-up">
                <div className="mx-auto mb-4 bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: "70px", height: "70px" }}>
                  <span className="fs-2">⚡</span>
                </div>
                <h4 className="fw-bold">Tiện Lợi (Convenience)</h4>
                <p className="text-secondary">Tra cứu kho sách, kiểm tra tình trạng tồn kho và đặt trước sách mọi lúc, mọi nơi chỉ với vài cú click.</p>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 border-0 shadow-sm text-center p-4 hover-up">
                <div className="mx-auto mb-4 bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: "70px", height: "70px" }}>
                  <span className="fs-2">📚</span>
                </div>
                <h4 className="fw-bold">Phong Phú (Richness)</h4>
                <p className="text-secondary">Sở hữu hàng ngàn đầu sách thuộc nhiều lĩnh vực, liên tục được cập nhật theo nhu cầu học tập và nghiên cứu.</p>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 border-0 shadow-sm text-center p-4 hover-up">
                <div className="mx-auto mb-4 bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: "70px", height: "70px" }}>
                  <span className="fs-2">⚙️</span>
                </div>
                <h4 className="fw-bold">Hiện Đại (Modernity)</h4>
                <p className="text-secondary">Hệ thống quản lý thông minh giúp nhắc nhở trả sách tự động, tính phí phạt rõ ràng và gia hạn dễ dàng.</p>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* SECTION 4: ĐỘI NGŨ */}
      <section className="py-5 bg-light">
        <Container className="py-lg-5">
          <div className="d-flex justify-content-between align-items-end mb-5">
            <div>
              <span className="text-primary fw-bold text-uppercase">Ban Quản Trị</span>
              <h2 className="fw-bold">Đội Ngũ Vận Hành</h2>
            </div>
            {/* Sử dụng component Button thay cho thẻ button */}
            <Button variant="outline-dark" className="rounded-pill px-4">Xem tất cả ➜</Button>
          </div>

          <Row className="g-4">
            {teamMembers.map((member) => (
              <Col md={6} lg={4} key={member.id}>
                <Card className="border-0 rounded-4 overflow-hidden h-100 shadow-sm hover-up">
                  <Card.Img variant="top" src={member.avatar} alt={member.name} style={{ height: "250px", objectFit: "cover" }} />
                  <Card.Body className="text-center p-4">
                    <h5 className="fw-bold mb-1 text-primary">{member.name}</h5>
                    <small className="text-secondary fw-bold">{member.role}</small>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CSS tích hợp cho các hiệu ứng */}
      <style>{`
        .ls-1 {
          letter-spacing: 1px;
        }
        .hover-up {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .hover-up:hover {
          transform: translateY(-10px);
          box-shadow: 0 1rem 3rem rgba(0,0,0,.15) !important;
        }
      `}</style>
      
      <Footer />
    </main>
  );
}