# SmartPhone Store V3
Đồ án cá nhân của Lê Văn Mạnh, 24CNTT1. Xem HUONG_DAN.txt để chạy Windows. Dữ liệu và ảnh danh mục gốc từ let351862-max/smartphone-store (2885f21). Giá và thông số minh họa.

Python 3.12/3.13. Trong thư mục chứa app.py chạy:
```
python -m venv .venv
```
Kích hoạt môi trường rồi chạy:
```
python -m pip install -r requirements.txt
python admin.py
python -m uvicorn app:app --port 8000
```
Nếu nhập dữ liệu cũ, sau khi cài thư viện chạy python import_v1.py TRƯỚC admin.py và bỏ qua tạo Admin nếu đã có. API ở /docs. Chạy python -m unittest -v và node test_advisor.cjs (Node chỉ cần cho kiểm thử chatbot). Dữ liệu lưu tại store.sqlite3, schema.sql gồm 9 bảng. Tệp products.json chỉ nạp khi bảng sản phẩm trống.

## Triển khai máy chủ riêng
Dùng thư mục StoreV3 trên nhánh feat/store-v3 hoặc V3 trong ZIP. Ví dụ cho máy chủ Docker có reverse proxy HTTPS và ổ bền vững:
```
docker build -t smartphone:v3 .
docker run -d --name smartphone-v3 --restart unless-stopped -p 127.0.0.1:8000:8000 -v phone-db:/data -v phone-images:/app/web/images -e HTTPS_ONLY=1 smartphone:v3
docker exec -it smartphone-v3 python admin.py
```
Đặt proxy HTTPS trước 127.0.0.1:8000. Chỉ chạy một máy chủ ứng dụng cho tệp SQLite. Cấu hình giới hạn đăng nhập, dung lượng tải, sao lưu hai volume và kiểm tra quyền ghi trước khi mở công khai. Nếu muốn bật QR, gắn tệp riêng chỉ đọc vào /app/bank.webp khi tạo container. Không commit mã QR, tệp dữ liệu hay thông tin đăng nhập. GitHub Pages không chạy FastAPI. Cấu hình Docker là hướng dẫn, chưa kiểm chứng trên máy chủ thực.
