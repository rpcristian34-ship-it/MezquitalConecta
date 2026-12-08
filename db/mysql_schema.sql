-- Esquema relacional MySQL para respaldo o exportación académica (MezquitalConecta)
CREATE DATABASE IF NOT EXISTS mezquital_conecta
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE mezquital_conecta;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  password_salt VARCHAR(64) NOT NULL,
  origin VARCHAR(160) NOT NULL,
  cp VARCHAR(12) NOT NULL,
  street VARCHAR(200) NOT NULL,
  location VARCHAR(220) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS productos (
  id VARCHAR(64) PRIMARY KEY,
  qr_code VARCHAR(64) NOT NULL UNIQUE,
  name VARCHAR(160) NOT NULL,
  category ENUM('campo', 'lacteos', 'artesanias', 'servicios') NOT NULL,
  kilos VARCHAR(80) NOT NULL,
  retail_price DECIMAL(10, 2) NOT NULL,
  wholesale_price DECIMAL(10, 2) NOT NULL,
  origin VARCHAR(160) NOT NULL,
  location VARCHAR(220) NOT NULL,
  maps_url VARCHAR(350),
  accept_trueque TINYINT(1) DEFAULT 0,
  producer VARCHAR(150),
  producer_email VARCHAR(160),
  description TEXT,
  image_url LONGTEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS chats_privados (
  id VARCHAR(64) PRIMARY KEY,
  peer_label VARCHAR(160),
  peer_name VARCHAR(160),
  product_id VARCHAR(64),
  product_context VARCHAR(255),
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS mensajes (
  id VARCHAR(64) PRIMARY KEY,
  chat_id VARCHAR(64) NOT NULL,
  sender VARCHAR(150) NOT NULL,
  sender_email VARCHAR(160),
  body TEXT NOT NULL,
  sent_time VARCHAR(24),
  FOREIGN KEY (chat_id) REFERENCES chats_privados(id) ON DELETE CASCADE
);
