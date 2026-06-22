# 🍽️ DigiDish — Full-Stack Restaurant Platform

DigiDish is a modern, digital-first restaurant web application built with a **Flask backend** (Python) and a **vanilla JavaScript frontend**. It uses local JSON files as a lightweight datastore, making it ideal for small-scale deployments and learning full-stack development.

**Live Demo:** _Not hosted — run locally on port 2000._

---

## ✨ Features

- **Dynamic Menu** — Loads from `data/menu.json` and renders responsive menu cards with images.
- **Real-time Cart** — Add/remove items, update quantities, and see the total price.
- **Review System** — Submit and view customer reviews (stored in `data/reviews.json`).
- **Checkout** — Clears the cart with a confirmation message (simulates order placement).
- **Persistent Data** — All changes are saved to JSON files on the server.
- **Clean UI** — Responsive design with subtle hover effects.

---

## 🛠️ Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| Frontend     | HTML5, CSS3, Vanilla JavaScript     |
| Backend      | Python 3 + Flask                    |
| Database     | JSON files (file-based storage)     |
| CORS         | flask-cors                          |

---

## 📁 Project Structure

```
DigiDish/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── data/                  # JSON "database" files
│   ├── menu.json          # Menu items (id, name, price, description, image)
│   ├── reviews.json       # Customer reviews (name, text, rating, date)
│   └── cart.json          # Current cart (item id, name, price, quantity)
└── static/                # Frontend assets (served at /static/)
    ├── index.html        # Main page
    ├── style.css         # Styles
    ├── script.js         # Frontend logic (API calls, rendering)
    └── images/           # Menu item images
        ├── misalpav.jpg
        ├── vada.jpg
        └── ...
```

---

## 🚀 Getting Started

### Prerequisites

- Python 3.8+ installed on your system
- `pip` (Python package manager)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/affan675/DigiDish_FullStack.git
cd DigiDish_FullStack
```

2. (Recommended) Create and activate a virtual environment:

```bash
python -m venv venv
# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate
```

3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Ensure the `data/` and `static/images/` folders exist and contain the required files (see project structure).

5. Run the Flask server:

```bash
python app.py
```

Open your browser at: http://localhost:2000

> ℹ️ The server runs on port 2000 by default. You can change the port in `app.py` (last line).

---

## 📡 API Endpoints

All endpoints are prefixed with `/api`.

| Method | Endpoint               | Description                                  |
|--------|------------------------|----------------------------------------------|
| GET    | /api/menu              | Returns the full menu (JSON array)           |
| GET    | /api/reviews           | Returns all reviews (newest first)           |
| POST   | /api/reviews           | Adds a new review. Body: {name, text, rating}|
| GET    | /api/cart              | Returns current cart items                   |
| POST   | /api/cart              | Adds an item to cart. Body: {id}             |
| PUT    | /api/cart/<id>         | Updates quantity of an item. Body: {quantity}|
| DELETE | /api/cart/<id>         | Removes an item from cart                    |
| POST   | /api/cart/checkout     | Clears the cart (simulates order placement)  |

---

## 💾 Data Persistence

All data is stored in plain JSON files inside the `data/` folder and read/written on each request — no external database is required.

- `menu.json` — Read-only (manual updates only)
- `reviews.json` — New reviews are appended via the API
- `cart.json` — Updated on every cart operation

---

## 🧪 Testing

You can test the API endpoints using Postman, curl, or your browser's dev tools.

Example: add a review with curl

```bash
curl -X POST http://localhost:2000/api/reviews \
  -H "Content-Type: application/json" \
  -d '{"name":"John","text":"Amazing food!","rating":5}'
```

---

## 🐛 Troubleshooting

- CSS not loading?
  - Ensure the link in `index.html` is `/static/style.css` (not `style.css`) and `style.css` is inside the `static/` folder.
- Images not showing?
  - Confirm images are in `static/images/` and the `image` field in `menu.json` matches the filename.
- Cart not updating?
  - Check the browser console for network errors — ensure Flask is running and CORS is enabled.
- Port already in use?
  - Change the port in `app.py` (e.g., `port=5001`).

---

## 📌 Future Enhancements

- Add user authentication (per-user carts)
- Switch to a real database (SQLite / PostgreSQL)
- Implement order history and payment gateway
- Admin panel for managing menu items

---

## 🙏 Acknowledgements

Built as a learning project to transition from frontend to full-stack development. Thanks to the Flask and JavaScript communities.

---

## 📄 License

This project is open-source and available under the MIT License.

---

Happy coding!

— Affan Adil
