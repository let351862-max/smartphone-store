    // js/api.js - Xử lý giả lập kết nối API/Backend
const API_URL = "http://localhost:5000/api";

async function fetchProductsFromBackend() {
    console.log("Sẵn sàng kết nối Backend tại: " + API_URL);
}   
// js/api.js - Gọi API từ Backend Python
const API_BASE_URL = "http://127.0.0.1:5000/api";

async function loadProductsFromAPI() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) throw new Error("Không thể kết nối Backend Python");
        const data = await response.json();
        return data;
    } catch (error) {
        console.warn("Đang dùng dữ liệu dự phòng do chưa bật Python Backend:", error);
        return null; // Trả về null để main.js dùng dữ liệu tĩnh dự phòng
    }
}