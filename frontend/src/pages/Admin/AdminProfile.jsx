import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

import ProfileForm from '../../components/Auth/ProfileForm'; 

export default function AdminProfile() {
  return (
    <Container className="py-4">
      <h3 className="fw-bold text-dark mb-4 border-bottom pb-2">
        HỒ SƠ CÁ NHÂN
      </h3>
      
      <Row className="justify-content-center">
        <Col md={10} lg={8} xl={6}>
          <ProfileForm />
        </Col>
      </Row>
    </Container>
  );
}