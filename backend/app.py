from flask import Flask, request, jsonify
from flask_cors import CORS
from db import get_connection

app = Flask(__name__)
CORS(app)   # agar React bisa akses backend

@app.get("/")
def home():
    return "backend is running!"

# GET all customers
@app.get("/api/customers")
def get_customers():
    conn = get_connection()
    cur = conn.cursor(dictionary=True)
    cur.execute("SELECT * FROM customer")
    rows = cur.fetchall()
    cur.close()
    conn.close()
    return jsonify(rows)

# CREATE customer
@app.post("/api/customers")
def create_customer():
    data = request.json
    conn = get_connection()
    cur = conn.cursor()
    sql = """
        INSERT INTO customer (id_customer, customer_name, email)
        VALUES (%s, %s, %s)
    """
    cur.execute(sql, (
        data["id_customer"],
        data["customer_name"],
        data["email"]
    ))
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"message": "Customer created!"})

if __name__ == "__main__":
    app.run(port=5000, debug=True)

# backend/app.py  (add these imports at top if not present)
from flask import Flask, request, jsonify
from flask_cors import CORS
from db import get_connection
import time

app = Flask(__name__)
CORS(app)

# -------------------------
# Read endpoints (simple)
# -------------------------
@app.get("/api/movies")
def get_movies():
    conn = get_connection()
    cur = conn.cursor(dictionary=True)
    cur.execute("SELECT id_movie AS id, title FROM movie")
    rows = cur.fetchall()
    cur.close(); conn.close()
    return jsonify(rows)

@app.get("/api/malls")
def get_malls():
    conn = get_connection()
    cur = conn.cursor(dictionary=True)
    cur.execute("SELECT id_mall AS id, mall_name AS name FROM mall")
    rows = cur.fetchall()
    cur.close(); conn.close()
    return jsonify(rows)

# schedules filtered by movie and/or mall (optional query params)
@app.get("/api/schedules")
def get_schedules():
    movie = request.args.get("movie")   # movie id
    mall = request.args.get("mall")     # mall id
    sql = """
      SELECT s.id_schedule AS id, s.id_movie, s.id_studio, s.date_time, s.price,
             st.studio_name, st.id_mall
      FROM schedule s
      JOIN studio st ON s.id_studio = st.id_studio
      WHERE 1=1
    """
    params = []
    if movie:
        sql += " AND s.id_movie = %s"
        params.append(movie)
    if mall:
        # join already gives studio->mall, filter by mall id
        sql += " AND st.id_mall = %s"
        params.append(mall)
    conn = get_connection()
    cur = conn.cursor(dictionary=True)
    cur.execute(sql, params)
    rows = cur.fetchall()
    cur.close(); conn.close()
    return jsonify(rows)

@app.get("/api/seats")
def get_seats():
    # return seats for a given studio or schedule
    schedule = request.args.get("schedule")
    if not schedule:
        return jsonify({"error":"schedule param required"}), 400
    # find studio for schedule
    conn = get_connection()
    cur = conn.cursor(dictionary=True)
    cur.execute("SELECT id_studio FROM schedule WHERE id_schedule = %s", (schedule,))
    row = cur.fetchone()
    if not row:
        cur.close(); conn.close()
        return jsonify([])  # no schedule
    studio_id = row["id_studio"]
    cur.execute("SELECT id_seat AS id, seat_code AS code FROM seat WHERE id_studio = %s", (studio_id,))
    seats = cur.fetchall()
    cur.close(); conn.close()
    return jsonify(seats)

@app.post("/api/tickets")
def create_ticket_with_seats():
    """
    Expected JSON body:
    {
      "customer_id": 1,
      "schedule_id": 5,
      "method_id": 1,
      "seats": [
         {"id_seat": 3, "unit_price": 55000},
         {"id_seat": 4, "unit_price": 55000}
      ]
    }
    Returns: { "ticket_id": 1007, "message": "ok" }
    """
    data = request.json
    customer_id = data.get("customer_id")
    schedule_id = data.get("schedule_id")
    method_id = data.get("method_id")
    seats = data.get("seats", [])

    if not (customer_id and schedule_id and method_id and seats):
        return jsonify({"error":"missing fields"}), 400

    conn = get_connection()
    cur = conn.cursor()
    try:
        conn.start_transaction()
        # generate ticket id (use auto-increment if your ticket table has it; example below uses timestamp fallback)
        # If your ticket.id_ticket is AUTO_INCREMENT, just INSERT without id_ticket and get lastrowid
        cur.execute("INSERT INTO ticket (id_customer, id_schedule, id_method) VALUES (%s,%s,%s)",
                    (customer_id, schedule_id, method_id))
        ticket_id = cur.lastrowid  # requires id_ticket to be AUTO_INCREMENT

        # if your schema hasn't got AUTO_INCREMENT, use timestamp-based id:
        # ticket_id = int(time.time())
        # cur.execute("INSERT INTO ticket (id_ticket, id_customer, id_schedule, id_method) VALUES (%s,%s,%s,%s)",
        #             (ticket_id, customer_id, schedule_id, method_id))

        # insert detail_ticket rows
        for seat in seats:
            id_seat = seat["id_seat"]
            unit_price = seat["unit_price"]
            cur.execute("""
                INSERT INTO detail_ticket (id_ticket, id_seat, id_schedule, unit_price)
                VALUES (%s,%s,%s,%s)
            """, (ticket_id, id_seat, schedule_id, unit_price))

        conn.commit()
        return jsonify({"ticket_id": ticket_id, "message":"created"}), 201
    except Exception as e:
        conn.rollback()
        return jsonify({"error": str(e)}), 500
    finally:
        cur.close(); conn.close()
