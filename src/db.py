# src/db.py
import mysql.connector
from mysql.connector import Error
import os

DB_CONFIG = {
    "host": "localhost",
    "user": "root",
    "password": "Lolo99887",
    "database": "cinema_db",
    "port": 3308
}

def get_connection():
    try:
        conn = mysql.connector.connect(**DB_CONFIG)
        return conn
    except Error as e:
        print("DB connection error:", e)
        raise
