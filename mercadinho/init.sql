CREATE TABLE IF NOT EXISTS clients (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  stock INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  "clientId" INTEGER REFERENCES clients(id) ON DELETE CASCADE,
  "productId" INTEGER REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  status VARCHAR(50) DEFAULT 'Pendente',
  date DATE NOT NULL DEFAULT CURRENT_DATE
);

-- Inserir dados iniciais
INSERT INTO clients (name, phone) VALUES 
('João Silva', '11999999999'),
('Maria Souza', '11888888888');

INSERT INTO products (name, price, stock) VALUES 
('Arroz 5kg', 25.5, 100),
('Feijão 1kg', 8.9, 50),
('Macarrão 500g', 4.5, 200),
('Óleo de Soja 900ml', 7.2, 80);

INSERT INTO orders ("clientId", "productId", quantity, status, date) VALUES 
(1, 1, 2, 'Concluído', '2026-08-01'),
(2, 3, 5, 'Em andamento', '2026-08-05');
