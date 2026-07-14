import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { slugifyName } from './slug';
// Lưu ý: thẻ <style> chứa STYLE dùng chung đã được App.jsx chèn ở cấp cao nhất.

const LAST_NAME_KEY = 'thaiky_ten_me';

export default function Login({ onIdentified }) {
  const [name, setName] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(LAST_NAME_KEY);
    if (saved) setName(saved);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setErr('Vui lòng nhập tên đầy đủ (ít nhất 2 ký tự)');
      return;
    }
    const slug = slugifyName(trimmed);
    if (!slug) {
      setErr('Tên không hợp lệ, vui lòng thử lại');
      return;
    }
    localStorage.setItem(LAST_NAME_KEY, trimmed);
    onIdentified({ displayName: trimmed, id: slug });
  };

  return (
    <div className="pt-root flex items-center justify-center p-6">
      <form onSubmit={handleSubmit} className="pt-card pt-fade-in p-8 w-full" style={{ maxWidth: 420 }}>
        <div className="flex items-center gap-2 mb-1" style={{ color: '#6E8F72' }}>
          <Heart size={22} />
          <span className="pt-serif" style={{ fontSize: 14, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Lộ trình thai kỳ</span>
        </div>
        <h1 className="pt-serif" style={{ fontSize: 24, fontWeight: 600, margin: '6px 0 6px' }}>Tên mẹ là gì?</h1>
        <p style={{ fontSize: 14, color: '#5C6B60', marginBottom: 20, lineHeight: 1.5 }}>
          Nhập tên để nhận diện và lưu trữ lộ trình riêng. Lần sau mở lại, nhập đúng tên này sẽ thấy lại dữ liệu cũ.
        </p>
        <label style={{ fontSize: 13, fontWeight: 600, color: '#3A4A3E', display: 'block', marginBottom: 6 }}>Tên mẹ</label>
        <input
          type="text"
          className="pt-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ví dụ: Nguyễn Thị Hồng"
          style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid #CFD9CF', fontSize: 15, fontFamily: 'inherit', marginBottom: 8 }}
        />
        {err && <div style={{ color: '#B85C7A', fontSize: 13, marginBottom: 8 }}>{err}</div>}
        <button type="submit" style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: 'none', background: '#6E8F72', color: '#fff', fontWeight: 600, fontSize: 15, cursor: 'pointer', marginTop: 8 }}>
          Tiếp tục
        </button>
        <p style={{ fontSize: 11.5, color: '#8A958B', marginTop: 14, lineHeight: 1.5 }}>
          Lưu ý: đây là cách nhận diện đơn giản, không phải mật khẩu bảo mật. Ai biết đúng tên bạn nhập cũng có thể xem được dữ liệu này.
        </p>
      </form>
    </div>
  );
}
