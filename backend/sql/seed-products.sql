INSERT INTO Roles (name, createdAt, updatedAt) VALUES
('CUSTOMER', NOW(), NOW()),
('ADMIN', NOW(), NOW());

INSERT INTO Categories (nombre, createdAt, updatedAt) VALUES
('Tecnologia', NOW(), NOW()),
('Accesorios', NOW(), NOW()),
('Wearables', NOW(), NOW()),
('Audio', NOW(), NOW());

INSERT INTO Products (nombre, precio, descripcion, ImageUrl, CategoryId, createdAt, updatedAt) VALUES
('Laptop Lenovo IdeaPad 3', 2499.90, 'Laptop para estudio y trabajo con procesador moderno.', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80', 1, NOW(), NOW()),
('Mouse Logitech M185', 59.90, 'Mouse inalambrico compacto con receptor USB.', 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80', 2, NOW(), NOW()),
('Teclado Redragon Kumara', 189.90, 'Teclado mecanico compacto para productividad y juegos.', 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=900&q=80', 2, NOW(), NOW()),
('Monitor Samsung 24 pulgadas', 699.90, 'Monitor Full HD con diseno delgado.', 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80', 1, NOW(), NOW()),
('Audifonos HyperX Cloud Stinger', 229.90, 'Audifonos con microfono para videollamadas y gaming.', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80', 4, NOW(), NOW()),
('Smartwatch Xiaomi Mi Band 9', 199.90, 'Pulsera inteligente con monitoreo de salud.', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80', 3, NOW(), NOW());
