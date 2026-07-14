import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// ⚠️ THAY CÁC GIÁ TRỊ BÊN DƯỚI bằng config lấy từ Firebase Console:
// Project settings → General → Your apps → SDK setup and configuration
// (Các giá trị này được thiết kế để công khai trong mã nguồn frontend —
// việc bảo vệ dữ liệu thực sự nằm ở Firestore Security Rules, xem firestore.rules)
const firebaseConfig = {
  apiKey: "AIzaSyCx7ZsZgj907lbUR72ayFvXctGXFC_OBis",
  authDomain: "metre-2246e.firebaseapp.com",
  projectId: "metre-2246e",
  storageBucket: "metre-2246e.firebasestorage.app",
  messagingSenderId: "861966933628",
  appId: "1:861966933628:web:830aac29eb426d30dff3f9"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Đăng nhập ẩn danh — cần thiết để Firestore Rules (request.auth != null) cho phép đọc/ghi.
// Đây KHÔNG phải là xác thực theo tên mẹ; tên mẹ chỉ dùng làm khóa (document ID) để lưu dữ liệu.
export function ensureSignedIn() {
  return new Promise((resolve, reject) => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        resolve(user);
      } else {
        signInAnonymously(auth).then((cred) => resolve(cred.user)).catch(reject);
      }
    });
  });
}
