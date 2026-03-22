import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/header'; 
import '../styles/ReaderPage.css'; 
import '../styles/reader.css'; 

export default function ReaderPage() {
    const navigate = useNavigate();
    const [currentTab, setCurrentTab] = useState('info'); 

    return (
        <div className="reader-layout-container">
            <Header />
            
            {/* Thanh Tab ngang chọn chế độ */}
            <div className="mode-tabs-container">
                <div className="mode-tab" onClick={() => navigate('/admin')}>QUẢN TRỊ VIÊN</div>
                <div className="mode-tab active">ĐỘC GIẢ</div>
            </div>

            <div className="reader-body-wrapper">
                {/* SIDEBAR BÊN TRÁI */}
                <div className="reader-sidebar">
                    <ul className="reader-menu-list">
                        <li className={`reader-menu-item ${currentTab === 'info' ? 'active' : ''}`}
                            onClick={() => setCurrentTab('info')}>
                            <span className="menu-icon">👤</span> Thông tin cá nhân
                        </li>
                        
                        <li className={`reader-menu-item ${currentTab === 'history' ? 'active' : ''}`}
                            onClick={() => setCurrentTab('history')}>
                            <span className="menu-icon">📜</span> Lịch sử mượn
                        </li>
                        
                        <li className={`reader-menu-item ${currentTab === 'docs' ? 'active' : ''}`}
                            onClick={() => setCurrentTab('docs')}>
                            <span className="menu-icon">📚</span> Danh mục tài liệu
                        </li>

                        <li className={`reader-menu-item ${currentTab === 'password' ? 'active' : ''}`}
                            onClick={() => setCurrentTab('password')}>
                            <span className="menu-icon">🔑</span> Đổi mật khẩu
                        </li>
                    </ul>
                </div>

                {/* NỘI DUNG BÊN PHẢI */}
                <div className="reader-main-content">
                    <div className="card reader-card-custom p-4">
                        {currentTab === 'info' && (
                            <div className="fade-in">
                                <h4 className="text-primary fw-bold mb-4">THÔNG TIN ĐỘC GIẢ</h4>
                                <div className="reader-info-grid">
                                    <p><strong>Họ tên:</strong> Nguyen Thi A</p>
                                    <p><strong>Mã số:</strong> 2251010000</p>
                                    <p><strong>Ngày sinh:</strong> 12/12/2003</p>
                                    <p><strong>Đối tượng:</strong> Sinh viên</p>
                                </div>
                            </div>
                        )}

                        {currentTab === 'history' && (
                            <div className="fade-in">
                                <h4 className="text-primary fw-bold mb-4">LỊCH SỬ MƯỢN SÁCH</h4>
                                <table className="table table-hover">
                                    <thead className="table-light">
                                        <tr>
                                            <th>Tên sách</th>
                                            <th>Ngày mượn</th>
                                            <th>Ngày trả</th>
                                            <th>Trạng thái</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Lập trình ReactJS</td>
                                            <td>10/03/2026</td>
                                            <td>--</td>
                                            <td><span className="badge bg-warning text-dark">Đang mượn</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {currentTab === 'docs' && (
                            <div className="fade-in">
                                <h4 className="text-primary fw-bold mb-4">DANH MỤC TÀI LIỆU</h4>
                                <p>Đang cập nhật dữ liệu tài liệu...</p>
                            </div>
                        )}

                        {currentTab === 'password' && (
                            <div className="fade-in">
                                <h4 className="text-primary fw-bold mb-4">ĐỔI MẬT KHẨU</h4>
                                <div style={{maxWidth: '400px'}}>
                                    <label className="form-label">Mật khẩu cũ</label>
                                    <input type="password" class="form-control mb-3" />
                                    <label className="form-label">Mật khẩu mới</label>
                                    <input type="password" class="form-control mb-3" />
                                    <button className="btn btn-primary px-4">Cập nhật</button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}