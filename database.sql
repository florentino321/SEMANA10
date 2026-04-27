-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS supernova_db;
USE supernova_db;

-- Crear la tabla de productos
CREATE TABLE IF NOT EXISTS productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar algunos productos de ejemplo para probar
INSERT INTO productos (nombre, descripcion, precio, stock) VALUES
('Laptop HP Pavilion', 'Procesador Ryzen 5, 16GB RAM, 512GB SSD', 750.00, 10),
('Mouse Logitech G502', 'Mouse gamer con sensor HERO 25K', 50.00, 25),
('Teclado Mecánico Corsair', 'Teclado K70 RGB con switches Cherry MX', 120.00, 15),
('Monitor ASUS 27"', 'Resolución QHD, 165Hz, Panel IPS', 300.00, 8),
('Auriculares HyperX Cloud II', 'Sonido envolvente 7.1, color rojo', 85.00, 12);
