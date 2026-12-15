-- Automation Exercise E-Commerce Order & Customer Validation Schema

CREATE TABLE Customers (
    customer_id INT PRIMARY KEY,
    name VARCHAR(50),
    city VARCHAR(50)
);

CREATE TABLE Orders (
    order_id INT PRIMARY KEY,
    customer_id INT,
    status VARCHAR(20),
    amount DECIMAL(10, 2),
    FOREIGN KEY (customer_id) REFERENCES Customers(customer_id)
);

INSERT INTO Customers VALUES
(1, 'Aarav Sharma', 'Bengaluru'),
(2, 'Priya Nair', 'Mysuru'),
(3, 'Rohan Verma', 'Bengaluru'),
(4, 'Sneha Reddy', 'Hubballi');

INSERT INTO Orders VALUES
(101, 1, 'Delivered', 2500.00),
(102, 1, 'Delivered', 1800.00),
(103, 2, 'Cancelled', 3200.00),
(104, 2, 'Delivered', 1500.00),
(105, 3, 'Delivered', 4200.00),
(106, 3, 'Pending', 900.00);

-- Validation Query 1: Total revenue from Delivered orders per customer
SELECT c.name, SUM(o.amount) AS total_spent
FROM Customers c
JOIN Orders o ON c.customer_id = o.customer_id
WHERE o.status = 'Delivered'
GROUP BY c.customer_id, c.name
ORDER BY total_spent DESC;

-- Validation Query 2: Total order volume per city
SELECT c.city, COUNT(o.order_id) AS total_orders
FROM Customers c
JOIN Orders o ON c.customer_id = o.customer_id
GROUP BY c.city
ORDER BY total_orders DESC;