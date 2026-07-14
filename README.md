# Lộ trình thai kỳ

Web app: nhập tên mẹ (thay cho tài khoản/mật khẩu) → nhập ngày đầu kỳ kinh cuối → nhận lộ trình khám thai và bổ sung theo ngày cụ thể. Dữ liệu lưu trên Firebase, tự động khôi phục khi mở lại và nhập đúng tên.

## 1. Tạo dự án Firebase

1. Vào https://console.firebase.google.com → **Add project** → đặt tên tùy ý.
2. Trong dự án, vào **Build → Firestore Database → Create database** → chọn chế độ **Production mode** → chọn khu vực gần Việt Nam (vd `asia-southeast1`).
3. Vào **Build → Authentication → Get started** → tab **Sign-in method** → bật **Anonymous**.
4. Vào **Project settings** (biểu tượng bánh răng) → mục **Your apps** → bấm biểu tượng `</>` để tạo Web App → đặt tên → **Register app**.
5. Copy đoạn `firebaseConfig` hiện ra, dán đè vào file `src/firebase.js` (thay các giá trị `YOUR_...`).

> Các giá trị trong `firebaseConfig` (apiKey, projectId...) được thiết kế để công khai trong mã nguồn frontend — đây là cách Firebase hoạt động bình thường. Việc bảo vệ dữ liệu thực sự nằm ở **Firestore Security Rules** (file `firestore.rules`), không phải ở việc giấu config.

## 2. Lưu ý quan trọng về bảo mật

Theo yêu cầu, trang đầu chỉ nhận diện bằng **tên mẹ**, không có mật khẩu thật. Điều này rất tiện nhưng có đánh đổi: **ai biết đúng tên đã nhập cũng xem/sửa được dữ liệu đó**, vì tên chỉ được dùng làm khóa lưu trữ chứ không xác thực danh tính thật.

Phù hợp cho mục đích cá nhân/gia đình. Nếu sau này muốn chặt chẽ hơn, có thể thêm một mã PIN 4-6 số đi kèm tên (mình có thể làm thêm khi bạn cần).

## 3. Chạy thử ở máy local

Cần cài [Node.js](https://nodejs.org) (bản 18 trở lên) trước.

```bash
npm install
npm run dev
```

Mở trình duyệt vào địa chỉ hiện ra (thường là `http://localhost:5173`).

## 4. Deploy Firestore Rules

Cần cài Firebase CLI một lần:

```bash
npm install -g firebase-tools
firebase login
firebase use --add        # chọn đúng project vừa tạo ở bước 1
firebase deploy --only firestore:rules
```

## 5. Đưa mã nguồn lên GitHub

```bash
git init
git add .
git commit -m "Khởi tạo app lộ trình thai kỳ"
git branch -M main
git remote add origin https://github.com/<ten-tai-khoan>/<ten-repo>.git
git push -u origin main
```

## 6. Bật GitHub Pages (deploy tự động)

1. Trên GitHub, vào repo vừa tạo → **Settings → Pages**.
2. Ở mục **Build and deployment → Source**, chọn **GitHub Actions**.
3. Push code lên nhánh `main` (bước 5) sẽ tự kích hoạt workflow tại `.github/workflows/deploy.yml` — build và deploy tự động.
4. Sau khi workflow chạy xong (xem ở tab **Actions**), trang sẽ có địa chỉ dạng:
   `https://<ten-tai-khoan>.github.io/<ten-repo>/`

Từ lần sau, mỗi lần `git push` lên `main`, trang sẽ tự cập nhật.

## Cấu trúc thư mục

```
src/
  firebase.js           # kết nối Firebase (điền config ở bước 1)
  slug.js                # chuyển tên mẹ thành khóa lưu trữ
  constants.js            # dữ liệu các giai đoạn khám thai, màu sắc, style dùng chung
  Login.jsx               # trang đầu — nhập tên mẹ
  PregnancyTimeline.jsx   # lộ trình chính, đọc/ghi Firestore
  App.jsx / main.jsx      # điều phối & khởi chạy
firestore.rules          # quy tắc bảo mật Firestore
firebase.json             # cấu hình để deploy rules qua Firebase CLI
.github/workflows/deploy.yml   # tự động build & deploy lên GitHub Pages
```
