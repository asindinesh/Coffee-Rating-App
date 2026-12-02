
from flask import Flask, jsonify
from flask_cors import CORS
import sqlite3

from database import initialize_database, get_connection

app = Flask(__name__)
CORS(app)

# Initialize database
initialize_database()


# Home route
@app.route("/")
def home():
    return jsonify({
        "message": "Coffee Rating Application API is running!"
    })


# Get all coffee items
@app.route("/api/coffees", methods=["GET"])
def get_coffees():

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("SELECT * FROM coffees")

    coffees = cursor.fetchall()

    connection.close()

    coffee_list = []

    for coffee in coffees:
        coffee_list.append({
            "id": coffee[0],
            "name": coffee[1],
            "votes": coffee[2]
        })

    return jsonify(coffee_list)


# Vote for a coffee
@app.route("/api/vote/<int:coffee_id>", methods=["POST"])
def vote_coffee(coffee_id):

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute(
        "UPDATE coffees SET votes = votes + 1 WHERE id = ?",
        (coffee_id,)
    )

    if cursor.rowcount == 0:
        connection.close()
        return jsonify({
            "error": "Coffee item not found"
        }), 404

    connection.commit()

    cursor.execute(
        "SELECT votes FROM coffees WHERE id = ?",
        (coffee_id,)
    )

    updated_votes = cursor.fetchone()[0]

    connection.close()

    return jsonify({
        "message": "Vote recorded successfully!",
        "coffee_id": coffee_id,
        "votes": updated_votes
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
