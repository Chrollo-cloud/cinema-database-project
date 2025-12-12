# src/dal_customer.py
from db import get_connection
from tabulate import tabulate

def create_customer(id_customer, name, email):
    conn = get_connection()
    cur = conn.cursor()
    try:
        sql = "INSERT INTO customer (id_customer, customer_name, email) VALUES (%s,%s,%s)"
        cur.execute(sql, (id_customer, name, email))
        conn.commit()
    except Exception as e:
        conn.rollback()
        raise
    finally:
        cur.close()
        conn.close()

def get_all_customers():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT id_customer, customer_name, email FROM customer")
    rows = cur.fetchall()
    cur.close()
    conn.close()
    return rows

def print_customers():
    rows = get_all_customers()
    print(tabulate(rows, headers=["ID","Name","Email"], tablefmt="psql"))
