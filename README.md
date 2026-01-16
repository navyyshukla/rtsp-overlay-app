````markdown
# 📹 RTSP Video Overlay App

A Full Stack application that plays RTSP/HLS livestreams and allows users to create, position, resize, and delete custom text and image overlays in real-time. Settings are persisted to a MongoDB database.

![Status](https://img.shields.io/badge/Status-Completed-success)
![Stack](https://img.shields.io/badge/Stack-MERN%20%2B%20Python-blue)

## 🚀 Features
- **Live Streaming:** HLS playback support for RTSP-compatible streams.
- **Interactive Overlays:** Drag-and-drop, resize, and styling (color/font) using `react-rnd`.
- **Maximized Studio Mode:** Custom full-window mode that maintains overlay interactivity on top of the video.
- **Persistence:** All overlay positions and settings are saved to MongoDB.
- **CRUD Operations:** Create, Read, Update, and Delete overlays via REST API.

## 🛠️ Tech Stack
- **Frontend:** React (Vite), Axios, React-RND (Draggable/Resizable), HLS.js
- **Backend:** Python Flask
- **Database:** MongoDB
- **Styling:** CSS3 (Glassmorphism & Neon Effects)

---

## ⚙️ Setup Instructions

### 1. Backend Setup (Python Flask)
Prerequisite: Ensure MongoDB is running locally.

```bash
cd backend
# Create virtual environment (optional but recommended)
python -m venv venv
# Activate venv (Windows: venv\Scripts\activate | Mac: source venv/bin/activate)

# Install Dependencies
pip install flask flask-cors pymongo

# Run Server
python app.py
````

Server runs on: [http://127.0.0.1:5000](http://127.0.0.1:5000)

### 2. Frontend Setup (React)

```bash
cd frontend
# Install Dependencies
npm install

# Run Client
npm run dev
```

Client runs on: [http://localhost:5173](http://localhost:5173)

---

## 📡 API Documentation

### 1. Get All Overlays

**Endpoint:** `GET /overlays`
**Description:** Fetches all saved overlays.

### 2. Create Overlay

**Endpoint:** `POST /overlays`

**Body:**

```json
{
  "content": "CAM 01",
  "type": "text",
  "position": { "x": 50, "y": 50 },
  "size": { "width": 200, "height": 100 }
}
```

### 3. Update Overlay

**Endpoint:** `PUT /overlays/<id>`
**Description:** Updates position, size, or style index.

### 4. Delete Overlay

**Endpoint:** `DELETE /overlays/<id>`
**Description:** Removes the widget from the database.

---

## 🎥 Usage Guide

* **Load Stream:** Paste an `.m3u8` link (e.g., DW News or NASA TV) and click **Load Stream**.
* **Add Widget:** Type text or an image URL and click **+ Add Widget**.
* **Edit:** Click a widget to select it. Use the corner handles to resize. Drag to move.
* **Context Menu:** When selected, use the floating controls to change color or delete.
* **Fullscreen:** Use the **Maximize Player** button in the sidebar to enter studio mode.

---

## Step 4: Create Requirements (Backend)

To make it easy for others to run your code, freeze your Python dependencies.

1. Open your **backend** terminal.
2. Run:

   ```bash
   pip freeze > requirements.txt
   ```
3. Ensure `requirements.txt` is present inside the `backend` folder.

---

## Step 5: Push to GitHub

Run these commands from your **project root directory**:

1. **Initialize Git**

   ```bash
   git init
   ```

2. **Add All Files**

   ```bash
   git add .
   ```

3. **Commit**

   ```bash
   git commit -m "Initial submission: RTSP Overlay App with Flask and React"
   ```

4. **Create GitHub Repository**

   * Go to [https://github.com](https://github.com) → **New Repository**
   * Name it `rtsp-overlay-app`
   * Do **not** initialize with a README
   * Copy the repository URL

5. **Push to GitHub**

   ```bash
   git remote add origin <PASTE_YOUR_LINK_HERE>
   git branch -M main
   git push -u origin main
   ```

```
```
