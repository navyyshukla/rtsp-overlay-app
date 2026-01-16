from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId
import os

app = Flask(__name__)
CORS(app)  # Enable Cross-Origin Resource Sharing for React

# --- CONFIGURATION ---
# REPLACE THE STRING BELOW WITH YOUR ACTUAL MONGODB CONNECTION STRING
# Example: "mongodb+srv://user:password@cluster.mongodb.net/..."
MONGO_URI = "mongodb+srv://naivedya_shukla:naivedya1401@cluster0.fmeadur.mongodb.net/?appName=Cluster0"

client = MongoClient(MONGO_URI)
db = client['rtsp_db']
overlays_collection = db['overlays']

# --- ROUTES ---

@app.route('/', methods=['GET'])
def home():
    return "RTSP Overlay Backend is Running!"

# 1. READ ALL OVERLAYS [cite: 30]
@app.route('/overlays', methods=['GET'])
def get_overlays():
    overlays = []
    for doc in overlays_collection.find():
        doc['_id'] = str(doc['_id']) # Convert ObjectId to string
        overlays.append(doc)
    return jsonify(overlays)

# 2. CREATE OVERLAY [cite: 29]
@app.route('/overlays', methods=['POST'])
def create_overlay():
    data = request.json
    # Validate required fields based on assignment [cite: 23]
    new_overlay = {
        "content": data.get("content", "New Overlay"),
        "type": data.get("type", "text"), # text or image [cite: 27]
        "position": data.get("position", {"x": 0, "y": 0}), # x, y [cite: 24]
        "size": data.get("size", {"width": 100, "height": 50}), # width, height [cite: 25]
        "styles": data.get("styles", {}) # Extra styling
    }
    result = overlays_collection.insert_one(new_overlay)
    return jsonify({"message": "Created", "id": str(result.inserted_id)}), 201

# 3. UPDATE OVERLAY [cite: 31]
@app.route('/overlays/<id>', methods=['PUT'])
def update_overlay(id):
    data = request.json
    try:
        overlays_collection.update_one(
            {"_id": ObjectId(id)},
            {"$set": data}
        )
        return jsonify({"message": "Updated successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 400

# 4. DELETE OVERLAY [cite: 32]
@app.route('/overlays/<id>', methods=['DELETE'])
def delete_overlay(id):
    try:
        overlays_collection.delete_one({"_id": ObjectId(id)})
        return jsonify({"message": "Deleted successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)