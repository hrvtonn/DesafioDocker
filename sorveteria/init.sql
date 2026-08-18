CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS clients (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    client_id INTEGER REFERENCES clients(id) ON DELETE CASCADE,
    products INTEGER[] NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) NOT NULL
);

-- Insert initial data
INSERT INTO products (name, price, stock) VALUES
('Sorvete de Chocolate 2L', 22.5, 30),
('Picolé de Morango', 3.5, 100),
('Açaí 1L', 30.0, 20),
('Casquinha Biscoito', 1.5, 200);

-- Since we don't have clients in memory, I'll add some dummy clients so the orders can be inserted
INSERT INTO clients (name, email, phone) VALUES
('João', 'joao@example.com', '123456789'),
('Maria', 'maria@example.com', '987654321');

-- The in-memory array for orders had clients with IDs 1 and 2
INSERT INTO orders (client_id, products, total, status) VALUES
(1, ARRAY[1, 4], 24.0, 'completed'),
(2, ARRAY[2, 2, 2], 10.5, 'pending');
