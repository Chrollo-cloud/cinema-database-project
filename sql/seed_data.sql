USE cinema_db;


INSERT INTO mall (id_mall, mall_name)
VALUES
(1, 'Level 21 Mall'),
(2, 'Beachwalk Mall'),
(3, 'Mal Bali Galeria');


INSERT INTO movie (id_movie, title)
VALUES
(1, 'Avenger'),
(2, 'Spiderman'),
(3, 'Batman');


INSERT INTO studio (id_studio, studio_name, id_mall)
VALUES
(1, 'Studio1', 1),
(2, 'Studio2', 1),
(3, 'Studio1', 2),
(4, 'Studio2', 2),
(5, 'Studio1', 3),
(6, 'Studio2', 3);


INSERT INTO schedule (id_schedule, id_movie, id_studio, date_time, price)
VALUES
(1, 1, 1, '2025-10-05 19:00:00', 50000),
(2, 2, 6, '2025-10-07 21:00:00', 45000),
(3, 2, 4, '2025-10-05 20:00:00', 45000),
(4, 1, 1, '2025-10-06 19:00:00', 50000),
(5, 3, 5, '2025-10-06 18:30:00', 55000),
(6, 1, 3, '2025-10-05 19:00:00', 50000);


INSERT INTO seat (id_seat, id_studio, seat_code)
VALUES
(1, 1, 'A1'),
(2, 1, 'A2'),
(3, 5, 'A5'),
(4, 5, 'A6'),
(5, 5, 'A7'),
(6, 3, 'A8'),
(7, 4, 'B3'),
(8, 6, 'B4');

INSERT INTO customer (id_customer, customer_name, email)
VALUES
(1, 'Andi', 'andi@gmail.com'),
(2, 'Budi', 'budi@gmail.com'),
(3, 'Citra', 'citra@gmail.com'),
(4, 'Dina', 'dina@gmail.com');


INSERT INTO payment_method (id_method, method_name)
VALUES
(1, 'OVO'),
(2, 'Gopay'),
(3, 'Transfer'),
(4, 'Dana');

INSERT INTO ticket (id_ticket, id_customer, id_schedule, id_method)
VALUES
(1001, 1, 1, 1),
(1002, 2, 3, 2),
(1003, 3, 5, 3),
(1004, 1, 2, 1),
(1005, 4, 6, 4),
(1006, 2, 4, 2);

INSERT INTO detail_ticket (id_ticket, id_seat, id_schedule, unit_price)
VALUES
(1001, 1, 1, 50000),
(1001, 2, 1, 50000),
(1004, 8, 2, 45000),
(1002, 7, 3, 45000),
(1006, 1, 4, 50000),
(1003, 3, 5, 55000),
(1003, 4, 5, 55000),
(1003, 5, 5, 55000),
(1005, 6, 6, 50000);