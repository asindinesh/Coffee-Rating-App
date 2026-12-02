# ☕ Coffee Rating Application

A full-stack web application that allows users to vote for their favourite coffee. Each vote is processed through a Python Flask backend and permanently stored in an SQLite database.

## 🚀 Features

- Display a list of coffee items.
- Vote for your favourite coffee.
- Real-time vote count updates.
- Persistent vote storage using SQLite.
- Total vote counter.
- Automatic popular coffee ranking.
- Responsive user interface.

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3

**Backend**
- Python
- Flask
- Flask-CORS

**Database**
- SQLite

## 📁 Project Structure

```text
Coffee-Rating-App/
├── backend/
│   ├── app.py
│   ├── database.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Coffee-Rating-App
```

### 2. Setup Backend

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment.

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the Flask server:

```bash
python app.py
```

Backend runs at:

`http://127.0.0.1:5000`

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check backend status |
| GET | `/api/coffees` | Retrieve all coffee items |
| POST | `/api/vote/<id>` | Increase coffee vote count |

## 🗄️ Database

SQLite stores the coffee information and vote counts.

The database is initialized automatically when the Flask application starts. Initial coffee records are inserted if the table is empty.

## 🎯 Learning Outcomes

- Understanding React components and state management.
- Building REST APIs using Flask.
- Integrating frontend and backend.
- Performing database update operations.
- Handling HTTP GET and POST requests.
- Working with SQLite database persistence.

## 👨‍💻 Author

Asin Dinesh

GitHub: https://github.com/asindinesh

Developed as a Full Stack Development practice project.

---

⭐ If you find this project useful, consider giving it a star!
