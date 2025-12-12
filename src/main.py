# main.py
import mysql.connector
from datetime import datetime

# ---------- DB CONNECTION ----------
def get_db():
    return mysql.connector.connect(
        host="127.0.0.1",
        port="3308",
        user="root",
        password="Lolo99887",        # isi kalau ada password MySQL
        database="cinema_db"
    )

# ---------- UTIL ----------
def input_int(prompt):
    val = input(prompt)
    try:
        return int(val)
    except:
        return None

# ---------- CUSTOMER ----------
def add_customer():
    name = input("Customer name: ")
    email = input("Email: ")
    conn = get_db(); cur = conn.cursor()
    cur.execute("INSERT INTO customer (customer_name, email) VALUES (%s,%s)", (name, email))
    conn.commit()
    print("Inserted customer id:", cur.lastrowid)
    cur.close(); conn.close()

def view_customers():
    conn = get_db(); cur = conn.cursor()
    cur.execute("SELECT id_customer, customer_name, email FROM customer")
    rows = cur.fetchall()
    print("\n--- Customers ---")
    for r in rows:
        print(r)
    cur.close(); conn.close()

def update_customer():
    idc = input_int("Customer id to update: ")
    if not idc:
        print("Invalid id"); return
    name = input("New name: ")
    conn = get_db(); cur = conn.cursor()
    cur.execute("UPDATE customer SET customer_name=%s WHERE id_customer=%s", (name, idc))
    conn.commit()
    print(cur.rowcount, "row(s) updated")
    cur.close(); conn.close()

def delete_customer():
    idc = input_int("Customer id to delete: ")
    if not idc:
        print("Invalid id"); return
    conn = get_db(); cur = conn.cursor()
    cur.execute("DELETE FROM customer WHERE id_customer=%s", (idc,))
    conn.commit()
    print(cur.rowcount, "row(s) deleted")
    cur.close(); conn.close()

# ---------- MOVIE ----------
def add_movie():
    title = input("Movie title: ")
    conn = get_db(); cur = conn.cursor()
    cur.execute("INSERT INTO movie (title) VALUES (%s)", (title,))
    conn.commit()
    print("Inserted movie id:", cur.lastrowid)
    cur.close(); conn.close()

def view_movies():
    conn = get_db(); cur = conn.cursor()
    cur.execute("SELECT id_movie, title FROM movie")
    for r in cur.fetchall():
        print(r)
    cur.close(); conn.close()

def update_movie():
    idm = input_int("Movie id: "); 
    if not idm: print("Invalid"); return
    title = input("New title: ")
    conn = get_db(); cur = conn.cursor()
    cur.execute("UPDATE movie SET title=%s WHERE id_movie=%s", (title, idm))
    conn.commit()
    print(cur.rowcount, "updated")
    cur.close(); conn.close()

def delete_movie():
    idm = input_int("Movie id to delete: ")
    if not idm: print("Invalid"); return
    conn = get_db(); cur = conn.cursor()
    cur.execute("DELETE FROM movie WHERE id_movie=%s", (idm,))
    conn.commit()
    print(cur.rowcount, "deleted")
    cur.close(); conn.close()

# ---------- MALL ----------
def add_mall():
    name = input("Mall name: ")
    conn = get_db(); cur = conn.cursor()
    cur.execute("INSERT INTO mall (mall_name) VALUES (%s)", (name,))
    conn.commit()
    print("Inserted mall id:", cur.lastrowid)
    cur.close(); conn.close()

def view_malls():
    conn = get_db(); cur = conn.cursor()
    cur.execute("SELECT id_mall, mall_name FROM mall")
    for r in cur.fetchall():
        print(r)
    cur.close(); conn.close()

# ---------- STUDIO ----------
def add_studio():
    name = input("Studio name (e.g. Studio1): ")
    view_malls()
    mid = input_int("Mall id (where studio belongs): ")
    if not mid: print("Invalid mall id"); return
    conn = get_db(); cur = conn.cursor()
    cur.execute("INSERT INTO studio (studio_name, id_mall) VALUES (%s,%s)", (name, mid))
    conn.commit()
    print("Inserted studio id:", cur.lastrowid)
    cur.close(); conn.close()

def view_studios():
    conn = get_db(); cur = conn.cursor()
    cur.execute("SELECT s.id_studio, s.studio_name, m.mall_name FROM studio s LEFT JOIN mall m ON s.id_mall = m.id_mall")
    for r in cur.fetchall():
        print(r)
    cur.close(); conn.close()

# ---------- SCHEDULE ----------
def add_schedule():
    view_movies(); view_studios()
    mid = input_int("Movie id: ")
    sid = input_int("Studio id: ")
    dt_str = input("DateTime (YYYY-MM-DD HH:MM): ")
    try:
        dt = datetime.strptime(dt_str, "%Y-%m-%d %H:%M")
    except:
        print("Invalid datetime format"); return
    price = input_int("Price: ")
    conn = get_db(); cur = conn.cursor()
    cur.execute("INSERT INTO schedule (id_movie, id_studio, date_time, price) VALUES (%s,%s,%s,%s)",
                (mid, sid, dt.strftime("%Y-%m-%d %H:%M:%S"), price))
    conn.commit(); print("Inserted schedule id:", cur.lastrowid)
    cur.close(); conn.close()

def view_schedules():
    conn = get_db(); cur = conn.cursor()
    sql = """SELECT sc.id_schedule, m.title, st.studio_name, sc.date_time, sc.price
             FROM schedule sc
             JOIN movie m ON sc.id_movie = m.id_movie
             JOIN studio st ON sc.id_studio = st.id_studio"""
    cur.execute(sql)
    for r in cur.fetchall():
        print(r)
    cur.close(); conn.close()

# ---------- SEAT ----------
def add_seat():
    view_studios()
    sid = input_int("Studio id for seat: ")
    code = input("Seat code (A1,B3..): ")
    conn = get_db(); cur = conn.cursor()
    cur.execute("INSERT INTO seat (id_studio, seat_code) VALUES (%s,%s)", (sid, code))
    conn.commit(); print("Inserted seat id:", cur.lastrowid)
    cur.close(); conn.close()

def view_seats_by_schedule():
    view_schedules()
    sched = input_int("Schedule id: ")
    if not sched: print("Invalid"); return
    conn = get_db(); cur = conn.cursor()
    cur.execute("SELECT id_studio FROM schedule WHERE id_schedule=%s", (sched,))
    r = cur.fetchone()
    if not r:
        print("Schedule not found"); cur.close(); conn.close(); return
    studio_id = r[0]
    cur.execute("SELECT id_seat, seat_code FROM seat WHERE id_studio=%s", (studio_id,))
    for s in cur.fetchall():
        print(s)
    cur.close(); conn.close()

# ---------- PAYMENT METHOD ----------
def add_payment_method():
    name = input("Payment method name: ")
    conn = get_db(); cur = conn.cursor()
    cur.execute("INSERT INTO payment_method (method_name) VALUES (%s)", (name,))
    conn.commit(); print("Inserted method id:", cur.lastrowid)
    cur.close(); conn.close()

def view_payment_methods():
    conn = get_db(); cur = conn.cursor()
    cur.execute("SELECT id_method, method_name FROM payment_method")
    for r in cur.fetchall(): print(r)
    cur.close(); conn.close()

# ---------- TICKET (booking) ----------
def create_ticket_booking():
    # 1) choose customer
    view_customers()
    cid = input_int("Choose customer id: ")
    # 2) choose schedule
    view_schedules()
    sid = input_int("Choose schedule id: ")
    if not cid or not sid:
        print("Missing customer or schedule"); return

    # 3) show seats for that schedule's studio
    conn = get_db(); cur = conn.cursor()
    cur.execute("SELECT id_studio, price FROM schedule WHERE id_schedule=%s", (sid,))
    row = cur.fetchone()
    if not row:
        print("Schedule not found"); cur.close(); conn.close(); return
    studio_id, price = row
    cur.execute("SELECT id_seat, seat_code FROM seat WHERE id_studio=%s", (studio_id,))
    seats = cur.fetchall()
    print("\nAvailable seats (id, code):")
    for s in seats: print(s)

    # 4) choose seat ids (comma separated)
    seat_input = input("Enter seat ids comma separated (e.g. 1,2): ")
    seat_ids = [s.strip() for s in seat_input.split(",") if s.strip().isdigit()]
    if not seat_ids:
        print("No seats chosen"); cur.close(); conn.close(); return
    seat_ids = [int(x) for x in seat_ids]

    # 5) choose payment method
    view_payment_methods()
    mid = input_int("Choose payment method id: ")
    if not mid: print("Invalid payment method"); cur.close(); conn.close(); return

    # 6) insert ticket + detail_ticket
    total = price * len(seat_ids)
    cur.execute("INSERT INTO ticket (id_customer, id_schedule, id_method, total_payment) VALUES (%s,%s,%s,%s)",
                (cid, sid, mid, total))
    ticket_id = cur.lastrowid
    for seat_id in seat_ids:
        cur.execute("INSERT INTO detail_ticket (id_ticket, id_seat, unit_price, id_schedule) VALUES (%s,%s,%s,%s)",
                    (ticket_id, seat_id, price, sid))
    conn.commit()
    print("Booking success, ticket id:", ticket_id)
    cur.close(); conn.close()

def view_tickets():
    conn = get_db(); cur = conn.cursor()
    sql = """
      SELECT t.id_ticket, c.customer_name, m.title, sc.date_time, t.total_payment
      FROM ticket t
      JOIN customer c ON t.id_customer = c.id_customer
      JOIN schedule sc ON t.id_schedule = sc.id_schedule
      JOIN movie m ON sc.id_movie = m.id_movie
    """
    cur.execute(sql)
    for r in cur.fetchall():
        print(r)
    cur.close(); conn.close()

# ---------- MENUS ----------
def customer_menu():
    while True:
        print("\n--- CUSTOMER MENU ---")
        print("1. Add customer")
        print("2. View all customers")
        print("3. Update customer")
        print("4. Delete customer")
        print("5. Back")
        ch = input("Choose (1-5): ")
        if ch == "1": add_customer()
        elif ch == "2": view_customers()
        elif ch == "3": update_customer()
        elif ch == "4": delete_customer()
        elif ch == "5": break
        else: print("Invalid")

def movie_menu():
    while True:
        print("\n--- MOVIE MENU ---")
        print("1. Add movie")
        print("2. View movies")
        print("3. Update movie")
        print("4. Delete movie")
        print("5. Back")
        ch = input("Choose (1-5): ")
        if ch == "1": add_movie()
        elif ch == "2": view_movies()
        elif ch == "3": update_movie()
        elif ch == "4": delete_movie()
        elif ch == "5": break
        else: print("Invalid")

def mall_menu():
    while True:
        print("\n--- MALL MENU ---")
        print("1. Add mall")
        print("2. View malls")
        print("3. Back")
        ch = input("Choose (1-3): ")
        if ch == "1": add_mall()
        elif ch == "2": view_malls()
        elif ch == "3": break
        else: print("Invalid")

def studio_menu():
    while True:
        print("\n--- STUDIO MENU ---")
        print("1. Add studio")
        print("2. View studios")
        print("3. Back")
        ch = input("Choose (1-3): ")
        if ch == "1": add_studio()
        elif ch == "2": view_studios()
        elif ch == "3": break
        else: print("Invalid")

def schedule_menu():
    while True:
        print("\n--- SCHEDULE MENU ---")
        print("1. Add schedule")
        print("2. View schedules")
        print("3. Back")
        ch = input("Choose (1-3): ")
        if ch == "1": add_schedule()
        elif ch == "2": view_schedules()
        elif ch == "3": break
        else: print("Invalid")

def seat_menu():
    while True:
        print("\n--- SEAT MENU ---")
        print("1. Add seat")
        print("2. View seats by schedule")
        print("3. Back")
        ch = input("Choose (1-3): ")
        if ch == "1": add_seat()
        elif ch == "2": view_seats_by_schedule()
        elif ch == "3": break
        else: print("Invalid")

def payment_menu():
    while True:
        print("\n--- PAYMENT METHOD MENU ---")
        print("1. Add method")
        print("2. View methods")
        print("3. Back")
        ch = input("Choose (1-3): ")
        if ch == "1": add_payment_method()
        elif ch == "2": view_payment_methods()
        elif ch == "3": break
        else: print("Invalid")

def ticket_menu():
    while True:
        print("\n--- TICKET MENU ---")
        print("1. Create booking")
        print("2. View tickets")
        print("3. Back")
        ch = input("Choose (1-3): ")
        if ch == "1": create_ticket_booking()
        elif ch == "2": view_tickets()
        elif ch == "3": break
        else: print("Invalid")

# ---------- MAIN ----------
def main_menu():
    while True:
        print("\n=== MAIN MENU ===")
        print("1. Customer")
        print("2. Movie")
        print("3. Mall")
        print("4. Studio")
        print("5. Schedule")
        print("6. Seat")
        print("7. Payment Method")
        print("8. Ticket")
        print("9. Exit")
        ch = input("Choose (1-9): ")
        if ch == "1": customer_menu()
        elif ch == "2": movie_menu()
        elif ch == "3": mall_menu()
        elif ch == "4": studio_menu()
        elif ch == "5": schedule_menu()
        elif ch == "6": seat_menu()
        elif ch == "7": payment_menu()
        elif ch == "8": ticket_menu()
        elif ch == "9":
            print("Bye"); break
        else:
            print("Invalid")

if __name__ == "__main__":
    main_menu()
