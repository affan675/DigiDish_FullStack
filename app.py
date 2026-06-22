import os
import json
from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__, static_folder='static', static_url_path='/static')
CORS(app)

# Paths to JSON data files
DATA_DIR = 'data'
MENU_FILE = os.path.join(DATA_DIR, 'menu.json')
REVIEWS_FILE = os.path.join(DATA_DIR, 'reviews.json')
CART_FILE = os.path.join(DATA_DIR, 'cart.json')

# ---------- Helper Functions ----------
def read_json(filepath):
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return None

def write_json(filepath, data):
    with open(filepath, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

# ---------- Routes ----------
@app.route('/')
def serve_index():
    return app.send_static_file('index.html')   # ✅ No type errors

@app.route('/api/menu', methods=['GET'])
def get_menu():
    menu = read_json(MENU_FILE)
    if menu is None:
        return jsonify({'error': 'Menu data not found'}), 404
    return jsonify(menu)

@app.route('/api/reviews', methods=['GET'])
def get_reviews():
    reviews = read_json(REVIEWS_FILE) or []
    reviews.sort(key=lambda x: x.get('date', ''), reverse=True)
    return jsonify(reviews)

@app.route('/api/reviews', methods=['POST'])
def add_review():
    data = request.get_json()
    if not data or 'name' not in data or 'text' not in data or 'rating' not in data:
        return jsonify({'error': 'Missing required fields'}), 400

    new_review = {
        'name': data['name'].strip(),
        'text': data['text'].strip(),
        'rating': int(data['rating']),
        'date': datetime.now().strftime('%Y-%m-%d')
    }

    reviews = read_json(REVIEWS_FILE) or []
    reviews.append(new_review)
    write_json(REVIEWS_FILE, reviews)
    return jsonify({'success': True, 'review': new_review}), 201

@app.route('/api/cart', methods=['GET'])
def get_cart():
    cart = read_json(CART_FILE) or []
    return jsonify(cart)

@app.route('/api/cart', methods=['POST'])
def add_to_cart():
    data = request.get_json()
    if not data or 'id' not in data:
        return jsonify({'error': 'Missing item id'}), 400

    item_id = int(data['id'])
    menu = read_json(MENU_FILE) or []
    item = next((i for i in menu if i['id'] == item_id), None)
    if not item:
        return jsonify({'error': 'Item not found'}), 404

    cart = read_json(CART_FILE) or []
    existing = next((i for i in cart if i['id'] == item_id), None)
    if existing:
        existing['quantity'] += 1
    else:
        cart.append({
            'id': item['id'],
            'name': item['name'],
            'price': item['price'],
            'quantity': 1
        })
    write_json(CART_FILE, cart)
    return jsonify(cart), 200

@app.route('/api/cart/<int:item_id>', methods=['PUT'])
def update_cart_item(item_id):
    data = request.get_json()
    if not data or 'quantity' not in data:
        return jsonify({'error': 'Missing quantity'}), 400

    quantity = int(data['quantity'])
    if quantity < 1:
        return remove_cart_item(item_id)

    cart = read_json(CART_FILE) or []
    for item in cart:
        if item['id'] == item_id:
            item['quantity'] = quantity
            write_json(CART_FILE, cart)
            return jsonify(cart), 200
    return jsonify({'error': 'Item not in cart'}), 404

@app.route('/api/cart/<int:item_id>', methods=['DELETE'])
def remove_cart_item(item_id):
    cart = read_json(CART_FILE) or []
    new_cart = [item for item in cart if item['id'] != item_id]
    write_json(CART_FILE, new_cart)
    return jsonify(new_cart), 200

@app.route('/api/cart/checkout', methods=['POST'])
def checkout():
    cart = read_json(CART_FILE) or []
    if not cart:
        return jsonify({'error': 'Cart is empty'}), 400
    write_json(CART_FILE, [])
    return jsonify({'success': True, 'message': 'Order placed successfully!'}), 200

# ---------- Run the App ----------
if __name__ == '__main__':
    os.makedirs(DATA_DIR, exist_ok=True)
    app.run(debug=True, host='0.0.0.0', port=2000)