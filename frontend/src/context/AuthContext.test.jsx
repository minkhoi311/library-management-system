import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AuthProvider, useAuth } from './AuthContext';

describe('AuthContext & useAuth Hook', () => {

  // Dọn dẹp localStorage trước mỗi lần chạy test để đảm bảo môi trường sạch
  beforeEach(() => {
    window.localStorage.clear();
    vi.clearAllMocks();
  });

  // ------------------------------------------------------------------
  // TEST CASE 1: Khởi tạo với localStorage trống
  // ------------------------------------------------------------------
  it('khởi tạo user là null khi localStorage không có dữ liệu', () => {
    // renderHook kết hợp với wrapper là cách chuẩn để test Context
    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    // Lúc mới vào trang chưa đăng nhập, user phải là null
    expect(result.current.user).toBeNull();
  });

  // ------------------------------------------------------------------
  // TEST CASE 2: Khởi tạo với localStorage có sẵn dữ liệu hợp lệ
  // ------------------------------------------------------------------
  it('đọc dữ liệu từ localStorage và khởi tạo user thành công', () => {
    const mockUserData = { username: 'reader_1', role: 'READER' };
    window.localStorage.setItem('user', JSON.stringify(mockUserData));

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    // Nó phải tự động lấy dữ liệu từ localStorage bỏ vào state
    expect(result.current.user).toEqual(mockUserData);
  });

  // ------------------------------------------------------------------
  // TEST CASE 3: Khởi tạo với localStorage bị lỗi (Corrupt JSON)
  // ------------------------------------------------------------------
  it('trả về null và dọn dẹp localStorage nếu dữ liệu JSON bị hỏng', () => {
    // Cố tình nhét một chuỗi không phải JSON hợp lệ vào
    window.localStorage.setItem('user', 'invalid-json-string');
    window.localStorage.setItem('access_token', 'old-token');

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    // Hook phải bắt được lỗi (catch), trả về null và dọn dẹp rác
    expect(result.current.user).toBeNull();
    expect(window.localStorage.getItem('user')).toBeNull();
    expect(window.localStorage.getItem('access_token')).toBeNull();
  });

  // ------------------------------------------------------------------
  // TEST CASE 4: Chức năng Login
  // ------------------------------------------------------------------
  it('cập nhật state và localStorage khi gọi hàm login()', () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    const mockUser = { username: 'librarian_1', role: 'LIBRARIAN' };
    const mockToken = 'super-secret-token';

    // Bất cứ khi nào gọi hàm làm thay đổi state của React trong test, phải bọc trong act()
    act(() => {
      result.current.login(mockUser, mockToken);
    });

    // 1. State phải được cập nhật
    expect(result.current.user).toEqual(mockUser);
    
    // 2. LocalStorage phải được lưu đúng
    expect(window.localStorage.getItem('access_token')).toBe(mockToken);
    expect(JSON.parse(window.localStorage.getItem('user'))).toEqual(mockUser);
  });

  // ------------------------------------------------------------------
  // TEST CASE 5: Chức năng Logout
  // ------------------------------------------------------------------
  it('xóa state và localStorage khi gọi hàm logout()', () => {
    // Setup sẵn trạng thái đã đăng nhập
    window.localStorage.setItem('access_token', 'token-123');
    window.localStorage.setItem('user', JSON.stringify({ username: 'admin' }));

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    // Thực hiện logout
    act(() => {
      result.current.logout();
    });

    // 1. State phải về null
    expect(result.current.user).toBeNull();
    
    // 2. LocalStorage phải sạch bóng
    expect(window.localStorage.getItem('access_token')).toBeNull();
    expect(window.localStorage.getItem('user')).toBeNull();
  });

  // ------------------------------------------------------------------
  // TEST CASE 6: Bắt lỗi khi dùng sai chỗ (Rất quan trọng)
  // ------------------------------------------------------------------
  it('ném ra lỗi nếu gọi useAuth bên ngoài AuthProvider', () => {
    // Tắt tạm console.error để terminal không bị đỏ lòm do cố tình gây lỗi
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    // Cố tình không bọc { wrapper: AuthProvider }
    expect(() => renderHook(() => useAuth())).toThrowError(
      "useAuth phải được bọc trong AuthProvider"
    );

    consoleSpy.mockRestore();
  });

});