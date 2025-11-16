-- Insert Sample Data from mock-data.json
USE anglerdata;

-- Insert Analytics data (7 days)
INSERT INTO analytics (date, positive_sentiment, negative_sentiment, total_comments, new_products, signups) VALUES
('2025-11-07', 10, 90, 257, 170, 1334),
('2025-11-08', 75, 25, 298, 180, 2435),
('2025-11-09', 85, 15, 312, 164, 1753),
('2025-11-10', 90, 10, 289, 145, 1328),
('2025-11-11', 88, 12, 334, 194, 1155),
('2025-11-12', 82, 18, 301, 170, 1632),
('2025-11-13', 95, 5, 320, 155, 2000)
ON DUPLICATE KEY UPDATE 
    positive_sentiment=VALUES(positive_sentiment),
    negative_sentiment=VALUES(negative_sentiment);

-- Update Categories count
UPDATE categories SET count = 342 WHERE name = 'Nội dung';
UPDATE categories SET count = 268 WHERE name = 'Âm thanh';
UPDATE categories SET count = 195 WHERE name = 'Visual';
UPDATE categories SET count = 142 WHERE name = 'Sản phẩm';
UPDATE categories SET count = 98 WHERE name = 'Giá';
UPDATE categories SET count = 67 WHERE name = 'Giao hàng';
UPDATE categories SET count = 45 WHERE name = 'Người quay';
UPDATE categories SET count = 32 WHERE name = 'Hiệu ứng';
UPDATE categories SET count = 28 WHERE name = 'Khác';

-- Update Intents count
UPDATE intents SET count = 45 WHERE name = 'hỏi_giá';
UPDATE intents SET count = 38 WHERE name = 'hỏi_link';
UPDATE intents SET count = 42 WHERE name = 'hỏi_mua';
UPDATE intents SET count = 28 WHERE name = 'yêu_cầu_follow';
UPDATE intents SET count = 15 WHERE name = 'yêu_cầu_người_bán';
UPDATE intents SET count = 22 WHERE name = 'xin_hướng_dẫn';
UPDATE intents SET count = 18 WHERE name = 'góp_ý_nội_dung';
UPDATE intents SET count = 31 WHERE name = 'hỏi_thời_gian';
UPDATE intents SET count = 67 WHERE name = 'khen';
UPDATE intents SET count = 34 WHERE name = 'chê';
UPDATE intents SET count = 12 WHERE name = 'report';
UPDATE intents SET count = 56 WHERE name = 'spam';
UPDATE intents SET count = 89 WHERE name = 'neutral_chat';

-- Insert Keywords
INSERT INTO keywords (keyword, count) VALUES
('áo khoác', 92),
('size M', 78),
('giá rẻ', 71),
('freeship', 65),
('Nike', 58),
('đẹp quá', 54),
('mua ở đâu', 49),
('shop ơi', 45),
('Hà Nội', 41),
('size L', 38),
('chất lượng', 35),
('ship nhanh', 32),
('màu đen', 29),
('size XL', 26),
('mẫu mới', 23),
('đáng mua', 20),
('shop uy tín', 18),
('cảm ơn shop', 16),
('đã nhận hàng', 14),
('5 sao', 12)
ON DUPLICATE KEY UPDATE count=VALUES(count);

-- Insert Sample Comments
INSERT INTO comments (user, comment, sentiment, intent, date, likes) VALUES
('@ThuHang', 'Sản phẩm này tốt quá', 'positive', 'khen', '2025-11-13', 256982),
('@JustinBieber', 'Dùng Siêu thích', 'positive', 'khen', '2025-11-12', 201869),
('@SelenaGomez', 'Giá hơi cao', 'negative', 'chê', '2025-11-11', 103967),
('@NguyenLinh', 'Spam comment kiếm tiền', 'neutral', 'spam', '2025-11-10', 98543),
('@PnsNguyen', 'Bao nhiêu tiền 1 cái?', 'neutral', 'hỏi_giá', '2025-11-09', 76890),
('@MinhThu', 'Cho xin link shop', 'neutral', 'hỏi_link', '2025-11-08', 65432),
('@HoangAnh', 'Mua ở đâu vậy shop?', 'neutral', 'hỏi_mua', '2025-11-07', 54321),
('@ThanhHoa', 'Follow shop nhé', 'neutral', 'yêu_cầu_follow', '2025-11-06', 48765),
('@VanAnh', 'Liên hệ người bán giúp mình', 'neutral', 'yêu_cầu_người_bán', '2025-11-05', 43210),
('@QuocBao', 'Hướng dẫn cách dùng đi shop', 'neutral', 'xin_hướng_dẫn', '2025-11-04', 39876),
('@MyLinh', 'Nên quay rõ hơn', 'neutral', 'góp_ý_nội_dung', '2025-11-03', 35432),
('@DuyKhanh', 'Khi nào ship vậy shop?', 'neutral', 'hỏi_thời_gian', '2025-11-02', 31098),
('@PhuongAnh', 'Link đâu rồi shop?', 'neutral', 'hỏi_link', '2025-11-01', 28765),
('@TuanAnh', 'Giao hàng quá chậm', 'negative', 'chê', '2025-10-31', 25432),
('@LanAnh', 'Video hay lắm', 'positive', 'khen', '2025-10-30', 22109),
('@HaiYen', 'Shop ơi cho hỏi giá', 'neutral', 'hỏi_giá', '2025-10-29', 19876),
('@ThanhTam', 'Báo cáo spam', 'neutral', 'report', '2025-10-28', 17543),
('@MinhChau', 'Ok nha shop', 'neutral', 'neutral_chat', '2025-10-27', 15210),
('@QuangMinh', 'Đã mua rồi', 'neutral', 'neutral_chat', '2025-10-26', 13098),
('@HuongGiang', 'Mua bên này uy tín không?', 'neutral', 'hỏi_mua', '2025-10-25', 11234);

-- Insert Sample Products
INSERT INTO products (name, description, price, image_url, category) VALUES
('iPhone 15 Pro Max', 'Điện thoại cao cấp từ Apple', 29990000, '/images/products/iphone.png', 'Điện thoại'),
('iMac 24 inch', 'Máy tính để bàn All-in-One', 35990000, '/images/products/imac.png', 'Máy tính'),
('Apple Watch Series 9', 'Đồng hồ thông minh', 10990000, '/images/products/watch.png', 'Phụ kiện'),
('iPad Pro 12.9', 'Máy tính bảng chuyên nghiệp', 26990000, '/images/products/ipad.png', 'Máy tính bảng');
