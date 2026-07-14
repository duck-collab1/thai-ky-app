import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, Circle, RefreshCw, Baby, AlertTriangle, Clock, LogOut } from 'lucide-react';
import { doc, getDoc, setDoc, deleteField } from 'firebase/firestore';
import { db, ensureSignedIn } from './firebase';
import { Utensils, Pill } from 'lucide-react';
import { TRI_COLORS, CAUTIONS, STAGES, MEALS, SUPPLEMENTS_FULL, addDays, fmt, taskKey } from './constants';

export default function PregnancyTimeline({ user, onSwitchUser }) {
  const [lmp, setLmp] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [checked, setChecked] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  const docRef = doc(db, 'pregnancies', user.id);

  useEffect(() => {
    (async () => {
      try {
        await ensureSignedIn();
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          const data = snap.data();
          if (data.lmpDate) setLmp(new Date(data.lmpDate));
          if (data.checklist) setChecked(data.checklist);
        }
      } catch (e) {
        setErr('Không kết nối được với máy chủ. Kiểm tra cấu hình Firebase trong src/firebase.js.');
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.id]);

  const saveToFirestore = async (patch) => {
    setSaving(true);
    try {
      await setDoc(docRef, { displayName: user.displayName, ...patch }, { merge: true });
    } catch (e) {
      setErr('Lưu thất bại — kiểm tra kết nối mạng hoặc Firestore Rules.');
    } finally {
      setSaving(false);
    }
  };

  const handleSubmitLmp = async (e) => {
    e.preventDefault();
    if (!inputValue) return;
    const d = new Date(inputValue + 'T00:00:00');
    if (isNaN(d.getTime())) { setErr('Ngày không hợp lệ'); return; }
    const today = new Date();
    if (d > today) { setErr('Ngày đầu kỳ kinh cuối không thể ở tương lai'); return; }
    setErr('');
    setLmp(d);
    await saveToFirestore({ lmpDate: d.toISOString() });
  };

  const handleToggle = async (key) => {
    const next = { ...checked, [key]: !checked[key] };
    setChecked(next);
    await saveToFirestore({ checklist: next });
  };

  const handleResetDate = async () => {
    setLmp(null); setInputValue(''); setChecked({}); setErr('');
    await saveToFirestore({ lmpDate: deleteField(), checklist: deleteField() });
  };

  if (loading) {
    return (
      <div className="pt-root flex items-center justify-center" style={{ minHeight: '100vh' }}>
        <div style={{ color: '#6E8F72' }}>Đang tải…</div>
      </div>
    );
  }

  if (!lmp) {
    return (
      <div className="pt-root flex items-center justify-center p-6">
        <form onSubmit={handleSubmitLmp} className="pt-card pt-fade-in p-8 w-full" style={{ maxWidth: 420 }}>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2" style={{ color: '#6E8F72' }}>
              <Baby size={22} />
              <span className="pt-serif" style={{ fontSize: 14, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Xin chào, {user.displayName}</span>
            </div>
          </div>
          <h1 className="pt-serif" style={{ fontSize: 26, fontWeight: 600, margin: '6px 0 6px' }}>Ngày đầu kỳ kinh cuối là ngày nào?</h1>
          <p style={{ fontSize: 14, color: '#5C6B60', marginBottom: 20, lineHeight: 1.5 }}>
            Nhập ngày này để tính ra lộ trình khám thai và bổ sung theo từng ngày cụ thể, cùng ngày dự sinh.
          </p>
          <label style={{ fontSize: 13, fontWeight: 600, color: '#3A4A3E', display: 'block', marginBottom: 6 }}>Ngày đầu kỳ kinh cuối</label>
          <input
            type="date"
            className="pt-input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid #CFD9CF', fontSize: 15, fontFamily: 'inherit', marginBottom: 8 }}
          />
          {err && <div style={{ color: '#B85C7A', fontSize: 13, marginBottom: 8 }}>{err}</div>}
          <button type="submit" style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: 'none', background: '#6E8F72', color: '#fff', fontWeight: 600, fontSize: 15, cursor: 'pointer', marginTop: 8 }}>
            Tính lộ trình
          </button>
          <button type="button" onClick={onSwitchUser} className="flex items-center gap-1" style={{ margin: '14px auto 0', fontSize: 13, color: '#8A958B', background: 'none', border: 'none', cursor: 'pointer' }}>
            <LogOut size={13} /> Không phải tôi — đổi tên
          </button>
        </form>
      </div>
    );
  }

  const today = new Date();
  const diffDays = Math.floor((today - lmp) / 86400000);
  const currentWeek = Math.max(1, Math.floor(diffDays / 7) + 1);
  const dueDate = addDays(lmp, 280);
  const daysToDue = Math.floor((dueDate - today) / 86400000);
  const progress = Math.min(1, Math.max(0, diffDays / 280));
  const r = 88, circ = 2 * Math.PI * r;
  const currentTri = currentWeek <= 13 ? 1 : currentWeek <= 27 ? 2 : 3;
  const triColor = TRI_COLORS[currentTri];

  return (
    <div className="pt-root p-4 md:p-8">
      <div className="pt-fade-in" style={{ maxWidth: 720, margin: '0 auto' }}>

        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2" style={{ color: '#6E8F72' }}>
            <Baby size={20} />
            <span className="pt-serif" style={{ fontSize: 13, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{user.displayName}</span>
          </div>
          <div className="flex items-center gap-3">
            {saving && <span style={{ fontSize: 12, color: '#8A958B' }}>Đang lưu…</span>}
            <button onClick={handleResetDate} className="flex items-center gap-1" style={{ fontSize: 13, color: '#5C6B60', background: 'none', border: 'none', cursor: 'pointer' }}>
              <RefreshCw size={13} /> Đổi ngày
            </button>
            <button onClick={onSwitchUser} className="flex items-center gap-1" style={{ fontSize: 13, color: '#8A958B', background: 'none', border: 'none', cursor: 'pointer' }}>
              <LogOut size={13} /> Đổi tên
            </button>
          </div>
        </div>

        {err && <div className="pt-card p-3 mb-3" style={{ color: '#B85C7A', fontSize: 13, borderColor: '#B85C7A55' }}>{err}</div>}

        <div className="pt-card p-6 mb-5 flex flex-col md:flex-row items-center gap-6">
          <svg width="190" height="190" viewBox="0 0 190 190">
            <circle cx="95" cy="95" r={r} fill="none" stroke="#E4EAE3" strokeWidth="12" />
            <circle
              cx="95" cy="95" r={r} fill="none" stroke={triColor.main} strokeWidth="12"
              strokeDasharray={circ} strokeDashoffset={circ * (1 - progress)}
              strokeLinecap="round" transform="rotate(-90 95 95)"
            />
            <text x="95" y="90" textAnchor="middle" className="pt-serif" style={{ fontSize: 34, fontWeight: 600, fill: '#24312B' }}>{currentWeek}</text>
            <text x="95" y="112" textAnchor="middle" style={{ fontSize: 12, fill: '#5C6B60' }}>tuần</text>
          </svg>
          <div style={{ flex: 1, textAlign: 'left' }}>
            <div style={{ fontSize: 13, color: triColor.main, fontWeight: 600, marginBottom: 4 }}>{triColor.label}</div>
            <div className="flex items-center gap-2" style={{ marginBottom: 6 }}>
              <Calendar size={15} color="#5C6B60" />
              <span style={{ fontSize: 14 }}>Ngày dự sinh: <strong>{fmt(dueDate)}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={15} color="#5C6B60" />
              <span style={{ fontSize: 14 }}>
                {daysToDue > 0 ? <>Còn khoảng <strong>{daysToDue} ngày</strong></> : <strong>Đã đến hoặc qua ngày dự sinh</strong>}
              </span>
            </div>
          </div>
        </div>

        <div className="pt-card p-5 mb-5" style={{ background: triColor.tint, borderColor: triColor.main + '55' }}>
          <div className="flex items-start gap-2">
            <AlertTriangle size={16} color={triColor.main} style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: triColor.main, marginBottom: 4 }}>Lưu ý kiêng kỵ giai đoạn hiện tại</div>
              <div style={{ fontSize: 13.5, lineHeight: 1.5, color: '#3A4A3E' }}>{CAUTIONS[currentTri]}</div>
            </div>
          </div>
        </div>

        <div className="pt-card p-5 mb-5">
          <div className="flex items-center gap-2" style={{ marginBottom: 4 }}>
            <Utensils size={16} color={triColor.main} />
            <div style={{ fontSize: 13, fontWeight: 700, color: triColor.main }}>Gợi ý thực đơn — {triColor.label}</div>
          </div>
          <div style={{ fontSize: 12.5, color: '#5C6B60', marginBottom: 10 }}>{MEALS[currentTri].focus}</div>
          <div className="flex flex-col gap-2" style={{ marginBottom: 10 }}>
            {MEALS[currentTri].groups.map((g, i) => (
              <div key={i} style={{ fontSize: 13.5, lineHeight: 1.5 }}>
                <strong style={{ color: '#3A4A3E' }}>{g.label}:</strong> <span style={{ color: '#5C6B60' }}>{g.items}</span>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#3A4A3E', marginBottom: 4 }}>Món gợi ý</div>
          <div style={{ fontSize: 13.5, color: '#5C6B60' }}>{MEALS[currentTri].sample.join(' · ')}</div>
        </div>

        <div className="pt-card p-5 mb-5">
          <div className="flex items-center gap-2" style={{ marginBottom: 10 }}>
            <Pill size={16} color={triColor.main} />
            <div style={{ fontSize: 13, fontWeight: 700, color: triColor.main }}>Bổ sung đầy đủ — {triColor.label}</div>
          </div>
          <div className="flex flex-col gap-2">
            {SUPPLEMENTS_FULL[currentTri].map((s, i) => (
              <div key={i} className="flex justify-between flex-wrap gap-1" style={{ fontSize: 13.5, borderBottom: i < SUPPLEMENTS_FULL[currentTri].length - 1 ? '1px solid #EEF1EC' : 'none', paddingBottom: 6 }}>
                <span style={{ color: '#3A4A3E', fontWeight: 600, minWidth: 90 }}>{s.name}</span>
                <span style={{ color: '#5C6B60', flex: 1, textAlign: 'right' }}>{s.dose}</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 11.5, color: '#8A958B', marginTop: 10, lineHeight: 1.5 }}>
            Liều lượng chỉ mang tính tham khảo — cần theo chỉ định thực tế của bác sĩ, đặc biệt với tiền sử thiếu máu.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {STAGES.map((s) => {
            const start = addDays(lmp, (s.ws - 1) * 7);
            const end = addDays(lmp, s.we * 7 - 1);
            const isCurrent = currentWeek >= s.ws && currentWeek <= s.we;
            const isPast = currentWeek > s.we;
            const c = TRI_COLORS[s.tri];
            return (
              <div key={s.id} className="pt-card p-5" style={isCurrent ? { borderColor: c.main, borderWidth: 2, background: c.tint } : { opacity: isPast ? 0.6 : 1 }}>
                <div className="flex items-center justify-between flex-wrap gap-2" style={{ marginBottom: 10 }}>
                  <div>
                    <div style={{ fontSize: 12, color: c.main, fontWeight: 700, marginBottom: 2 }}>
                      Tuần {s.ws}–{s.we} · {fmt(start)} – {fmt(end)}
                    </div>
                    <div className="pt-serif" style={{ fontSize: 17, fontWeight: 600 }}>{s.title}</div>
                  </div>
                  {isCurrent && <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', background: c.main, padding: '3px 10px', borderRadius: 999 }}>ĐANG Ở ĐÂY</span>}
                </div>
                <div className="flex flex-col gap-1">
                  {s.tasks.map((t, idx) => {
                    const k = taskKey(s.id, idx);
                    const done = !!checked[k];
                    return (
                      <button key={k} onClick={() => handleToggle(k)} className="pt-task flex items-center gap-2" style={{ background: 'none', border: 'none', textAlign: 'left', padding: '5px 6px', borderRadius: 8, cursor: 'pointer', width: '100%' }}>
                        {done ? <CheckCircle2 size={16} color={c.main} style={{ flexShrink: 0 }} /> : <Circle size={16} color="#B7C2B8" style={{ flexShrink: 0 }} />}
                        <span style={{ fontSize: 13.5, color: done ? '#8A958B' : '#3A4A3E', textDecoration: done ? 'line-through' : 'none' }}>{t}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <p style={{ fontSize: 12, color: '#8A958B', textAlign: 'center', margin: '20px 0 4px' }}>
          Dữ liệu được lưu trên Firebase theo tên "{user.displayName}".
        </p>
      </div>
    </div>
  );
}
