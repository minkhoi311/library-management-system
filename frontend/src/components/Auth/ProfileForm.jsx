import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import { Card, Form, Button, Alert, Image, ListGroup } from 'react-bootstrap';

export default function ProfileForm() {
  const { user, login } = useAuth();

  const [formData, setFormData] = useState({
    full_name: user?.full_name || '', 
    phone: user?.phone || '',
    address: user?.address || '',
  });

  const [avatarFile, setAvatarFile] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) setAvatarFile(file);
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    const submitData = new FormData();
    submitData.append('full_name', formData.full_name);
    submitData.append('phone', formData.phone);
    submitData.append('address', formData.address);
    if (avatarFile) submitData.append('avatar', avatarFile);

    try {
      const response = await api.patch('users/current-user/', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      
      const updatedUser = { ...user, ...formData, avatar: response.data.avatar };
      login(updatedUser, localStorage.getItem('access_token')); 
      
      setMessage({ type: 'success', text: 'Cập nhật thông tin thành công!' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error(error);
      const errText = error.response?.data?.phone ? error.response.data.phone[0] : 'Cập nhật thất bại. Vui lòng thử lại!';
      setMessage({ type: 'danger', text: errText });
    }
  };

  // Xác định text hiển thị role
  const roleText = user?.role === 'ADMIN' ? 'Quản trị viên hệ thống' : 
                   user?.role === 'LIBRARIAN' ? 'Thủ thư thư viện' : 'Độc giả Thư Viện XYZ';

  return (
    <>
      {message.text && (
        <Alert variant={message.type} onClose={() => setMessage({ type: '', text: '' })} dismissible 
               className="position-fixed end-0 me-4 shadow" style={{ top: '80px', zIndex: 9999, minWidth: '250px' }}>
          {message.text}
        </Alert>
      )}

      <Card className="border-0 shadow-sm rounded-4 mb-4 w-100">
        <Card.Body className="p-4">
          <div className="text-center mb-4">
            <div className="position-relative d-inline-block">
              <Image src={avatarFile ? URL.createObjectURL(avatarFile) : (user.avatar || `https://ui-avatars.com/api/?name=U&background=0D8ABC&color=fff&size=150`)}
                     roundedCircle className="border border-3 border-white shadow-sm mb-3"
                     style={{ width: '110px', height: '110px', objectFit: 'cover' }} />
              <label className="btn btn-sm btn-primary rounded-circle position-absolute bottom-0 end-0 border border-2 border-white d-flex align-items-center justify-content-center mb-3 me-2"
                     style={{ width: '32px', height: '32px', cursor: 'pointer' }}>
                <i className="fas fa-camera text-white" style={{ fontSize: '0.8rem' }}></i>
                <Form.Control type="file" className="d-none" accept="image/*" onChange={handleAvatarChange} />
              </label>
            </div>
            <h5 className="fw-bold mb-1">{formData.full_name || user?.username}</h5>
            <p className="text-muted small">{roleText}</p>
          </div>

          <Form onSubmit={handleUpdateProfile}>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-secondary">HỌ VÀ TÊN</Form.Label>
              <Form.Control className="bg-light border-0" name="full_name" value={formData.full_name} onChange={handleChange} placeholder="Nhập họ và tên..." />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-secondary">EMAIL (Không thể đổi)</Form.Label>
              <Form.Control className="bg-light border-0 text-muted" value={user?.email || ''} readOnly />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-secondary">ĐỊA CHỈ</Form.Label>
              <Form.Control className="bg-light border-0" name="address" value={formData.address} onChange={handleChange} placeholder="Nhập địa chỉ..." />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-secondary">SỐ ĐIỆN THOẠI</Form.Label>
              <Form.Control type="tel" className="bg-light border-0" name="phone" value={formData.phone} onChange={handleChange} placeholder="Nhập số điện thoại..." />
            </Form.Group>

            <div className="d-grid mt-4">
              <Button variant="primary" type="submit" className="fw-bold py-2 rounded-3 shadow-sm">Lưu thay đổi</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>

      <Card className="border-0 shadow-sm rounded-4 overflow-hidden w-100">
        <ListGroup variant="flush" className="p-2">
          <ListGroup.Item action as={Link} to="/change-password" className="border-0 rounded-3 p-3 d-flex align-items-center mb-1">
            <div className="text-warning rounded-3 me-3 fs-5">🔒</div>
            <div className="flex-grow-1">
              <h6 className="mb-0 fw-semibold text-dark">Đổi mật khẩu</h6>
              <small className="text-muted">Bảo vệ tài khoản</small>
            </div>
            <span className="text-muted small">➜</span>
          </ListGroup.Item>
        </ListGroup>
      </Card>
    </>
  );
}