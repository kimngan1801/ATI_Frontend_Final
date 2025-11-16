-- Update Keywords data để hiển thị trong WordCloud
USE anglerdata;

-- Xóa keywords cũ (nếu có)
TRUNCATE TABLE keywords;

-- Insert top 50 keywords với số lượng mentions
INSERT INTO keywords (keyword, count) VALUES
-- Top trending keywords
('áo khoác', 150),
('size M', 125),
('giá rẻ', 118),
('freeship', 98),
('Nike', 95),
('đẹp quá', 89),
('mua ở đâu', 85),
('shop ơi', 78),
('Hà Nội', 72),
('size L', 68),
('chất lượng', 65),
('ship nhanh', 62),
('màu đen', 58),
('size XL', 55),
('mẫu mới', 52),
('đáng mua', 48),
('shop uy tín', 45),
('cảm ơn shop', 42),
('đã nhận hàng', 40),
('5 sao', 38),
-- Additional trending keywords
('link shop', 36),
('giá bao nhiêu', 34),
('có màu khác', 32),
('inbox shop', 30),
('ship COD', 28),
('Sài Gòn', 26),
('size S', 24),
('chất vải', 22),
('form chuẩn', 20),
('rẻ vậy', 19),
('mua thử', 18),
('giảm giá', 17),
('voucher', 16),
('livestream', 15),
('TikTok Shop', 14),
('review', 13),
('đóng gói', 12),
('bao đẹp', 11),
('mặc đẹp', 10),
('phối đồ', 9),
('trendy', 8),
('hot hit', 7),
('best seller', 6),
('limited edition', 5),
('sold out', 4),
('pre-order', 3),
('flash sale', 2),
('mega sale', 1)
ON DUPLICATE KEY UPDATE count=VALUES(count);

-- Verify data
SELECT keyword, count FROM keywords ORDER BY count DESC LIMIT 20;

-- Show total keywords
SELECT COUNT(*) as total_keywords FROM keywords;
