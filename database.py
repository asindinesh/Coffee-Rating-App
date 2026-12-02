
import sqlite3


def get_connection():
    return sqlite3.connect("coffee.db")


def initialize_database():

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS coffees (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            votes INTEGER DEFAULT 0
        )
    """)

    cursor.execute("SELECT COUNT(*) FROM coffees")
    count = cursor.fetchone()[0]

    if count == 0:
        coffee_items = [
            ("Cappuccino", 0),
            ("Espresso", 0),
            ("Latte", 0),
            ("Mocha", 0),
            ("Americano", 0)
        ]

        cursor.executemany(
            "INSERT INTO coffees (name, votes) VALUES (?, ?)",
            coffee_items
        )

    connection.commit()
    connection.close()


if __name__ == "__main__":
    initialize_database()
    print("Coffee database created successfully!")
