export const STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;0,600;0,700;1,500&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; }
  .pt-root { font-family: 'Be Vietnam Pro', sans-serif; background: #F3F6F2; min-height: 100vh; color: #24312B; }
  .pt-serif { font-family: 'Lora', serif; }
  .pt-card { background: #FFFFFF; border: 1px solid #DEE6DD; border-radius: 18px; }
  .pt-input:focus { outline: none; box-shadow: 0 0 0 3px rgba(110,143,114,0.25); }
  .pt-fade-in { animation: pt-fade 0.5s ease both; }
  @keyframes pt-fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
  .pt-task { transition: background 0.15s ease; }
  .pt-task:hover { background: #F6F5EF; }
  .flex { display: flex; }
  .flex-col { flex-direction: column; }
  .items-center { align-items: center; }
  .items-start { align-items: flex-start; }
  .justify-center { justify-content: center; }
  .justify-between { justify-content: space-between; }
  .flex-wrap { flex-wrap: wrap; }
  .gap-1 { gap: 4px; }
  .gap-2 { gap: 8px; }
  .gap-3 { gap: 12px; }
  .gap-6 { gap: 24px; }
  .p-4 { padding: 16px; }
  .p-5 { padding: 20px; }
  .p-6 { padding: 24px; }
  .p-8 { padding: 32px; }
  .mb-1 { margin-bottom: 4px; }
  .mb-5 { margin-bottom: 20px; }
  .w-full { width: 100%; }
  @media (min-width: 768px) { .md\\:flex-row { flex-direction: row; } .md\\:p-8 { padding: 32px; } }
`;

export const TRI_COLORS = {
  1: { main: '#6E8F72', tint: '#EAF1EA', label: 'Tam cá nguyệt 1' },
  2: { main: '#B85C7A', tint: '#F7EBEF', label: 'Tam cá nguyệt 2' },
  3: { main: '#2F5D62', tint: '#E9F0F0', label: 'Tam cá nguyệt 3' },
};

export const CAUTIONS = {
  1: 'Tránh hoàn toàn rượu bia, thuốc lá. Hạn chế đu đủ xanh, rau ngót, nha đam, rau răm. Không tự ý dùng thuốc. Tránh xông hơi, tắm nước quá nóng.',
  2: 'Tránh cá nhiễm thủy ngân cao, đồ sống/tái, phô mai chưa tiệt trùng. Caffeine dưới 200mg/ngày. Tiêm phòng uốn ván đúng lịch.',
  3: 'Tránh nằm ngửa lâu, mang vác nặng, đứng một chỗ lâu. Đếm cử động thai mỗi ngày. Chuẩn bị hồ sơ và đồ dùng đi sinh.',
};

export const STAGES = [
  { id: 'g1', ws: 1, we: 5, tri: 1, title: 'Ngay khi phát hiện có thai', tasks: [
    'Thử lại que thử vào sáng sớm để xác nhận',
    'Đặt lịch khám thai lần đầu (sớm hơn nếu có tiền sử thiếu máu)',
    'Ngừng rượu bia, thuốc lá; rà soát thuốc đang dùng',
    'Bắt đầu acid folic 400-800mcg/ngày + sắt đa vi chất',
    'Xét nghiệm CBC + ferritin nếu có tiền sử thiếu máu',
  ]},
  { id: 'g2', ws: 6, we: 8, tri: 1, title: 'Khám thai lần đầu', tasks: [
    'Siêu âm xác định thai trong tử cung, tim thai',
    'Xét nghiệm nhóm máu, viêm gan B, HIV, giang mai, rubella',
    'CBC + ferritin (nếu chưa làm), điều chỉnh liều sắt',
    'Tính tuổi thai và ngày dự sinh chính xác',
  ]},
  { id: 'g3', ws: 9, we: 13, tri: 1, title: 'Sàng lọc quý 1', tasks: [
    'Siêu âm đo độ mờ da gáy',
    'Double test hoặc NIPT',
    'Cân nhắc bổ sung DHA 200mg/ngày',
  ]},
  { id: 'g4', ws: 14, we: 20, tri: 2, title: 'Sàng lọc quý 2', tasks: [
    'Triple test (nếu chưa làm NIPT)',
    'Siêu âm hình thái học (tuần 18-22)',
    'Bổ sung canxi 1000-1200mg/ngày, vitamin D 600 IU/ngày',
  ]},
  { id: 'g5', ws: 21, we: 27, tri: 2, title: 'Tầm soát tiểu đường thai kỳ', tasks: [
    'Nghiệm pháp dung nạp glucose (tuần 24-28)',
    'Tiêm phòng uốn ván mũi 1',
    'Tái xét nghiệm CBC (thiếu máu sinh lý giữa thai kỳ)',
  ]},
  { id: 'g6', ws: 28, we: 35, tri: 3, title: 'Khám mỗi 2 tuần', tasks: [
    'Siêu âm tăng trưởng thai, vị trí nhau, nước ối',
    'Tiêm phòng uốn ván mũi 2',
    'Theo dõi huyết áp, protein niệu (tiền sản giật)',
    'Đếm cử động thai hằng ngày',
  ]},
  { id: 'g7', ws: 36, we: 40, tri: 3, title: 'Khám mỗi tuần đến khi sinh', tasks: [
    'Kiểm tra ngôi thai, độ mở cổ tử cung',
    'Non-stress test nếu cần',
    'Chuẩn bị hồ sơ sinh và đồ dùng mẹ, bé',
  ]},
];

export function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}
export function fmt(d) {
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}
export function taskKey(stageId, idx) {
  return `${stageId}-${idx}`;
}
