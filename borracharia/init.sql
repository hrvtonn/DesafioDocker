CREATE TABLE IF NOT EXISTS clients (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL
);

CREATE TABLE IF NOT EXISTS services (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  client_id INTEGER REFERENCES clients(id) ON DELETE CASCADE,
  service_id INTEGER REFERENCES services(id) ON DELETE CASCADE,
  status VARCHAR(50) DEFAULT 'Pendente',
  date DATE NOT NULL DEFAULT CURRENT_DATE
);

INSERT INTO clients (name, phone) VALUES 
('João Silva', '11999999999'),
('Maria Souza', '11888888888');

INSERT INTO services (name, price) VALUES 
('Troca de Pneu', 50.0),
('Alinhamento', 80.0),
('Balanceamento', 60.0),
('Vulcanização', 120.0);

INSERT INTO orders (client_id, service_id, status, date) VALUES 
(1, 1, 'Concluído', '2026-08-01'),
(2, 3, 'Em andamento', '2026-08-05');
