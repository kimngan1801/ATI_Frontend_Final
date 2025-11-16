-- AnglerData Database Schema
-- Created: November 16, 2025

-- Tạo database
CREATE DATABASE IF NOT EXISTS anglerdata;
USE anglerdata;

-- Bảng Users (đã có trong server.js)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Bảng Products
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2),
    image_url VARCHAR(500),
    category VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Bảng Comments
CREATE TABLE IF NOT EXISTS comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user VARCHAR(255) NOT NULL,
    comment TEXT NOT NULL,
    sentiment VARCHAR(50), -- positive, negative, neutral
    intent VARCHAR(100), -- hỏi_giá, hỏi_link, khen, chê, etc.
    date DATE NOT NULL,
    likes INT DEFAULT 0,
    product_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);

-- Bảng Keywords
CREATE TABLE IF NOT EXISTS keywords (
    id INT AUTO_INCREMENT PRIMARY KEY,
    keyword VARCHAR(255) NOT NULL UNIQUE,
    count INT DEFAULT 1,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Bảng Analytics (cho dashboard metrics)
CREATE TABLE IF NOT EXISTS analytics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    date DATE NOT NULL UNIQUE,
    positive_sentiment INT DEFAULT 0,
    negative_sentiment INT DEFAULT 0,
    neutral_sentiment INT DEFAULT 0,
    total_comments INT DEFAULT 0,
    new_products INT DEFAULT 0,
    signups INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bảng Categories (phân loại comments)
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    count INT DEFAULT 0,
    description TEXT
);

-- Bảng Intents (ý định của comments)
CREATE TABLE IF NOT EXISTS intents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    count INT DEFAULT 0,
    description TEXT
);

-- Insert default categories
INSERT INTO categories (name, count, description) VALUES
('Nội dung', 0, 'Comments về nội dung video'),
('Âm thanh', 0, 'Comments về âm thanh, nhạc'),
('Visual', 0, 'Comments về hình ảnh, màu sắc'),
('Sản phẩm', 0, 'Comments về sản phẩm'),
('Giá', 0, 'Comments về giá cả'),
('Giao hàng', 0, 'Comments về vận chuyển'),
('Người quay', 0, 'Comments về người trong video'),
('Hiệu ứng', 0, 'Comments về hiệu ứng video'),
('Khác', 0, 'Comments khác')
ON DUPLICATE KEY UPDATE name=name;

-- Insert default intents
INSERT INTO intents (name, count, description) VALUES
('hỏi_giá', 0, 'Hỏi về giá sản phẩm'),
('hỏi_link', 0, 'Xin link mua hàng'),
('hỏi_mua', 0, 'Hỏi mua ở đâu'),
('yêu_cầu_follow', 0, 'Yêu cầu follow'),
('yêu_cầu_người_bán', 0, 'Liên hệ người bán'),
('xin_hướng_dẫn', 0, 'Xin hướng dẫn sử dụng'),
('góp_ý_nội_dung', 0, 'Góp ý về nội dung'),
('hỏi_thời_gian', 0, 'Hỏi về thời gian ship/giao hàng'),
('khen', 0, 'Khen ngợi sản phẩm/dịch vụ'),
('chê', 0, 'Phàn nàn, chê bai'),
('report', 0, 'Báo cáo spam/vi phạm'),
('spam', 0, 'Comment spam'),
('neutral_chat', 0, 'Trò chuyện thông thường')
ON DUPLICATE KEY UPDATE name=name;

-- Index để tăng hiệu suất query
CREATE INDEX idx_comments_date ON comments(date);
CREATE INDEX idx_comments_sentiment ON comments(sentiment);
CREATE INDEX idx_comments_intent ON comments(intent);
CREATE INDEX idx_analytics_date ON analytics(date);
CREATE INDEX idx_keywords_count ON keywords(count DESC);
