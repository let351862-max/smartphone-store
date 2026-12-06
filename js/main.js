// js/main.js - Toàn bộ mã nguồn hoàn chỉnh (Đã chuẩn hóa đường dẫn & 33 sản phẩm)
const productsData = [
    // --- DÒNG IPHONE PRO MAX (Từ XS Max đến 18 Pro Max) ---
    {
        id: 1,
        name: "Apple iPhone XS Max 256GB (Cũ 99%)",
        brand: "APPLE",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 30%",
        price: 6990000,
        oldPrice: 9990000,
        discount: "Giảm 30%",
        image: "images/iphone-xsm.jpg",
        colors: [
            { name: "Vàng Đồng (Gold)", hex: "#e5c898", image: "images/iphone-xsm1.jpg" },
            { name: "Xám Không Gian", hex: "#3b3b3d", image: "images/iphone-xsm2.jpg" },
            { name: "Bạc (Silver)", hex: "#e2e4e1", image: "images/iphone-xsm3.jpg" }
        ],
        storageOptions: [
            { capacity: "64GB", priceAdd: -1000000 },
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 1500000 }
        ],
        keywords: ["giá rẻ", "màn hình lớn", "pin khá"],
        specs: {
            screen: "6.5 inch Super Retina OLED lớn",
            chip: "Apple A12 Bionic",
            ram: "4GB",
            storage: "256GB",
            camera: "Camera kép xóa phông",
            battery: "3174 mAh",
            aiFeature: "Trải nghiệm hệ sinh thái iOS ổn định giá rẻ."
        }
    },
    {
        id: 2,
        name: "Apple iPhone 11 Pro Max 256GB Chính Hãng",
        brand: "APPLE",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 25%",
        price: 11990000,
        oldPrice: 15990000,
        discount: "Giảm 25%",
        image: "images/iphone-11promax.jpg",
        colors: [
            { name: "Xanh Xám Midnight", hex: "#4e5851", image: "images/iphone-11promax1.jpg" },
            { name: "Vàng Ánh Kim", hex: "#fad7a0", image: "images/iphone-11promax2.jpg" },
            { name: "Xám Không Gian", hex: "#4b4b4c", image: "images/iphone-11promax3.jpg" }
        ],
        storageOptions: [
            { capacity: "64GB", priceAdd: -1200000 },
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 2000000 }
        ],
        keywords: ["pin trâu", "chụp ảnh", "bền bỉ"],
        specs: {
            screen: "6.5 inch OLED sắc nét",
            chip: "Apple A13 Bionic",
            ram: "4GB",
            storage: "256GB",
            camera: "Cụm 3 camera hỗ trợ chụp đêm",
            battery: "3969 mAh (Pin trâu ổn định)",
            aiFeature: "Thiết kế mặt lưng kính mờ cao cấp."
        }
    },
    {
        id: 3,
        name: "Apple iPhone 12 Pro Max 256GB Chính Hãng",
        brand: "APPLE",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 20%",
        price: 15990000,
        oldPrice: 19990000,
        discount: "Giảm 20%",
        image: "images/iphone-12promax.jpg",
        colors: [
            { name: "Xanh Pacific Blue", hex: "#2d4251", image: "images/iphone-12promax1.jpg" },
            { name: "Vàng Gold", hex: "#fae7b5", image: "images/iphone-12promax2.jpg" },
            { name: "Than Chì Graphite", hex: "#3f4042", image: "images/iphone-12promax3.jpg" }
        ],
        storageOptions: [
            { capacity: "128GB", priceAdd: -1500000 },
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 2500000 }
        ],
        keywords: ["màn hình đẹp", "5g", "chụp ảnh"],
        specs: {
            screen: "6.7 inch Super Retina XDR lớn",
            chip: "Apple A14 Bionic hỗ trợ 5G",
            ram: "6GB",
            storage: "256GB",
            camera: "Cảm biến LiDAR hỗ trợ AR và lấy nét",
            battery: "3687 mAh",
            aiFeature: "Thiết kế viền vuông sang trọng."
        }
    },
    {
        id: 4,
        name: "Apple iPhone 13 Pro Max 256GB Chính Hãng",
        brand: "APPLE",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 20%",
        price: 19990000,
        oldPrice: 24990000,
        discount: "Giảm 20%",
        image: "images/iphone-13promax.jpg",
        colors: [
            { name: "Xanh Sierra Blue", hex: "#9bb5ce", image: "images/iphone-13promax1.jpg" },
            { name: "Xanh Alpine Green", hex: "#505e4d", image: "images/iphone-13promax2.jpg" },
            { name: "Vàng Gold", hex: "#fbe2b5", image: "images/iphone-13promax3.jpg" },
            { name: "Xám Graphite", hex: "#434446", image: "images/iphone-13promax4.jpg" }
        ],
        storageOptions: [
            { capacity: "128GB", priceAdd: -2000000 },
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 3000000 },
            { capacity: "1TB", priceAdd: 5000000 }
        ],
        keywords: ["pin trâu", "màn hình đẹp", "gaming"],
        specs: {
            screen: "6.7 inch ProMotion 120Hz mượt mà (Màn hình đẹp)",
            chip: "Apple A15 Bionic tối ưu pin",
            ram: "6GB",
            storage: "256GB",
            camera: "3 camera góc siêu rộng chuyên nghiệp",
            battery: "4352 mAh (Pin trâu ấn tượng hàng đầu)",
            aiFeature: "Quay phim chế độ Điện ảnh Cinematic Mode."
        }
    },
    {
        id: 5,
        name: "Apple iPhone 14 Pro Max 256GB Chính Hãng",
        brand: "APPLE",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 17%",
        price: 23990000,
        oldPrice: 28990000,
        discount: "Giảm 17%",
        image: "images/iphone-14promax.jpg",
        colors: [
            { name: "Tím Deep Purple", hex: "#4b3d4f", image: "images/iphone-14promax1.jpg" },
            { name: "Vàng Gold", hex: "#f3e0bf", image: "images/iphone-14promax2.jpg" },
            { name: "Đen Space Black", hex: "#2f3032", image: "images/iphone-14promax3.jpg" },
            { name: "Trắng Silver", hex: "#f0f2f5", image: "images/iphone-14promax4.jpg" }
        ],
        storageOptions: [
            { capacity: "128GB", priceAdd: -2000000 },
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 3500000 },
            { capacity: "1TB", priceAdd: 6000000 }
        ],
        keywords: ["màn hình đẹp", "chụp ảnh", "dynamic island"],
        specs: {
            screen: "6.7 inch Dynamic Island sắc nét",
            chip: "Apple A16 Bionic mạnh mẽ",
            ram: "6GB",
            storage: "256GB",
            camera: "Camera chính 48MP siêu sắc nét",
            battery: "4323 mAh",
            aiFeature: "Màn hình luôn bật Always-On Display và Dynamic Island."
        }
    },
    {
        id: 6,
        name: "Apple iPhone 15 Pro Max 256GB VN/A",
        brand: "APPLE",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 12%",
        price: 29990000,
        oldPrice: 33990000,
        discount: "Giảm 12%",
        image: "images/iphone-15promax.jpg",
        colors: [
            { name: "Titan Tự Nhiên", hex: "#b4b2a9", image: "images/iphone-15promax1.jpg" },
            { name: "Titan Xanh", hex: "#2b3543", image: "images/iphone-15promax2.jpg" },
            { name: "Titan Đen", hex: "#383838", image: "images/iphone-15promax3.jpg" },
            { name: "Titan Trắng", hex: "#f0f2f5", image: "images/iphone-15promax4.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 4000000 },
            { capacity: "1TB", priceAdd: 7000000 }
        ],
        keywords: ["chụp ảnh", "màn hình đẹp", "gaming", "titan"],
        specs: {
            screen: "6.7 inch Super Retina XDR OLED",
            chip: "Apple A17 Pro (3nm)",
            ram: "8GB",
            storage: "256GB",
            camera: "Camera chính 48MP kết hợp zoom quang học",
            battery: "4422 mAh",
            aiFeature: "Vỏ khung Titan hàng không siêu nhẹ, cổng Type-C."
        }
    },
    {
        id: 7,
        name: "Apple iPhone 16 Pro Max 512GB Chính Hãng",
        brand: "APPLE",
        category: "PHONE",
        tagType: "HOT",
        badgeLabel: "🔥 BÁN CHẠY",
        price: 34990000,
        oldPrice: 38990000,
        discount: "Giảm 10%",
        image: "images/iphone-16promax.jpg",
        colors: [
            { name: "Titan Sa Mạc", hex: "#c2a382", image: "images/iphone-16promax1.jpg" },
            { name: "Titan Tự Nhiên", hex: "#b4b2a9", image: "images/iphone-16promax2.jpg" },
            { name: "Titan Đen Khói", hex: "#222222", image: "images/iphone-16promax3.jpg" },
            { name: "Titan Trắng", hex: "#f0f2f5", image: "images/iphone-16promax4.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: -3000000 },
            { capacity: "512GB", priceAdd: 0 },
            { capacity: "1TB", priceAdd: 5000000 }
        ],
        keywords: ["màn hình đẹp", "pin trâu", "chụp ảnh", "gaming", "hot"],
        specs: {
            screen: "6.9 inch OLED viền siêu mỏng (Màn hình đẹp cực đại)",
            chip: "Apple A18 Pro chuyên gaming",
            ram: "8GB",
            storage: "512GB",
            camera: "48MP, Zoom 5x, quay phim 4K 120fps",
            battery: "4685 mAh (Pin trâu)",
            aiFeature: "Tích hợp phím cảm ứng lực Camera Control."
        }
    },
    {
        id: 8,
        name: "Apple iPhone 17 Pro Max 1TB Titan Mới",
        brand: "APPLE",
        category: "PHONE",
        tagType: "HOT",
        badgeLabel: "🔥 HOT TREND",
        price: 38990000,
        oldPrice: 42990000,
        discount: "Giảm 9%",
        image: "images/iphone-17promax.jpg",
        colors: [
            { name: "Titan Cam", hex: "#d97736", image: "images/iphone-17promax1.jpg" },
            { name: "Titan Trắng", hex: "#f0f2f5", image: "images/iphone-17promax2.jpg" },
            { name: "Titan Đêm Bão", hex: "#1f242d", image: "images/iphone-17promax3.jpg" }
        ],
        storageOptions: [
            { capacity: "512GB", priceAdd: -4000000 },
            { capacity: "1TB", priceAdd: 0 }
        ],
        keywords: ["pin trâu", "màn hình đẹp", "chụp ảnh", "gaming", "hot"],
        specs: {
            screen: "6.9 inch Super Retina XDR 120Hz",
            chip: "Apple A19 Pro tối ưu AI",
            ram: "8GB",
            storage: "1TB",
            camera: "Hệ thống 3 camera 48MP chuyên nghiệp",
            battery: "4850 mAh (Pin trâu)",
            aiFeature: "Apple Intelligence hỗ trợ AI toàn diện."
        }
    },
    {
        id: 9,
        name: "Apple iPhone 18 Pro Max Ultra AI",
        brand: "APPLE",
        category: "PHONE",
        tagType: "NEW",
        badgeLabel: "✨ SIÊU PHẨM MỚI",
        price: 42990000,
        oldPrice: 46990000,
        discount: "Giảm 8%",
        image: "images/iphone-18promax.jpg",
        colors: [
           { name: "Titan Đỏ Đậm", hex: "#8b0000", image: "images/iphone-18promax1.jpg" },
            { name: "Titan Xanh Băng", hex: "#a5f2f3", image: "images/iphone-18promax2.jpg" },
            { name: "Titan Trắng", hex: "#f0f2f5", image: "images/iphone-18promax3.jpg" },
            { name: "Titan Đen", hex: "#1b1e23", image: "images/iphone-18promax4.jpg" }
        ],
        storageOptions: [
            { capacity: "512GB", priceAdd: 0 },
            { capacity: "1TB", priceAdd: 5000000 },
            { capacity: "2TB", priceAdd: 12000000 }
        ],
        keywords: ["pin trâu", "màn hình đẹp", "chụp ảnh", "gaming", "ai", "mới"],
        specs: {
            screen: "6.9 inch ProMotion OLED 144Hz (Màn hình đẹp nhất)",
            chip: "Apple A20 Pro siêu mạnh mẽ",
            ram: "12GB",
            storage: "512GB / 1TB",
            camera: "Chính 200MP + Góc rộng 48MP",
            battery: "5000 mAh, sạc nhanh 65W (Pin trâu)",
            aiFeature: "Trợ lý AI thông minh toàn diện."
        }
    },

    // --- DÒNG SAMSUNG (7 mẫu) ---
    {
        id: 10,
        name: "Samsung Galaxy S23 Ultra 5G 256GB",
        brand: "SAMSUNG",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 22%",
        price: 20990000,
        oldPrice: 26990000,
        discount: "Giảm 22%",
        image: "images/samsung-s23.jpg",
        colors: [
            { name: "Đen Phantom", hex: "#2b2b2b", image: "images/samsung-s231.jpg" },
            { name: "Xanh Botani", hex: "#4a5d4e", image: "images/samsung-s232.jpg" },
            { name: "Kem Cotton", hex: "#f4f1ea", image: "images/samsung-s233.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 3000000 }
        ],
        keywords: ["pin trâu", "chụp ảnh", "s-pen"],
        specs: {
            screen: "6.8 inch Dynamic AMOLED 2X",
            chip: "Snapdragon 8 Gen 2 for Galaxy",
            battery: "5000 mAh (Pin trâu)"
        }
    },
    {
        id: 11,
        name: "Samsung Galaxy S24 Ultra 512GB",
        brand: "SAMSUNG",
        category: "PHONE",
        tagType: "HOT",
        badgeLabel: "🔥 HOT TREND",
        price: 27990000,
        oldPrice: 33990000,
        discount: "Giảm 15%",
        image: "images/samsung-s24.jpg",
        colors: [
            { name: "Xám Titan", hex: "#85878a", image: "images/samsung-s241.jpg" },
            { name: "Đen Titan", hex: "#2c2d30", image: "images/samsung-s242.jpg" },
            { name: "Tím Titan", hex: "#524d5b", image: "images/samsung-s243.jpg" },
            { name: "Vàng Titan", hex: "#e2d2b4", image: "images/samsung-s244.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: -3000000 },
            { capacity: "512GB", priceAdd: 0 },
            { capacity: "1TB", priceAdd: 5000000 }
        ],
        keywords: ["pin trâu", "màn hình đẹp", "chụp ảnh", "gaming"],
        specs: {
            screen: "6.8 inch phẳng chống lóa cao cấp",
            chip: "Snapdragon 8 Gen 3",
            battery: "5000 mAh (Pin trâu)"
        }
    },
    {
        id: 12,
        name: "Samsung Galaxy S25 Ultra AI Edition",
        brand: "SAMSUNG",
        category: "PHONE",
        tagType: "NEW",
        badgeLabel: "✨ MỚI RA MẮT",
        price: 31990000,
        oldPrice: 35990000,
        discount: "Giảm 11%",
        image: "images/samsung-s25.jpg",
        colors: [
            { name: "Titan Bạc", hex: "#d8dadf", image: "images/samsung-s251.jpg" },
            { name: "Titan Đen Tuyền", hex: "#1c1d1f", image: "images/samsung-s252.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 3500000 },
            { capacity: "1TB", priceAdd: 7000000 }
        ],
        keywords: ["pin trâu", "màn hình đẹp", "chụp ảnh", "gaming", "ai"],
        specs: {
            screen: "6.8 inch Dynamic AMOLED 2X 120Hz",
            chip: "Snapdragon 8 Gen 4",
            battery: "5000 mAh, sạc 45W"
        }
    },
    {
        id: 13,
        name: "Samsung Galaxy Z Fold5 256GB",
        brand: "SAMSUNG",
        category: "PHONE",
        tagType: "HOT",
        badgeLabel: "🔥 BÁN CHẠY",
        price: 31990000,
        oldPrice: 40990000,
        discount: "Giảm 22%",
        image: "images/samsung-zfold5.jpg",
        colors: [
            { name: "Xanh Icy", hex: "#b3c5d7", image: "images/samsung-zfold51.jpg" },
            { name: "Đen Phantom", hex: "#292a2c", image: "images/samsung-zfold52.jpg" },
            { name: "Kem Cream", hex: "#f0ece1", image: "images/samsung-zfold53.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 3000000 }
        ],
        keywords: ["màn hình đẹp", "gaming", "đa nhiệm"],
        specs: {
            screen: "Màn hình gập lớn 7.6 inch siêu đẹp",
            chip: "Snapdragon 8 Gen 2",
            battery: "4400 mAh"
        }
    },
    {
        id: 14,
        name: "Samsung Galaxy Z Flip6 Flex 256GB",
        brand: "SAMSUNG",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 18%",
        price: 22990000,
        oldPrice: 27990000,
        discount: "Giảm 18%",
        image: "images/samsung-zflip6.jpg",
        colors: [
            { name: "Xanh Mint", hex: "#aedbc3", image: "images/samsung-zflip61.jpg" },
            { name: "Vàng Solar", hex: "#f7e5a9", image: "images/samsung-zflip62.jpg" },
            { name: "Xám Shadow", hex: "#7a7e85", image: "images/samsung-zflip63.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 2500000 }
        ],
        keywords: ["nhỏ gọn", "thời trang"],
        specs: {
            screen: "6.7 inch AMOLED 120Hz",
            chip: "Snapdragon 8 Gen 3",
            battery: "4000 mAh"
        }
    },
    {
        id: 15,
        name: "Samsung Galaxy A55 5G 128GB",
        brand: "SAMSUNG",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 10%",
        price: 8990000,
        oldPrice: 9990000,
        discount: "Giảm 10%",
        image: "images/samsung-a55.jpg",
        colors: [
            { name: "Xanh Iceblue", hex: "#cde1f5", image: "images/samsung-a551.jpg" },
            { name: "Tím Lilac", hex: "#d8cbe5", image: "images/samsung-a552.jpg" },
            { name: "Đen Navy", hex: "#222a36", image: "images/samsung-a553.jpg" }
        ],
        storageOptions: [
            { capacity: "128GB", priceAdd: 0 },
            { capacity: "256GB", priceAdd: 1000000 }
        ],
        keywords: ["pin trâu", "giá rẻ"],
        specs: {
            screen: "6.6 inch Super AMOLED 120Hz",
            chip: "Exynos 1480",
            battery: "5000 mAh (Pin trâu)"
        }
    },
    {
        id: 16,
        name: "Samsung Galaxy A35 5G Chính Hãng",
        brand: "SAMSUNG",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 12%",
        price: 7290000,
        oldPrice: 8290000,
        discount: "Giảm 12%",
        image: "images/samsung-a35.jpg",
        colors: [
            { name: "Xanh Băng", hex: "#d0e4f7", image: "images/samsung-a351.jpg" },
            { name: "Vàng Lemon", hex: "#f5eea8", image: "images/samsung-a352.jpg" }
        ],
        storageOptions: [
            { capacity: "128GB", priceAdd: 0 },
            { capacity: "256GB", priceAdd: 800000 }
        ],
        keywords: ["pin trâu", "giá rẻ"],
        specs: {
            screen: "6.6 inch Super AMOLED",
            chip: "Exynos 1380",
            battery: "5000 mAh"
        }
    },

    // --- DÒNG XIAOMI (6 mẫu) ---
    {
        id: 17,
        name: "Xiaomi 13T Pro 5G Leica",
        brand: "XIAOMI",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 25%",
        price: 11990000,
        oldPrice: 15990000,
        discount: "Giảm 25%",
        image: "images/xiaomi-13T.jpg",
        colors: [
            { name: "Xanh Alpine (Da PU)", hex: "#7a9cb5", image: "images/xiaomi-13T1.jpg" },
            { name: "Đen Bóng", hex: "#1f1f1f", image: "images/xiaomi-13T2.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 1500000 }
        ],
        keywords: ["chụp ảnh", "sạc nhanh", "pin trâu"],
        specs: {
            screen: "6.67 inch AMOLED 144Hz",
            chip: "Dimensity 9200+",
            battery: "5000 mAh, sạc 120W"
        }
    },
    {
        id: 18,
        name: "Xiaomi 14 5G (12GB/256GB)",
        brand: "XIAOMI",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 17%",
        price: 18990000,
        oldPrice: 22990000,
        discount: "Giảm 17%",
        image: "images/xiaomi-14.jpg",
        colors: [
            { name: "Xanh Ngọc", hex: "#3e6259", image: "images/xiaomi-141.jpg" },
            { name: "Trắng Tuyết", hex: "#f3f4f6", image: "images/xiaomi-142.jpg" },
            { name: "Đen", hex: "#262626", image: "images/xiaomi-143.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 2000000 }
        ],
        keywords: ["nhỏ gọn", "chụp ảnh", "màn hình đẹp"],
        specs: {
            screen: "6.36 inch AMOLED 120Hz",
            chip: "Snapdragon 8 Gen 3",
            battery: "4610 mAh"
        }
    },
    {
        id: 19,
        name: "Xiaomi 14 Ultra 5G Leica Camera",
        brand: "XIAOMI",
        category: "PHONE",
        tagType: "NEW",
        badgeLabel: "✨ ĐỈNH CAO",
        price: 25990000,
        oldPrice: 29990000,
        discount: "Giảm 13%",
        image: "images/xiaomi-14ultra.jpg",
        colors: [
            { name: "Đen Da Cừu", hex: "#1d1d1f", image: "images/xiaomi-14ultra1.jpg" },
            { name: "Trắng Da Cừu", hex: "#e8e8e8", image: "images/xiaomi-14ultra2.jpg" }
        ],
        storageOptions: [
            { capacity: "512GB", priceAdd: 0 },
            { capacity: "1TB", priceAdd: 4000000 }
        ],
        keywords: ["chụp ảnh", "màn hình đẹp", "pin trâu"],
        specs: {
            screen: "6.73 inch AMOLED 120Hz",
            chip: "Snapdragon 8 Gen 3",
            battery: "5000 mAh, sạc 90W"
        }
    },
    {
        id: 20,
        name: "Xiaomi Redmi Note 13 Pro+ 5G",
        brand: "XIAOMI",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 14%",
        price: 9490000,
        oldPrice: 10990000,
        discount: "Giảm 14%",
        image: "images/xiaomi-note13pro.jpg",
        colors: [
            { name: "Tím Cực Quang", hex: "#bfa3db", image: "images/xiaomi-note13pro1.jpg" },
            { name: "Đen Đêm", hex: "#22252a", image: "images/xiaomi-note13pro2.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 1200000 }
        ],
        keywords: ["chụp ảnh", "sạc nhanh"],
        specs: {
            screen: "6.67 inch AMOLED 120Hz",
            chip: "Dimensity 7200-Ultra",
            battery: "5000 mAh, sạc 120W"
        }
    },
    {
        id: 21,
        name: "Xiaomi Redmi Note 14 Pro 5G",
        brand: "XIAOMI",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 14%",
        price: 7890000,
        oldPrice: 9190000,
        discount: "Giảm 14%",
        image: "images/xiaomi-redminote14.jpg",
        colors: [
            { name: "Xanh Ngân Hà", hex: "#83aed8", image: "images/xiaomi-redminote141.jpg" },
            { name: "Trắng Ngọc", hex: "#f4f6f8", image: "images/xiaomi-redminote142.jpg" }
        ],
        storageOptions: [
            { capacity: "128GB", priceAdd: -700000 },
            { capacity: "256GB", priceAdd: 0 }
        ],
        keywords: ["pin trâu", "bền"],
        specs: {
            screen: "6.67 inch AMOLED 120Hz",
            chip: "Snapdragon 7s Gen 2",
            battery: "5100 mAh"
        }
    },
    {
        id: 22,
        name: "Xiaomi POCO X6 Pro 5G Gaming",
        brand: "XIAOMI",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 15%",
        price: 8490000,
        oldPrice: 9990000,
        discount: "Giảm 15%",
        image: "images/xiaomi-pocox6.jpg",
        colors: [
            { name: "Vàng POCO", hex: "#ffcc00", image: "images/xiaomi-pocox61.jpg" },
            { name: "Đen Tuyền", hex: "#1c1c1c", image: "images/xiaomi-pocox62.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 1100000 }
        ],
        keywords: ["gaming", "mượt"],
        specs: {
            screen: "6.67 inch Flow AMOLED",
            chip: "Dimensity 8300-Ultra",
            battery: "5000 mAh"
        }
    },

    // --- DÒNG OPPO (6 mẫu) ---
    {
        id: 23,
        name: "OPPO Find X7 Ultra 256GB",
        brand: "OPPO",
        category: "PHONE",
        tagType: "HOT",
        badgeLabel: "🔥 HOT TREND",
        price: 21490000,
        oldPrice: 24990000,
        discount: "Giảm 14%",
        image: "images/oppo-findx7.jpg",
        colors: [
            { name: "Xanh Đại Dương Da", hex: "#2d4b68", image: "images/oppo-findx71.jpg" },
            { name: "Nâu Sa Mạc Da", hex: "#8b5a3c", image: "images/oppo-findx72.jpg" },
            { name: "Đen Nhám", hex: "#222222", image: "images/oppo-findx73.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 2500000 }
        ],
        keywords: ["chụp ảnh", "màn hình đẹp", "pin trâu"],
        specs: {
            screen: "6.82 inch QHD+ AMOLED",
            chip: "Snapdragon 8 Gen 3",
            battery: "5000 mAh, sạc 100W"
        }
    },
    {
        id: 24,
        name: "OPPO Find N3 Flip Gập Cao Cấp",
        brand: "OPPO",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 13%",
        price: 19990000,
        oldPrice: 22990000,
        discount: "Giảm 13%",
        image: "images/oppo-findn3flip.jpg",
        colors: [
            { name: "Vàng Thạch Anh", hex: "#e8d6b5", image: "images/oppo-findn3flip1.jpg" },
            { name: "Đen Hổ Phách", hex: "#232426", image: "images/oppo-findn3flip2.jpg" },
            { name: "Hồng Thạch Anh", hex: "#f2cece", image: "images/oppo-findn3flip3.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: 0 }
        ],
        keywords: ["thời trang", "chụp ảnh"],
        specs: {
            screen: "6.8 inch AMOLED 120Hz",
            chip: "Dimensity 9200",
            battery: "4300 mAh"
        }
    },
    {
        id: 25,
        name: "OPPO Reno11 F 5G Chính Hãng",
        brand: "OPPO",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 11%",
        price: 7990000,
        oldPrice: 8990000,
        discount: "Giảm 11%",
        image: "images/oppo-reno11f.jpg",
        colors: [
            { name: "Xanh Sóng Biển", hex: "#97c9d5", image: "images/oppo-reno11f1.jpg" },
            { name: "Tím Hoa Súng", hex: "#c4b5d6", image: "images/oppo-reno11f2.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: 0 }
        ],
        keywords: ["chụp ảnh", "sạc nhanh"],
        specs: {
            screen: "6.7 inch AMOLED 120Hz",
            chip: "Dimensity 7050",
            battery: "5000 mAh"
        }
    },
    {
        id: 26,
        name: "OPPO Reno12 Pro 5G AI Portrait",
        brand: "OPPO",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 14%",
        price: 12490000,
        oldPrice: 14490000,
        discount: "Giảm 14%",
        image: "images/oppo-reno12pro.jpg",
        colors: [
            { name: "Tím Vũ Trụ", hex: "#9b86b3", image: "images/oppo-reno12pro1.jpg" },
            { name: "Xám Bạc", hex: "#b2b6bd", image: "images/oppo-reno12pro2.jpg" }
        ],
        storageOptions: [
            { capacity: "256GB", priceAdd: 0 },
            { capacity: "512GB", priceAdd: 1800000 }
        ],
        keywords: ["chụp ảnh", "ai"],
        specs: {
            screen: "6.7 inch AMOLED 120Hz",
            chip: "Dimensity 7300-Energy",
            battery: "5000 mAh"
        }
    },
    {
        id: 27,
        name: "OPPO A79 5G Chính Hãng",
        brand: "OPPO",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 14%",
        price: 5990000,
        oldPrice: 6990000,
        discount: "Giảm 14%",
        image: "images/oppo-a79.jpg",
        colors: [
            { name: "Tím Lông Vũ", hex: "#cfc0e0", image: "images/oppo-a791.jpg" },
            { name: "Đen Tuyền", hex: "#1e2022", image: "images/oppo-a792.jpg" }
        ],
        storageOptions: [
            { capacity: "128GB", priceAdd: 0 },
            { capacity: "256GB", priceAdd: 600000 }
        ],
        keywords: ["pin trâu", "giá rẻ"],
        specs: {
            screen: "6.72 inch FHD+ 90Hz",
            chip: "Dimensity 6020",
            battery: "5000 mAh"
        }
    },
    {
        id: 28,
        name: "OPPO A60 Bền Bỉ Kháng Va Đập",
        brand: "OPPO",
        category: "PHONE",
        tagType: "NORMAL",
        badgeLabel: "Giảm 14%",
        price: 4990000,
        oldPrice: 5790000,
        discount: "Giảm 14%",
        image: "images/oppo-a60.jpg",
        colors: [
            { name: "Xanh Gợn Sóng", hex: "#9ec5d8", image: "images/oppo-a601.jpg" },
            { name: "Đen Đêm", hex: "#232629", image: "images/oppo-a602.jpg" }
        ],
        storageOptions: [
            { capacity: "128GB", priceAdd: 0 },
            { capacity: "256GB", priceAdd: 500000 }
        ],
        keywords: ["pin trâu", "bền"],
        specs: {
            screen: "6.67 inch 90Hz",
            chip: "Snapdragon 680",
            battery: "5000 mAh"
        }
    },

    // --- PHỤ KIỆN (5 mẫu) ---
    {
        id: 29,
        name: "Tai nghe Apple AirPods Pro 2 Type-C",
        brand: "APPLE",
        category: "ACCESSORY",
        tagType: "HOT",
        badgeLabel: "🔥 PHỤ KIỆN HOT",
        price: 5690000,
        oldPrice: 6190000,
        discount: "Giảm 8%",
        image: "images/airpods-pro-2.jpg",
        colors: [
            { name: "Trắng", hex: "#ffffff", image: "images/airpods-pro-2.jpg" }
        ],
        storageOptions: [
            { capacity: "Tiêu chuẩn (Type-C)", priceAdd: 0 }
        ],
        keywords: ["phụ kiện", "tai nghe"],
        specs: {
            sound: "Chống ồn chủ động ANC",
            battery: "30 giờ nghe"
        }
    },
    {
        id: 30,
        name: "Củ sạc nhanh Anker GaN Prime 65W",
        brand: "ANKER",
        category: "ACCESSORY",
        tagType: "NORMAL",
        badgeLabel: "Giảm 25%",
        price: 890000,
        oldPrice: 1200000,
        discount: "Giảm 25%",
        image: "images/sac-anker-65w.jpg",
        colors: [
            { name: "Đen Nhám", hex: "#2b2b2b", image: "images/sac-anker-65w.jpg" },
            { name: "Trắng", hex: "#f5f5f5", image: "images/sac-anker-65w2.jpg" }
        ],
        storageOptions: [
            { capacity: "65W (3 Cổng)", priceAdd: 0 }
        ],
        keywords: ["phụ kiện", "sạc nhanh"],
        specs: {
            power: "Công suất 65W",
            port: "2 cổng Type-C, 1 cổng USB-A"
        }
    },
    {
        id: 31,
        name: "Sạc dự phòng Samsung 10.000mAh 25W",
        brand: "SAMSUNG",
        category: "ACCESSORY",
        tagType: "NORMAL",
        badgeLabel: "Giảm 30%",
        price: 690000,
        oldPrice: 990000,
        discount: "Giảm 30%",
        image: "images/sacduphong-samsung.jpg",
        colors: [
            { name: "Beige (Kem)", hex: "#e3ded1", image: "images/sacduphong-samsung.jpg" }
        ],
        storageOptions: [
            { capacity: "10.000 mAh", priceAdd: 0 }
        ],
        keywords: ["phụ kiện", "sạc dự phòng"],
        specs: {
            capacity: "10.000 mAh",
            power: "Sạc siêu nhanh 25W"
        }
    },
    {
        id: 32,
        name: "Đế sạc không dây Magsafe 3 trong 1",
        brand: "APPLE",
        category: "ACCESSORY",
        tagType: "NORMAL",
        badgeLabel: "Giảm 28%",
        price: 1290000,
        oldPrice: 1790000,
        discount: "Giảm 28%",
        image: "images/desackhongday.jpg",
        colors: [
            { name: "Đen", hex: "#1c1c1c", image: "images/desackhongday1.jpg" },
            { name: "Trắng", hex: "#f0f0f0", image: "images/desackhongday.jpg" }
        ],
        storageOptions: [
            { capacity: "Sạc 3 thiết bị", priceAdd: 0 }
        ],
        keywords: ["phụ kiện", "sạc không dây"],
        specs: {
            feature: "Sạc cùng lúc 3 thiết bị"
        }
    },
    {
        id: 33,
        name: "Cáp sạc nhanh Type-C to C 100W Baseus",
        brand: "BASEUS",
        category: "ACCESSORY",
        tagType: "NORMAL",
        badgeLabel: "Giảm 36%",
        price: 190000,
        oldPrice: 300000,
        discount: "Giảm 36%",
        image: "images/capsacnhanh.jpg",
        colors: [
            { name: "Đen Dù Sợi", hex: "#1b1b1c", image: "images/capsacnhanh.jpg" },
            { name: "Xanh Xám", hex: "#4b5563", image: "images/capsacnhanh2.jpg" }
        ],
        storageOptions: [
            { capacity: "1 Mét (100W)", priceAdd: 0 },
            { capacity: "2 Mét (100W)", priceAdd: 50000 }
        ],
        keywords: ["phụ kiện", "cáp sạc"],
        specs: {
            power: "Truyền tải điện năng 100W"
        }
    }
];

// Định dạng tiền tệ VNĐ
function formatCurrency(amount) {
    return amount.toLocaleString('vi-VN') + " VNĐ";
}

// Quản lý giỏ hàng LocalStorage
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cartCount');
    if(badge) badge.innerText = totalCount;
}

// Hiển thị danh sách sản phẩm ra giao diện trang chủ
function renderProducts(items) {
    const container = document.getElementById('productList');
    if(!container) return;
    container.innerHTML = '';

    if (items.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #64748b;">Không tìm thấy sản phẩm phù hợp!</p>';
        return;
    }

    items.forEach(p => {
        let specsHtml = '';
        if(p.specs) {
            specsHtml = `<div style="font-size: 11px; color: #475569; margin: 6px 0; background: #f8fafc; padding: 6px; border-radius: 6px;">
                📱 ${p.specs.screen || ''}<br>
                🔋 ${p.specs.battery || ''}
            </div>`;
        }

        container.innerHTML += `
            <div class="product-card">
                <span class="badge-discount" style="background: ${p.tagType === 'NEW' ? '#10b981' : (p.tagType === 'HOT' ? '#f59e0b' : '#ef4444')}">${p.badgeLabel}</span>
                <div class="product-img-wrapper">
                    <a href="product-detail.html?id=${p.id}">
                        <img src="${p.image}" alt="${p.name}" class="product-img" onerror="this.src='https://via.placeholder.com/200x200?text=SmartPhone'">
                    </a>
                </div>
                <div class="product-brand">${p.brand}</div>
                <div class="product-title">
                    <a href="product-detail.html?id=${p.id}" style="text-decoration: none; color: inherit;">${p.name}</a>
                </div>
                ${specsHtml}
                <div class="price-box">
                    <span class="current-price">${formatCurrency(p.price)}</span>
                    <span class="old-price">${formatCurrency(p.oldPrice)}</span>
                </div>
                <a href="product-detail.html?id=${p.id}" class="btn-add-cart" style="display: block; text-align: center; text-decoration: none; line-height: 38px;">Chọn phiên bản</a>
            </div>
        `;
    });
}

// Lọc sản phẩm theo hãng / nhãn
function filterBrand(type, btnElement) {
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');

    const title = document.getElementById('displayTitle');

    if (type === 'ALL') {
        if(title) title.innerText = 'Tất Cả Sản Phẩm & Phụ Kiện';
        renderProducts(productsData);
    } else if (type === 'HOT') {
        if(title) title.innerText = '🔥 Hàng Hot Trend Bán Chạy';
        renderProducts(productsData.filter(p => p.tagType === 'HOT'));
    } else if (type === 'NEW') {
        if(title) title.innerText = '✨ Siêu Phẩm Mới Ra Mắt';
        renderProducts(productsData.filter(p => p.tagType === 'NEW'));
    } else if (type === 'ACCESSORY') {
        if(title) title.innerText = 'Phụ Kiện Chính Hãng';
        renderProducts(productsData.filter(p => p.category === 'ACCESSORY'));
    } else {
        if(title) title.innerText = 'Điện Thoại ' + type;
        renderProducts(productsData.filter(p => p.brand === type && p.category === 'PHONE'));
    }
}

// Tìm kiếm sản phẩm thông minh
function searchProduct() {
    const inputElement = document.getElementById('searchInput');
    if(!inputElement) return;
    const query = inputElement.value.toLowerCase().trim();
    
    const filtered = productsData.filter(p => {
        const nameMatch = p.name.toLowerCase().includes(query);
        const keywordMatch = p.keywords && p.keywords.some(kw => kw.includes(query));
        return nameMatch || keywordMatch;
    });

    const title = document.getElementById('displayTitle');
    if(title) title.innerText = `Kết quả tìm kiếm cho: "${query}"`;
    renderProducts(filtered);
}

// --- THUẬT TOÁN TRỢ LÝ AI THÔNG MINH (SMART SCORING ENGINE) ---
function toggleChatBox() {
    const chatBox = document.getElementById('chatBoxContainer');
    if(chatBox) chatBox.classList.toggle('hidden');
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') sendUserMessage();
}

function sendQuickQuery(queryText) {
    appendMessage(queryText, 'user');
    setTimeout(() => generateAIResponse(queryText), 400);
}

function sendUserMessage() {
    const inputField = document.getElementById('chatUserInput');
    const messageText = inputField.value.trim();
    if(!messageText) return;

    appendMessage(messageText, 'user');
    inputField.value = '';
    setTimeout(() => generateAIResponse(messageText), 500);
}

function appendMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    if(!messagesContainer) return;
    
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-message ${sender}`;
    msgDiv.innerHTML = text;
    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateAIResponse(query) {
    const q = query.toLowerCase().trim();
    let reply = "";

    if (q.match(/^(chào|hi|hello|xin chào|anh chào|em ơi|shop ơi)/)) {
        appendMessage("Dạ em chào anh/chị ạ! 👋 Em là trợ lý AI chuyên gia tư vấn di động tại SmartPhone Store. Anh/chị đang tìm máy tầm giá bao nhiêu hoặc cần tư vấn theo tiêu chí gì (pin trâu, màn hình đẹp, chơi game, chụp ảnh) cứ nhắn em nhé!", 'bot');
        return;
    }

    if (q.match(/(cảm ơn|thanks|thank you|ok|được rồi)/)) {
        appendMessage("Dạ không có gì ạ! Rất vui vì được hỗ trợ anh/chị. Cần tham khảo thêm mẫu nào anh/chị cứ nhắn em nhé! ❤️", 'bot');
        return;
    }

    let targetPrice = null;
    let matchedProducts = [];
    let criteriaTitle = "";

    const priceMatch = q.match(/(\d+)\s*(triệu|tr|trieu)?/);
    if (priceMatch && (q.includes('triệu') || q.includes('tr') || q.includes('trieu') || parseInt(priceMatch[1]) >= 3)) {
        let num = parseInt(priceMatch[1]);
        if (num < 100) {
            targetPrice = num * 1000000;
        } else if (num >= 1000) {
            targetPrice = num * 1000;
        }

        if (targetPrice) {
            const minPrice = targetPrice * 0.75;
            const maxPrice = targetPrice * 1.25;
            
            matchedProducts = productsData.filter(p => p.price >= minPrice && p.price <= maxPrice);
            matchedProducts.sort((a, b) => Math.abs(a.price - targetPrice) - Math.abs(b.price - targetPrice));
            
            criteriaTitle = `💰 <b>Các mẫu smartphone xuất sắc nhất trong phân khúc tầm ${targetPrice / 1000000} triệu:</b>`;
        }
    }

    if (!targetPrice) {
        if (q.includes('pin') || q.includes('trâu') || q.includes('dung lượng')) {
            matchedProducts = productsData.filter(p => p.specs && p.specs.battery && (p.specs.battery.includes('5000') || p.specs.battery.includes('4850') || p.specs.battery.includes('4685')));
            criteriaTitle = "🔋 <b>Các dòng máy pin trâu dung lượng lớn (từ 4685mAh - 5000mAh):</b>";
        } 
        else if (q.includes('màn hình') || q.includes('đẹp') || q.includes('oled') || q.includes('amoled') || q.includes('120hz') || q.includes('144hz')) {
            matchedProducts = productsData.filter(p => p.specs && p.specs.screen && (p.specs.screen.includes('120Hz') || p.specs.screen.includes('OLED') || p.specs.screen.includes('AMOLED') || p.specs.screen.includes('144Hz')));
            criteriaTitle = "📱 <b>Các siêu phẩm sở hữu màn hình hiển thị xuất sắc nhất:</b>";
        }
        else if (q.includes('chụp') || q.includes('camera') || q.includes('ảnh') || q.includes('quay phim')) {
            matchedProducts = productsData.filter(p => p.keywords && p.keywords.includes('chụp ảnh'));
            criteriaTitle = "📸 <b>Các chuyên gia nhiếp ảnh (Camera sắc nét, quay phim đỉnh cao):</b>";
        }
        else if (q.includes('game') || q.includes('chơi game') || q.includes('mượt') || q.includes('chip') || q.includes('hiệu năng')) {
            matchedProducts = productsData.filter(p => p.keywords && (p.keywords.includes('gaming') || p.keywords.includes('mượt')));
            criteriaTitle = "🎮 <b>Các quái vật hiệu năng chuyên chiến game mượt mà:</b>";
        }
        else if (q.includes('iphone') || q.includes('apple') || q.includes('pro max')) {
            matchedProducts = productsData.filter(p => p.brand === 'APPLE' && p.category === 'PHONE');
            criteriaTitle = "🍏 <b>Danh sách các dòng iPhone cao cấp tại shop:</b>";
        }
        else if (q.includes('samsung') || q.includes('galaxy') || q.includes('s24') || q.includes('s25')) {
            matchedProducts = productsData.filter(p => p.brand === 'SAMSUNG');
            criteriaTitle = "📱 <b>Các dòng Samsung Galaxy cao cấp & thời thượng:</b>";
        }
        else if (q.includes('xiaomi') || q.includes('redmi') || q.includes('poco')) {
            matchedProducts = productsData.filter(p => p.brand === 'XIAOMI');
            criteriaTitle = "⚡ <b>Các dòng Xiaomi cấu hình khủng, giá cực tốt:</b>";
        }
        else if (q.includes('oppo') || q.includes('reno')) {
            matchedProducts = productsData.filter(p => p.brand === 'OPPO');
            criteriaTitle = "📸 <b>Các OPPO thiết kế đẹp, chụp chân dung xuất sắc:</b>";
        }
        else if (q.includes('giá rẻ') || q.includes('dưới 10 triệu')) {
            matchedProducts = productsData.filter(p => p.price < 10000000);
            criteriaTitle = "💰 <b>Các mẫu máy phân khúc giá rẻ / tầm trung cực kỳ kinh tế:</b>";
        }
    }

    if (matchedProducts.length > 0) {
        reply = `Dạ em đã lọc kho hàng và tìm thấy các mẫu đáp ứng chuẩn nhu cầu của anh/chị:<br><br>${criteriaTitle}<br><br>`;
        
        matchedProducts.slice(0, 4).forEach((m, index) => {
            reply += `<b>${index + 1}. ${m.name}</b><br>`;
            if(m.specs) {
                if(m.specs.screen) reply += `&nbsp;&nbsp;• Màn: ${m.specs.screen}<br>`;
                if(m.specs.battery) reply += `&nbsp;&nbsp;• Pin: ${m.specs.battery}<br>`;
                if(m.specs.chip) reply += `&nbsp;&nbsp;• Chip: ${m.specs.chip}<br>`;
            }
            reply += `&nbsp;&nbsp;🏷️ Giá bán: <b style="color:#dc2626;">${formatCurrency(m.price)}</b><br><br>`;
        });

        reply += `Dạ anh/chị ấn tượng với mẫu nào nhất ạ? Em có thể hỗ trợ kiểm tra chương trình trả góp 0% cho mẫu đó nhé!`;
    } 
    else {
        reply = `Dạ em hiểu ý anh/chị rồi ạ. Hiện tại bên em có hơn 30+ mẫu smartphone cao cấp từ Apple, Samsung, Xiaomi và OPPO.<br><br>` +
                `Để em tư vấn chuẩn xác nhất, anh/chị có thể cho em biết cụ thể hơn không ạ:<br>` +
                `1. <i>Anh/chị đang nhắm đến tầm giá khoảng bao nhiêu (VD: 15 triệu, 20 tr)?</i><br>` +
                `2. <i>Nhu cầu chính của mình là gì (chơi game, pin trâu, hay chụp ảnh)?</i><br><br>` +
                `Hoặc anh/chị có thể bấm nhanh vào các nút gợi ý phía trên nhé! 😊`;
    }

    appendMessage(reply, 'bot');
}

// Khởi chạy khi tải trang
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    if(document.getElementById('productList')) {
        renderProducts(productsData);
    }

    const currentUser = localStorage.getItem('currentUser');
    const userActionBox = document.getElementById('userActionBox');
    if(currentUser && userActionBox) {
        userActionBox.innerHTML = `
            <a href="cart.html">🛒 Giỏ hàng (<span id="cartCount">${getCart().reduce((s,i)=>s+i.quantity,0)}</span>)</a>
            <a href="#" style="color: #2563eb; font-weight: bold;">👤 ${currentUser}</a>
            <a href="#" onclick="logout()" style="color: #ef4444;">Đăng xuất</a>
        `;
    }
});

function logout() {
    localStorage.removeItem('currentUser');
    alert('Đã đăng xuất tài khoản!');
    window.location.href = 'index.html';
}0