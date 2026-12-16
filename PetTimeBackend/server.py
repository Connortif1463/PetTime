from flask import Flask, jsonify, request
from flask_cors import CORS

from Pets import PetParent
from Events import Activity, Meal, Med

app = Flask(__name__)
CORS(app)  # allows Vite (localhost:5173) to call localhost:5000

# In-memory store for prototype
house = {
    "caretaker": "Tina",
    "pets": {
        "Lenny": PetParent("Lenny")
    }
}

def serialize_event(e):
    return {
        "type": type(e).__name__,
        "name": e.n,
        "quantity": e.q,
        "unit": e.u,
        "completed": e.c,
        "times": e.ts,
    }

def serialize_pet(pet):
    return {
        "name": pet.name,
        "events": [serialize_event(e) for e in pet.events],
    }

@app.route("/api/state", methods=["GET"])
def get_state():
    pets = [serialize_pet(p) for p in house["pets"].values()]
    latest = None
    if pets and pets[0]["events"]:
        latest = f'{pets[0]["name"]} did something!'
    return jsonify({
        "caretaker": house["caretaker"],
        "pets": pets,
        "notification_count": sum(len(p["events"]) for p in pets),
        "latest_message": latest or "No activity yet",
    })

@app.route("/api/pets", methods=["POST"])
def add_pet():
    data = request.json
    name = data.get("name", "").strip()
    if not name:
        return jsonify({"error": "Name required"}), 400
    if name not in house["pets"]:
        house["pets"][name] = PetParent(name)
    return jsonify(serialize_pet(house["pets"][name])), 201

@app.route("/api/pets/<pet_name>/events", methods=["POST"])
def add_event(pet_name):
    if pet_name not in house["pets"]:
        return jsonify({"error": "Pet not found"}), 404

    data = request.json
    event_type = data.get("type", "Activity")
    label = data.get("label", "")

    if event_type == "Meal":
        ev = Meal(label or "Usual 1")
    elif event_type == "Med":
        ev = Med(label or "Meds")
    else:
        ev = Activity(label or "Walk")

    house["pets"][pet_name].addEvent(ev)
    return jsonify(serialize_event(ev)), 201

if __name__ == "__main__":
    app.run(port=5000, debug=True)