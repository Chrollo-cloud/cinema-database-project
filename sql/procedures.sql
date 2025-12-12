USE cinema_db;

-- VIEW
CREATE OR REPLACE VIEW vw_movie_schedule AS
SELECT
  s.id_schedule,
  m.title AS movie_title,
  st.studio_name,
  ml.mall_name,
  s.date_time,
  s.price
FROM schedule s
JOIN movie m ON s.id_movie = m.id_movie
JOIN studio st ON s.id_studio = st.id_studio
JOIN mall ml ON st.id_mall = ml.id_mall;

-- FUNCTION
DELIMITER $$
CREATE FUNCTION fn_ticket_total(p_ticket INT)
RETURNS DECIMAL(12,2)
DETERMINISTIC
BEGIN
  DECLARE v_total DECIMAL(12,2);
  SELECT SUM(unit_price) INTO v_total
  FROM detail_ticket
  WHERE id_ticket = p_ticket;
  RETURN v_total;
END $$
DELIMITER ;

-- STORED PROCEDURE
DELIMITER $$
CREATE PROCEDURE sp_create_ticket(
  IN p_ticket_id INT,
  IN p_customer_id INT,
  IN p_schedule_id INT,
  IN p_method_id INT
)
BEGIN
  INSERT INTO ticket (id_ticket, id_customer, id_schedule, id_method)
  VALUES (p_ticket_id, p_customer_id, p_schedule_id, p_method_id);
END $$
DELIMITER ;

-- TRIGGER
DELIMITER $$
CREATE TRIGGER trg_ticket_insert
AFTER INSERT ON ticket
FOR EACH ROW
BEGIN
  INSERT INTO ticket_audit(id_ticket, action)
  VALUES (NEW.id_ticket, 'INSERT');
END $$
DELIMITER ;
