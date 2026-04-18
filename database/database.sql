-- database.sql
CREATE DATABASE IF NOT EXISTS parkeasy;
USE parkeasy;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    usuario VARCHAR(50) UNIQUE NOT NULL,
    contrasena VARCHAR(255) NOT NULL,
    nombre_completo VARCHAR(100),
    cedula VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de vehículos
CREATE TABLE IF NOT EXISTS vehiculos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    placa VARCHAR(10) UNIQUE NOT NULL,
    tipo VARCHAR(20) NOT NULL,
    usuario_id INT,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Tabla de registros de parqueadero
CREATE TABLE IF NOT EXISTS registros (
    id INT PRIMARY KEY AUTO_INCREMENT,
    placa VARCHAR(10) NOT NULL,
    tipo_vehiculo VARCHAR(20),
    hora_ingreso DATETIME NOT NULL,
    hora_salida DATETIME,
    estado ENUM('activo', 'finalizado') DEFAULT 'activo',
    valor_pago INT,
    usuario_id INT,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Tabla de cupos
CREATE TABLE IF NOT EXISTS cupos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    tipo_vehiculo VARCHAR(20) UNIQUE NOT NULL,
    total INT NOT NULL,
    ocupados INT DEFAULT 0
);

-- Insertar cupos iniciales
INSERT INTO cupos (tipo_vehiculo, total) VALUES 
('carro', 18),
('moto', 30),
('bicicleta', 18),
('patineta', 12)
ON DUPLICATE KEY UPDATE total = VALUES(total);

-- Insertar historial de ejemplo
INSERT INTO registros (placa, tipo_vehiculo, hora_ingreso, hora_salida, estado, valor_pago) VALUES
('ABC123', 'carro', '2027-03-11 08:30:00', '2027-03-11 10:45:00', 'finalizado', 5000),
('XYZ789', 'moto', '2027-03-10 14:20:00', '2027-03-10 15:30:00', 'finalizado', 3000),
('DEF456', 'carro', '2027-03-01 09:15:00', '2027-03-01 12:00:00', 'finalizado', 7000),
('GHI789', 'moto', '2027-03-01 18:00:00', NULL, 'activo', NULL);

-- Usuario de prueba (contraseña: admin123)
INSERT INTO usuarios (usuario, contrasena, nombre_completo, cedula) VALUES 
('admin', MD5('admin123'), 'Administrador', '1234567890')
ON DUPLICATE KEY UPDATE usuario = usuario;