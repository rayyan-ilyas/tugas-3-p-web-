-- ===================================
-- DATABASE SETUP - SISTEM MAJU JAYA
-- ===================================

-- Gunakan database (pastikan sudah ada atau buat dengan XAMPP/phpMyAdmin)
USE latihan27;

-- Tabel Users untuk Autentikasi
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert User Demo (Password: admin123)
-- Hash dibuat dengan bcryptjs di Node.js
INSERT INTO users (username, password, name) VALUES (
  'admin',
  '$2b$10$ZP/LL0BuFPzRqgldf5VQtux86fiRyim8Ld9RTI9AWWD.XRGaCyrh2',
  'Administrator'
);

-- Tabel Products (untuk menyimpan inventaris produk di database nantinya)
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  category VARCHAR(50),
  stock INT DEFAULT 0,
  price INT,
  description TEXT,
  user_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Check data yang sudah dimasukkan
SELECT * FROM users;
