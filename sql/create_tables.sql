CREATE DATABASE IF NOT EXIST cinema_db;
USE cinema_db;

CREATE TABLE mall (
    id_mall INT PRIMARY KEY,
    mall_name VARCHAR(100)
);
CREATE TABLE movie (
    id_movie INT PRIMARY KEY,
    title VARCHAR(100)
);
CREATE TABLE studio (
    id_studio INT PRIMARY KEY,
    studio_name VARCHAR(50),
    id_mall INT,
    FOREIGN KEY (id_mall) REFERENCES mall(id_mall)
);
CREATE TABLE schedule (
    id_schedule INT PRIMARY KEY,
    id_movie INT,
    id_studio INT,
    date_time DATETIME,
    price DECIMAL(10,2),
    FOREIGN KEY (id_movie) REFERENCES movie(id_movie),
    FOREIGN KEY (id_studio) REFERENCES studio(id_studio)
);
CREATE TABLE seat (
    id_seat INT PRIMARY KEY,
    id_studio INT,
    seat_code VARCHAR(10),
    FOREIGN KEY (id_studio), REFERENCES studio(id_studio)
);
CREATE TABLE customer (
    id_customer INT PRIMARY KEY,
    customer_name VARCHAR(10),
    email VARCHAR(100)
);
CREATE TABLE payment_method (
    id_method INT PRIMARY KEY,
    method_name VARCHAR(50)
);
CREATE TABLE ticket (
    id_ticket INT PRIMARY KEY,
    id_customer INT,
    id_schedule INT,
    id_method INT,
    FOREIGN KEY (id_customer), REFERENCES customer(id_customer),
    FOREIGN KEY (id_schedule), REFERENCES schedule(id_schedule),
    FOREIGN KEY (id_method), REFERENCES payment_method(id_method)
);
CREATE TABLE detail_ticket (
    id_ticket INT,
    id_seat INT,
    id_schedule INT,
    unit_price DECIMAL(10,2),
    PRIMARY KEY (id_ticket, id_seat, id_schedule),
    FOREIGN KEY (id_ticket) REFERENCES ticket(id_ticket) ON DELETE CASCADE,
    FOREIGN KEY (id_seat) REFERENCES seat(id_seat),
    FOREIGN KEY (id_schedule) REFERENCES schedule(id_schedule)
);