-- Dữ liệu mẫu để chạy thử, giá chỉ mang tính minh hoạ.
-- Mọi tài khoản dưới đây có mật khẩu 123456 (đã băm bằng BCrypt).
INSERT INTO users (full_name, email, password_hash, phone, address, role, created_at) VALUES
  ('Quản trị viên', 'admin@corestation.example', '$2a$10$qFblXEe/mdnBYV5ERoRD0e8fCrIPIiNQwjzK6uySc0GiDI.Puo.Am', '0900000001', 'Hoài Đức, Hà Nội', 'ADMIN', now() - interval '200 days'),
  ('Trần Đức Anh', 'anh@khach.example', '$2a$10$qFblXEe/mdnBYV5ERoRD0e8fCrIPIiNQwjzK6uySc0GiDI.Puo.Am', '0900000002', 'Thanh Xuân, Hà Nội', 'CUSTOMER', now() - interval '60 days'),
  ('Hoàng Mai Linh', 'linh@khach.example', '$2a$10$qFblXEe/mdnBYV5ERoRD0e8fCrIPIiNQwjzK6uySc0GiDI.Puo.Am', '0900000003', 'Ngô Quyền, Hải Phòng', 'CUSTOMER', now() - interval '41 days'),
  ('Vũ Tiến Dũng', 'dung@khach.example', '$2a$10$qFblXEe/mdnBYV5ERoRD0e8fCrIPIiNQwjzK6uySc0GiDI.Puo.Am', '0900000004', 'Long Biên, Hà Nội', 'CUSTOMER', now() - interval '15 days');

INSERT INTO categories (name, slug, sort_order) VALUES
  ('CPU', 'cpu', 1),
  ('Mainboard', 'mainboard', 2),
  ('RAM', 'ram', 3),
  ('Card màn hình', 'card-man-hinh', 4),
  ('Ổ cứng', 'o-cung', 5),
  ('Nguồn và vỏ máy', 'nguon-va-vo-may', 6),
  ('Tản nhiệt', 'tan-nhiet', 7),
  ('Màn hình', 'man-hinh', 8),
  ('Bàn phím và chuột', 'ban-phim-va-chuot', 9);

INSERT INTO products (category_id, name, slug, brand, price, old_price, stock, warranty_months, image_url, description, specs) VALUES
  (5, 'Ổ cứng HDD Seagate Barracuda 500GB 3.5 inch', 'o-cung-hdd-seagate-barracuda-500gb-3-5-inch', 'Seagate', 790000, NULL, 18, 24, '/products/hdd-seagate.jpg',
   'Ổ cơ để chứa phim, ảnh, bài tập. Nên lắp thêm SSD để cài Windows.',
   '{"Dung lượng": "500GB", "Kích thước": "3.5 inch", "Tốc độ quay": "7200rpm", "Giao tiếp": "SATA"}'),
  (5, 'Ổ cứng HDD WD Caviar Blue 500GB 3.5 inch', 'o-cung-hdd-wd-caviar-blue-500gb-3-5-inch', 'Western Digital', 820000, 950000, 12, 24, '/products/hdd-wd.jpg',
   'Dòng Blue chạy êm, hợp máy văn phòng.',
   '{"Dung lượng": "500GB", "Kích thước": "3.5 inch", "Tốc độ quay": "7200rpm", "Giao tiếp": "SATA"}'),
  (5, 'SSD Kingston HyperX 3K 120GB', 'ssd-kingston-hyperx-3k-120gb', 'Kingston', 490000, NULL, 7, 36, '/products/ssd-hyperx.jpg',
   'Lắp vào máy cũ là thấy mở máy nhanh hơn hẳn.',
   '{"Dung lượng": "120GB", "Kích thước": "2.5 inch", "Giao tiếp": "SATA 3 6Gb/s"}'),
  (5, 'SSD Samsung 860 EVO 250GB', 'ssd-samsung-860-evo-250gb', 'Samsung', 1090000, 1290000, 16, 60, '/products/ssd-samsung.jpg',
   'Ổ SATA bền, tốc độ ổn định khi chép file lớn.',
   '{"Dung lượng": "250GB", "Kích thước": "2.5 inch", "Giao tiếp": "SATA 3 6Gb/s", "Tốc độ đọc": "550MB/s", "Tốc độ ghi": "520MB/s"}'),
  (6, 'Nguồn máy tính be quiet! TFX', 'nguon-may-tinh-be-quiet-tfx', 'be quiet!', 1350000, NULL, 9, 36, '/products/psu-bequiet.jpg',
   'Nguồn khổ TFX cho các thùng máy nhỏ, quạt chạy êm.',
   '{"Chuẩn": "TFX", "Làm mát": "1 quạt"}'),
  (6, 'Vỏ máy Fractal Design Focus G', 'vo-may-fractal-design-focus-g', 'Fractal Design', 1590000, 1890000, 6, 12, '/products/case-focus-g.jpg',
   'Thùng rộng, lắp lần đầu cũng dễ đi dây.',
   '{"Kiểu": "Mid tower", "Hỗ trợ mainboard": "ATX, mATX, ITX", "Cửa hông": "Trong suốt"}'),
  (7, 'Tản nhiệt nước Corsair H100i 240mm', 'tan-nhiet-nuoc-corsair-h100i-240mm', 'Corsair', 3190000, NULL, 8, 60, '/products/cooler-corsair.jpg',
   'Két 240mm, giữ CPU mát khi chơi game lâu.',
   '{"Kích thước két": "240mm", "Kiểu": "Tản nước khép kín"}'),
  (7, 'Tản nhiệt nước Enermax Liqtech TR4 II 360mm', 'tan-nhiet-nuoc-enermax-liqtech-tr4-ii-360mm', 'Enermax', 4290000, 4790000, 3, 24, '/products/cooler-enermax.jpg',
   'Mặt tiếp xúc lớn, làm riêng cho Threadripper.',
   '{"Kích thước két": "360mm", "Socket": "TR4", "Số quạt": "3"}'),
  (9, 'Chuột Logitech G502 Hero', 'chuot-logitech-g502-hero', 'Logitech', 990000, 1290000, 30, 24, '/products/mouse-g502.jpg',
   'Chuột nhiều nút, có con lăn quay tự do. Chỉnh được khối lượng bằng tạ rời.',
   '{"Cảm biến": "HERO 25K", "DPI tối đa": "25.600", "Số nút": "11", "Kết nối": "USB có dây"}'),
  (9, 'Chuột không dây Razer DeathAdder V2 Pro', 'chuot-khong-day-razer-deathadder-v2-pro', 'Razer', 2190000, 2690000, 22, 24, '/products/mouse-razer.jpg',
   'Dáng công thái học cho người thuận tay phải, cắm dây để sạc vẫn dùng được.',
   '{"Cảm biến": "Focus+ 20K", "Kết nối": "2.4GHz, Bluetooth, USB", "Trọng lượng": "88g"}'),
  (9, 'Bàn phím cơ Ducky DK1087', 'ban-phim-co-ducky-dk1087', 'Ducky', 1890000, NULL, 10, 12, '/products/kb-ducky.jpg',
   'Bỏ cụm phím số nên bàn còn chỗ để chuột.',
   '{"Bố cục": "TKL 87 phím", "Switch": "Cherry MX", "Kết nối": "USB có dây"}'),
  (8, 'Màn hình LG 29EA93-P UltraWide 29 inch', 'man-hinh-lg-29ea93-p-ultrawide-29-inch', 'LG', 5490000, NULL, 4, 24, '/products/monitor-lg.jpg',
   'Tỉ lệ 21:9, mở hai cửa sổ cạnh nhau vẫn rộng.',
   '{"Kích thước": "29 inch", "Tỉ lệ": "21:9", "Độ phân giải": "2560 x 1080", "Tấm nền": "IPS"}'),
  (3, 'RAM SK hynix 16GB DDR5-5600 UDIMM', 'ram-sk-hynix-16gb-ddr5-5600-udimm', 'SK hynix', 1650000, NULL, 24, 36, '/products/ram-hynix.jpg',
   'Thanh RAM DDR5 cho máy bàn, không có tản nhiệt nên lắp vừa mọi thùng.',
   '{"Dung lượng": "16GB", "Loại": "DDR5 UDIMM", "Bus": "5600MT/s"}'),
  (3, 'RAM laptop Crucial 32GB DDR5-4800 SO-DIMM', 'ram-laptop-crucial-32gb-ddr5-4800-so-dimm', 'Crucial', 2790000, 3090000, 13, 36, '/products/ram-crucial.jpg',
   'Dùng cho laptop đời mới có khe DDR5.',
   '{"Dung lượng": "32GB", "Loại": "DDR5 SO-DIMM", "Bus": "4800MT/s"}'),
  (3, 'RAM laptop Kingston FURY Impact 32GB DDR5', 'ram-laptop-kingston-fury-impact-32gb-ddr5', 'Kingston', 2990000, NULL, 5, 36, '/products/ram-fury.jpg',
   'Bản tốc độ cao cho laptop chơi game.',
   '{"Dung lượng": "32GB", "Loại": "DDR5 SO-DIMM"}'),
  (3, 'RAM G.Skill Trident Z DDR4', 'ram-g-skill-trident-z-ddr4', 'G.Skill', 1890000, 2190000, 20, 36, '/products/ram-tridentz.jpg',
   'Có lá tản nhiệt nhôm, cắm hai thanh để chạy kênh đôi.',
   '{"Loại": "DDR4 UDIMM", "Tản nhiệt": "Nhôm"}'),
  (2, 'Mainboard ASRock A320M-DVS', 'mainboard-asrock-a320m-dvs', 'ASRock', 1290000, NULL, 15, 36, '/products/main-a320m.jpg',
   'Bo mạch giá rẻ cho máy học tập, văn phòng.',
   '{"Socket": "AM4", "Chipset": "AMD A320", "Kích thước": "Micro ATX", "Khe RAM": "2 x DDR4"}'),
  (2, 'Mainboard ASUS ROG Strix B450-F Gaming', 'mainboard-asus-rog-strix-b450-f-gaming', 'ASUS', 2890000, 3290000, 8, 36, '/products/main-b450f.jpg',
   'Nhiều khe cắm, có tản cho ổ M.2. Đi cặp hợp với Ryzen 5.',
   '{"Socket": "AM4", "Chipset": "AMD B450", "Kích thước": "ATX", "Khe RAM": "4 x DDR4"}'),
  (2, 'Mainboard ASRock TRX50 WS', 'mainboard-asrock-trx50-ws', 'ASRock', 18900000, NULL, 2, 36, '/products/main-trx50.jpg',
   'Bo mạch cho máy trạm dựng phim, dựng 3D.',
   '{"Socket": "sTR5", "Chipset": "AMD TRX50", "Loại RAM": "DDR5 RDIMM"}'),
  (4, 'Card màn hình ASUS Dual GTX 1060 3GB OC', 'card-man-hinh-asus-dual-gtx-1060-3gb-oc', 'ASUS', 2490000, 2890000, 4, 12, '/products/vga-1060.jpg',
   'Đủ chơi các game eSports ở Full HD.',
   '{"GPU": "GeForce GTX 1060", "Bộ nhớ": "3GB GDDR5", "Số quạt": "2"}'),
  (4, 'Card màn hình INNO3D RTX 2060 Twin X2 6GB', 'card-man-hinh-inno3d-rtx-2060-twin-x2-6gb', 'INNO3D', 4790000, NULL, 6, 36, '/products/vga-2060.jpg',
   'Bắt đầu có ray tracing và DLSS.',
   '{"GPU": "GeForce RTX 2060", "Bộ nhớ": "6GB GDDR6", "Số quạt": "2"}'),
  (4, 'Card màn hình MSI RTX 3050 Ventus 2X E 6GB OC', 'card-man-hinh-msi-rtx-3050-ventus-2x-e-6gb-oc', 'MSI', 4990000, 5490000, 12, 36, '/products/vga-3050-msi.jpg',
   'Card ngắn, ăn ít điện, lắp vừa thùng nhỏ.',
   '{"GPU": "GeForce RTX 3050", "Bộ nhớ": "6GB GDDR6", "Số quạt": "2"}'),
  (4, 'Card màn hình Gigabyte RTX 3050 Eagle OC 6GB', 'card-man-hinh-gigabyte-rtx-3050-eagle-oc-6gb', 'Gigabyte', 5190000, NULL, 9, 36, '/products/vga-3050-gb.jpg',
   'Chơi game Full HD ở mức cài đặt vừa.',
   '{"GPU": "GeForce RTX 3050", "Bộ nhớ": "6GB GDDR6", "Số quạt": "2"}'),
  (4, 'Card màn hình ASUS ROG Strix RTX 4090 24GB', 'card-man-hinh-asus-rog-strix-rtx-4090-24gb', 'ASUS', 52900000, 55900000, 1, 36, '/products/vga-4090.jpg',
   'Card rất to và nặng, nhớ đo thùng máy trước khi mua.',
   '{"GPU": "GeForce RTX 4090", "Bộ nhớ": "24GB GDDR6X", "Số quạt": "3"}'),
  (1, 'CPU Intel Core i9-9900K', 'cpu-intel-core-i9-9900k', 'Intel', 5490000, 6290000, 3, 36, '/products/cpu-9900k.jpg',
   '8 nhân 16 luồng, vẫn khoẻ cho máy dùng socket LGA1151.',
   '{"Socket": "LGA1151", "Số nhân / luồng": "8 / 16", "Xung cơ bản": "3.6GHz", "Xung tối đa": "5.0GHz", "TDP": "95W"}'),
  (1, 'CPU Intel Core i5-12600K', 'cpu-intel-core-i5-12600k', 'Intel', 4690000, NULL, 17, 36, '/products/cpu-12600k.jpg',
   'Có 6 nhân hiệu năng cao và 4 nhân tiết kiệm điện, làm việc hay chơi game đều được.',
   '{"Socket": "LGA1700", "Số nhân / luồng": "10 / 16", "Xung tối đa": "4.9GHz", "TDP": "125W"}'),
  (1, 'CPU AMD Ryzen 5 5600X', 'cpu-amd-ryzen-5-5600x', 'AMD', 3290000, 3890000, 25, 36, '/products/cpu-5600x.jpg',
   'Lựa chọn quen thuộc cho dàn máy chơi game tầm trung.',
   '{"Socket": "AM4", "Số nhân / luồng": "6 / 12", "Xung cơ bản": "3.7GHz", "Xung tối đa": "4.6GHz", "TDP": "65W"}');

INSERT INTO orders (code, user_id, receiver_name, receiver_phone, shipping_address, payment_method, status, subtotal, shipping_fee, total, created_at)
VALUES ('LKMAU001', 2, 'Trần Đức Anh', '0900000002', 'Thanh Xuân, Hà Nội', 'BANK_TRANSFER', 'COMPLETED', 9960000, 0, 9960000, now() - interval '12 days');
INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity) VALUES
  (1, 27, 'CPU AMD Ryzen 5 5600X', 3290000, 1),
  (1, 18, 'Mainboard ASUS ROG Strix B450-F Gaming', 2890000, 1),
  (1, 16, 'RAM G.Skill Trident Z DDR4', 1890000, 2);
INSERT INTO orders (code, user_id, receiver_name, receiver_phone, shipping_address, payment_method, status, subtotal, shipping_fee, total, created_at)
VALUES ('LKMAU002', 3, 'Hoàng Mai Linh', '0900000003', 'Ngô Quyền, Hải Phòng', 'COD', 'COMPLETED', 2880000, 0, 2880000, now() - interval '10 days');
INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity) VALUES
  (2, 9, 'Chuột Logitech G502 Hero', 990000, 1),
  (2, 11, 'Bàn phím cơ Ducky DK1087', 1890000, 1);
INSERT INTO orders (code, user_id, receiver_name, receiver_phone, shipping_address, payment_method, status, subtotal, shipping_fee, total, created_at)
VALUES ('LKMAU003', 4, 'Vũ Tiến Dũng', '0900000004', 'Long Biên, Hà Nội', 'BANK_TRANSFER', 'COMPLETED', 4990000, 0, 4990000, now() - interval '8 days');
INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity) VALUES
  (3, 22, 'Card màn hình MSI RTX 3050 Ventus 2X E 6GB OC', 4990000, 1);
INSERT INTO orders (code, user_id, receiver_name, receiver_phone, shipping_address, payment_method, status, subtotal, shipping_fee, total, created_at)
VALUES ('LKMAU004', 2, 'Trần Đức Anh', '0900000002', 'Thanh Xuân, Hà Nội', 'COD', 'COMPLETED', 2180000, 0, 2180000, now() - interval '6 days');
INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity) VALUES
  (4, 4, 'SSD Samsung 860 EVO 250GB', 1090000, 2);
INSERT INTO orders (code, user_id, receiver_name, receiver_phone, shipping_address, payment_method, status, subtotal, shipping_fee, total, created_at)
VALUES ('LKMAU005', 3, 'Hoàng Mai Linh', '0900000003', 'Ngô Quyền, Hải Phòng', 'COD', 'CANCELLED', 1590000, 30000, 1620000, now() - interval '5 days');
INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity) VALUES
  (5, 6, 'Vỏ máy Fractal Design Focus G', 1590000, 1);
INSERT INTO orders (code, user_id, receiver_name, receiver_phone, shipping_address, payment_method, status, subtotal, shipping_fee, total, created_at)
VALUES ('LKMAU006', 3, 'Hoàng Mai Linh', '0900000003', 'Ngô Quyền, Hải Phòng', 'BANK_TRANSFER', 'COMPLETED', 7880000, 0, 7880000, now() - interval '4 days');
INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity) VALUES
  (6, 26, 'CPU Intel Core i5-12600K', 4690000, 1),
  (6, 7, 'Tản nhiệt nước Corsair H100i 240mm', 3190000, 1);
INSERT INTO orders (code, user_id, receiver_name, receiver_phone, shipping_address, payment_method, status, subtotal, shipping_fee, total, created_at)
VALUES ('LKMAU007', 4, 'Vũ Tiến Dũng', '0900000004', 'Long Biên, Hà Nội', 'COD', 'COMPLETED', 1980000, 30000, 2010000, now() - interval '2 days');
INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity) VALUES
  (7, 9, 'Chuột Logitech G502 Hero', 990000, 2);
INSERT INTO orders (code, user_id, receiver_name, receiver_phone, shipping_address, payment_method, status, subtotal, shipping_fee, total, created_at)
VALUES ('LKMAU008', 2, 'Trần Đức Anh', '0900000002', 'Thanh Xuân, Hà Nội', 'BANK_TRANSFER', 'SHIPPING', 5190000, 0, 5190000, now() - interval '1 days');
INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity) VALUES
  (8, 23, 'Card màn hình Gigabyte RTX 3050 Eagle OC 6GB', 5190000, 1);
INSERT INTO orders (code, user_id, receiver_name, receiver_phone, shipping_address, payment_method, status, subtotal, shipping_fee, total, created_at)
VALUES ('LKMAU009', 3, 'Hoàng Mai Linh', '0900000003', 'Ngô Quyền, Hải Phòng', 'COD', 'CONFIRMED', 3300000, 0, 3300000, now() - interval '1 days');
INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity) VALUES
  (9, 13, 'RAM SK hynix 16GB DDR5-5600 UDIMM', 1650000, 2);
INSERT INTO orders (code, user_id, receiver_name, receiver_phone, shipping_address, payment_method, status, subtotal, shipping_fee, total, created_at)
VALUES ('LKMAU010', 4, 'Vũ Tiến Dũng', '0900000004', 'Long Biên, Hà Nội', 'COD', 'PENDING', 3010000, 0, 3010000, now() - interval '0 days');
INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity) VALUES
  (10, 2, 'Ổ cứng HDD WD Caviar Blue 500GB 3.5 inch', 820000, 1),
  (10, 10, 'Chuột không dây Razer DeathAdder V2 Pro', 2190000, 1);
