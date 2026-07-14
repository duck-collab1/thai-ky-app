// Chuyển "Nguyễn Thị Hồng" -> "nguyen-thi-hong" để dùng làm document ID trên Firestore.
export function slugifyName(str) {
  return str
    .trim()
    .toLowerCase()
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
