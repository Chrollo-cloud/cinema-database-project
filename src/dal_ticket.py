# src/dal_ticket.py
from db import get_connection

def create_ticket_with_seats(ticket_id, customer_id, schedule_id, method_id, seats_unitprice):
    """
    seats_unitprice: list of tuples (seat_id, unit_price)
    This function runs as a transaction: insert into ticket and detail_ticket.
    """
    conn = get_connection()
    cur = conn.cursor()
    try:
        conn.start_transaction()
        cur.execute("INSERT INTO ticket (id_ticket, id_customer, id_schedule, id_method) VALUES (%s,%s,%s,%s)",
                    (ticket_id, customer_id, schedule_id, method_id))
        for seat_id, unit_price in seats_unitprice:
            cur.execute("INSERT INTO detail_ticket (id_ticket, id_seat, id_schedule, unit_price) VALUES (%s,%s,%s,%s)",
                        (ticket_id, seat_id, schedule_id, unit_price))
        conn.commit()
        print("Ticket created and seats reserved.")
    except Exception as e:
        conn.rollback()
        print("Transaction failed:", e)
        raise
    finally:
        cur.close()
        conn.close()
