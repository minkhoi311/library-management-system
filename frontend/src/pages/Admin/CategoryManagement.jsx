import React, { useState, useEffect } from 'react';
import api from '../../api/axios'; // Đảm bảo file axios đã cấu hình BaseURL và Token


export default function CategoryPage() {

  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [formData, setFormData] = useState({ category_id: null, name: '', description: '' });
  // 1. Lấy dữ liệu khi vào trang
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await api.get('/api/categories/');

      setCategories(response.data.results);
      console.log(response.data);
      console.log(categories);
      setLoading(false);
    } catch (error) {
      console.error("Lỗi không thể tải danh mục:", error);
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      if (formData.category_id) {
        await api.patch(`/api/categories/${formData.category_id}/`, {
          name: formData.name,
          description: formData.description
        });
        setMessage({ type: 'success', text: 'Cập nhật thành công' });
      } else {
        await api.post('/api/categories/', {
          name: formData.name,
          description: formData.description
        });
        setMessage({ type: 'success', text: 'Thêm mới thành công' });
      }
      fetchCategories();
      setFormData({ category_id: null, name: '', description: '' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Có lỗi xảy ra khi lưu' });
    }
  };

  // 3. Xóa category
  const handleDelete = async (category_id) => {
    if (!window.confirm('Bạn có chắc muốn xóa?')) return;
    try {
      await api.delete(`/api/categories/${category_id}`);
      setMessage({ type: 'success', text: 'Xóa thành công' });
      fetchCategories();
    } catch (error) {
      setMessage({ type: 'error', text: 'Không thể xóa' });
    }
  };

  return (


    <>

      <div className="container mt-4">
        <h2 className="bg-primary text-white text-center fw-bold p-3 rounded">
             QUẢN LÝ DANH MỤC SÁCH
        </h2>

        {message.text && (
          <div className={`alert alert-${message.type === 'error' ? 'danger' : 'success'}`}>
            {message.text}
          </div>
        )}

        {loading ? (
          <p>Đang tải...</p>
        ) : (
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
          {formData.id ? 'Cập nhật' : 'Thêm mới'}
        </button>
      </div>

    </>
  );
}