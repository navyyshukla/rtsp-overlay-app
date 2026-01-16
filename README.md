# RTSP Video Overlay App

A full-stack application that plays RTSP/HLS livestreams and allows users to create, position, resize, and delete custom text and image overlays in real time. All overlay configurations are persisted using MongoDB.

![Status](https://img.shields.io/badge/Status-Completed-success)
![Stack](https://img.shields.io/badge/Stack-MERN%20%2B%20Python-blue)

---

## Features

- **Live Streaming:** HLS playback support for RTSP-compatible streams.
- **Interactive Overlays:** Drag-and-drop positioning, resizing, and styling using `react-rnd`.
- **Studio Mode:** Full-window playback while maintaining overlay interactivity.
- **Persistence:** Overlay position, size, and style stored in MongoDB.
- **RESTful CRUD APIs:** Create, read, update, and delete overlays.

---

## Tech Stack

- **Frontend:** React (Vite), Axios, React-RND, HLS.js
- **Backend:** Python Flask
- **Database:** MongoDB
- **Styling:** CSS3 (Glassmorphism and Neon Effects)

---

## Setup Instructions

### 1. Backend Setup (Flask)

**Prerequisite:** Ensure MongoDB is running locally.

```bash
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv

# Activate environment
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run server
python app.py
````

Server runs on: `http://127.0.0.1:5000`

---

### 2. Frontend Setup (React)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Client runs on: `http://localhost:5173`

---

## API Documentation

### Get All Overlays

**GET** `/overlays`
Fetches all saved overlays.

---

### Create Overlay

**POST** `/overlays`

```json
{
  "content": "CAM 01",
  "type": "text",
  "position": { "x": 50, "y": 50 },
  "size": { "width": 200, "height": 100 }
}
```

---

### Update Overlay

**PUT** `/overlays/<id>`
Updates overlay position, size, or style.

---

### Delete Overlay

**DELETE** `/overlays/<id>`
Removes an overlay from the database.

---

## Usage Guide

* **Load Stream:** Paste a `.m3u8` stream URL and click **Load Stream**.
* **Add Overlay:** Enter text or image URL and click **Add Widget**.
* **Edit Overlay:** Click to select, drag to move, and resize using corner handles.
* **Controls:** Use floating controls to change color or delete overlays.
* **Studio Mode:** Toggle full-window playback using the maximize button.

---

## Notes

* RTSP streams must be converted to HLS (`.m3u8`) before playback.
* Authentication and multi-user support are not implemented.
* Optimized for desktop usage.

---

```
```
## 🎥 Project Demo
> **Watch the full walkthrough video here:** > [**▶️ Click to Watch Demo (Google Drive)**](https://drive.google.com/drive/folders/10LfM8WuDCtFLakIB5EjgLOhhfMhukihg?usp=drive_link)

---