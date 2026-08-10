from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)


# MySQL connection
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="YOUR_MYSQL_PASSWORD",
    database="noteapp"
)

print("MySQL connected successfully")


# CREATE
@app.route("/add", methods=["POST"])
def add_note():

    data = request.json
    title = data["title"]

    cursor = db.cursor()

    query = "INSERT INTO notes (title) VALUES (%s)"

    cursor.execute(query, (title,))
    db.commit()

    cursor.close()

    return jsonify({
        "message": "Note added successfully"
    })


# READ
@app.route("/notes", methods=["GET"])
def get_notes():

    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM notes")

    notes = cursor.fetchall()

    cursor.close()

    return jsonify(notes)


# UPDATE
@app.route("/update/<int:id>", methods=["PUT"])
def update_note(id):

    data = request.json
    title = data["title"]

    cursor = db.cursor()

    query = "UPDATE notes SET title = %s WHERE id = %s"

    cursor.execute(query, (title, id))
    db.commit()

    cursor.close()

    return jsonify({
        "message": "Note updated successfully"
    })


# DELETE
@app.route("/delete/<int:id>", methods=["DELETE"])
def delete_note(id):

    cursor = db.cursor()

    query = "DELETE FROM notes WHERE id = %s"

    cursor.execute(query, (id,))
    db.commit()

    cursor.close()

    return jsonify({
        "message": "Note deleted successfully"
    })


# Start Flask server
app.run(port=5000, debug=True)