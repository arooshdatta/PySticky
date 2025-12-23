from flask import Flask, render_template, request, jsonify
import json
import os

app = Flask(__name__)
DATA_FILE = 'notes.json'

# Helper function to load notes
def load_notes():
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, 'r') as f:
        return json.load(f)

# Helper function to save notes
def save_notes(notes):
    with open(DATA_FILE, 'w') as f:
        json.dump(notes, f, indent=4)

@app.route('/')
def index():
    return render_template('index.html')

# API to get all notes
@app.route('/api/notes', methods=['GET'])
def get_notes():
    return jsonify(load_notes())

# API to add a note
@app.route('/api/notes', methods=['POST'])
def add_note():
    data = request.json
    content = data.get('content')
    
    if content:
        notes = load_notes()
        notes.append(content) # Simple list of strings
        save_notes(notes)
        return jsonify({"status": "success", "note": content})
    return jsonify({"status": "error"}), 400

# API to delete a note (by index)
@app.route('/api/notes', methods=['DELETE'])
def delete_note():
    data = request.json
    index = data.get('index')
    
    notes = load_notes()
    if 0 <= index < len(notes):
        deleted = notes.pop(index)
        save_notes(notes)
        return jsonify({"status": "success", "deleted": deleted})
    return jsonify({"status": "error"}), 400

if __name__ == '__main__':
    app.run(debug=True)