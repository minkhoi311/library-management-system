import { describe, it, expect, beforeEach, vi } from 'vitest';
import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { AuthProvider, useAuth } from "../AuthContext.jsx";


const TestConsumer = () => {
  const { user, login, logout } = useAuth();
  return (
    <div>
      <span data-testid="user">{JSON.stringify(user)}</span>
      <button data-testid="login-btn" onClick={() => login({ username: 'test', role: 'READER' }, 'token123')}>
        Login
      </button>
      <button data-testid="logout-btn" onClick={logout}>Logout</button>
    </div>
  );
};

describe('AuthContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('provides null user by default', () => {
    render(<AuthProvider><TestConsumer /></AuthProvider>);
    expect(screen.getByTestId('user').textContent).toBe('null');
  });

  it('loads user from localStorage if present', () => {
    const savedUser = { username: 'existing', role: 'READER' };
    localStorage.setItem('user', JSON.stringify(savedUser));
    localStorage.setItem('access_token', 'existing-token');
    render(<AuthProvider><TestConsumer /></AuthProvider>);
    expect(JSON.parse(screen.getByTestId('user').textContent)).toEqual(savedUser);
  });

  it('clears corrupted localStorage data and returns null', () => {
    localStorage.setItem('user', 'invalid json');
    render(<AuthProvider><TestConsumer /></AuthProvider>);
    expect(screen.getByTestId('user').textContent).toBe('null');
    expect(localStorage.getItem('user')).toBeNull();
    expect(localStorage.getItem('access_token')).toBeNull();
  });

  it('login saves token and user to localStorage and updates context', () => {
    render(<AuthProvider><TestConsumer /></AuthProvider>);
    act(() => screen.getByTestId('login-btn').click());
    expect(localStorage.getItem('access_token')).toBe('token123');
    expect(JSON.parse(localStorage.getItem('user'))).toEqual({ username: 'test', role: 'READER' });
    expect(JSON.parse(screen.getByTestId('user').textContent)).toEqual({ username: 'test', role: 'READER' });
  });

  it('logout removes token and user from localStorage and sets user null', () => {
    render(<AuthProvider><TestConsumer /></AuthProvider>);
    act(() => screen.getByTestId('login-btn').click());
    act(() => screen.getByTestId('logout-btn').click());
    expect(localStorage.getItem('access_token')).toBeNull();
    expect(localStorage.getItem('user')).toBeNull();
    expect(screen.getByTestId('user').textContent).toBe('null');
  });
});