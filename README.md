# 🍽️ DigiDish – Full‑Stack Restaurant Platform

DigiDish is a modern, digital‑first restaurant web application built with a **Flask backend** (Python) and a **vanilla JavaScript frontend**. It uses **local JSON files** as a lightweight database, making it ideal for small‑scale deployments and learning full‑stack development.

**Live Demo:** *Not hosted – run locally on port 2000.*

---

## ✨ Features

- **Dynamic Menu** – Loads from `menu.json` and renders cards with images.
- **Real‑time Cart** – Add/remove items, update quantities, see total price.
- **Review System** – Submit and view customer reviews (stored in `reviews.json`).
- **Checkout** – Clears the cart with a confirmation message.
- **Persistent Data** – All changes are saved to JSON files on the server.
- **Clean UI** – Responsive, warm design with hover effects.

---

## 🛠️ Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript     |
| **Backend**  | Python 3 + Flask                    |
| **Database** | JSON files (file‑based storage)     |
| **CORS**     | Flask‑CORS for cross‑origin support |

---

## 📁 Project Structure
DigiDish/
│
├── app.py # Main Flask application
├── requirements.txt # Python dependencies
├── data/ # JSON "database" files
│ ├── menu.json # Menu items (id, name, price, description, image)
│ ├── reviews.json # Customer reviews (name, text, rating, date)
│ └── cart.json # Current cart (item id, name, price, quantity)
└── static/ # Frontend assets (served at /static/)
├── index.html # Main page
├── style.css # All styles
├── script.js # All frontend logic (API calls, rendering)
└── images/ # Menu item images
├── misalpav.jpg
├── vada.jpg
└── ...

text

---

## 🚀 Getting Started

### Prerequisites

- Python 3.8+ installed on your system.
- `pip` (Python package manager).

### Installation

1. **Clone or download** this repository.

2. **Navigate to the project folder** and create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   venv\Scripts\activate      # Windows
   source venv/bin/activate   # Linux/Mac
Install dependencies:

bash
pip install -r requirements.txt
Ensure the data/ and static/images/ folders exist with the required files (see structure above).

Run the Flask server:

bash
python app.py
Open your browser and go to:
http://localhost:2000

ℹ️ The server runs on port 2000 by default. You can change it in app.py (last line).

📡 API Endpoints
All endpoints are prefixed with /api.

Method	Endpoint	Description
GET	/api/menu	Returns the full menu (JSON array).
GET	/api/reviews	Returns all reviews (sorted newest first).
POST	/api/reviews	Adds a new review. Body: {name, text, rating}
GET	/api/cart	Returns current cart items.
POST	/api/cart	Adds an item to cart. Body: {id}
PUT	/api/cart/<id>	Updates quantity of an item. Body: {quantity}
DELETE	/api/cart/<id>	Removes an item from cart.
POST	/api/cart/checkout	Clears the cart (simulates order placement).
💾 Data Persistence
All data is stored in plain JSON files inside the data/ folder:

menu.json – Read‑only (manual updates only).

reviews.json – New reviews are appended via API.

cart.json – Updated on every cart operation.

The server reads/writes these files on each request – no external database required.

🧪 Testing
You can test the API endpoints using Postman, curl, or your browser’s dev tools.

Example curl to add a review:

bash
curl -X POST http://localhost:2000/api/reviews \
  -H "Content-Type: application/json" \
  -d '{"name":"John","text":"Amazing food!","rating":5}'
🐛 Troubleshooting
CSS not loading?
Make sure the link in index.html is /static/style.css (not style.css).
Check that style.css is inside the static/ folder.

Images not showing?
Confirm images are in static/images/ and the image field in menu.json matches the filename.

Cart not updating?
Check the browser console for network errors – ensure Flask is running and CORS is enabled.

Port already in use?
Change the port in app.py (last line) to another number (e.g., port=5001).

📌 Future Enhancements
Add user authentication (per‑user carts).

Switch to a real database (SQLite / PostgreSQL).

Implement order history and payment gateway.

Admin panel for managing menu items.

🙏 Acknowledgements
Built as a learning project to transition from frontend to full‑stack development.
Special thanks to the Flask and JavaScript communities.

📄 License
This project is open‑source and available under the MIT License.

Happy coding!
– Affan Adil