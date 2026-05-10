import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../../api/axios';
import Paginator from '../../components/Layout/Paginator';

export default function CategoryPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [formData, setFormData] = useState({ category_id: null, name: '', description: '' });

  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const [totalPages, setTotalPages] = useState(1);
  const PAGE_SIZE = 8; // số record mỗi trang

  useEffect(() => {
    fetchCategories(`/categories/?page=${currentPage}`);
  }, [currentPage]);

  const fetchCategories = async (url) => {
    try {
      const response = await api.get(url);
      setCategories(response.data.results || response.data);
      if (response.data.count) {
        setTotalPages(Math.ceil(response.data.count / PAGE_SIZE));
      }
      setLoading(false);
    } catch (error) {
      console.error("Lỗi không thể tải danh mục:", error);
      setLoading(false);
    }
  };

  const handlePageChange = (pageNumber) => {
    setSearchParams({ page: pageNumber });
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  const handleSave = async () => {
      setMessage({ type: '', text: '' });
    try {
      if (formData.category_id) {
        await api.patch(`/categories/${formData.category_id}/`, {
          name: formData.name,
          description: formData.description
        });
        setMessage({ type: 'success', text: 'Cập nhật thành công' });
      } else {
        await api.post('/categories/', {
          name: formData.name,
          description: formData.description
        });
        setMessage({ type: 'success', text: 'Thêm mới thành công' });
      }
      fetchCategories(`/categories/?page=${currentPage}`);
      setFormData({ category_id: null, name: '', description: '' });
    } catch (error) {
        console.log("Full Error Object:", error); // Xem cấu trúc error
        console.log("Data từ Backend:", error.response?.data); // Xem nội dung lỗi

      if (error.response && error.response.data) {
        const serverErrors = error.response.data;

        // Cách lấy lỗi linh hoạt:
        if (serverErrors.name) {
          // Lấy chuỗi 'category with this name already exists.'
          setMessage({ type: 'error', text: serverErrors.name[0] });
        } else {
          setMessage({ type: 'error', text: "Có lỗi xảy ra, vui lòng thử lại." });
        }

      }
    }
  };

  const handleDelete = async (category_id) => {
    if (!window.confirm('Bạn có chắc muốn xóa?')) return;
    try {
      await api.delete(`/categories/${category_id}/`);
      setMessage({ type: 'success', text: 'Xóa thành công' });
      fetchCategories(`/categories/?page=${currentPage}`);
    } catch (error) {
      setMessage({ type: 'error', text: 'Không thể xóa' });
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="bg-primary text-white text-center fw-bold p-3 rounded">
        QUẢN LÝ DANH MỤC SÁCH
      </h2>

        {message.text && (
          <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-danger'} alert-dismissible fade show`} role="alert">
            <strong>{message.type === 'success' ? 'Thành công!' : 'Lỗi!'}</strong> {message.text}
            <button type="button" className="btn-close" onClick={() => setMessage({type: '', text: ''})}></button>
          </div>
        )}
      {loading ? (
        <p>Đang tải...</p>
      ) : (
        <>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tên</th>
                <th>Mô tả</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {categories.map(cat => (
                <tr key={cat.category_id}>
                  <td>{cat.category_id}</td>
                  <td>{cat.name}</td>
                  <td>{cat.description}</td>
                  <td>
                    <button className="btn btn-sm btn-primary me-2"
                      onClick={() => setFormData(cat)}>Sửa</button>
                    <button className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(cat.category_id)}>Xóa</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Phân trang */}
          <Paginator
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
        <h3>{formData.category_id ? 'Cập nhật danh mục' : 'Thêm danh mục mới'}</h3>
      <div className="mb-3">
        <input
          type="text"
          placeholder="Tên"
          className="form-control"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>
      <div className="mb-3">
        <textarea
          placeholder="Mô tả"
          className="form-control"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>
      <button className="btn btn-success" onClick={handleSave}>
        {formData.category_id ? 'Cập nhật' : 'Thêm mới'}
      </button>
    </div>
  );
}
