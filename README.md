# Temple Management Web Application

A full-stack web application for managing temple operations, featuring an AI chatbot, online donations, booking system, and social media integration.

## Project Structure

```
Dasauti_mandir/
├── frontend/               # React + Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── hooks/          # Custom hooks
│   │   ├── context/        # Context API
│   │   ├── assets/         # Images, fonts
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   │   └── gallery/        # 📸 Local temple photos (add here!)
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
│
├── backend/                # Node.js + Express backend
│   ├── routes/             # API endpoints
│   ├── controllers/        # Business logic
│   ├── models/             # MongoDB schemas
│   ├── middleware/         # Auth, validation
│   ├── config/             # Database config
│   ├── utils/              # Helper functions
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── LOCAL_GALLERY_SETUP.md  # 📸 How to add temple photos
└── README.md
```

## Quick Start

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
# Visit http://localhost:5173
```

### Backend Setup
```bash
cd backend
npm install
npm run dev
# Server runs on http://localhost:5000
```

## 📸 Adding Temple Photos (Local)

The gallery uses **local images** stored in the frontend.

### Step 1: Prepare Images
- Get 9 temple photos
- Resize to ~1920x1080
- Save as JPG

### Step 2: Add to Folder
Place in: `frontend/public/gallery/`

Required filenames:
- `01-entrance.jpg`
- `02-prayer-hall.jpg`
- `03-aarti.jpg`
- `04-festival.jpg`
- `05-deity.jpg`
- `06-community.jpg`
- `07-courtyard.jpg`
- `08-night-view.jpg`
- `09-donation-hall.jpg`

### Step 3: Reload
Refresh browser - gallery auto-updates!

👉 **Full guide:** [LOCAL_GALLERY_SETUP.md](LOCAL_GALLERY_SETUP.md)

## Environment Variables

See `.env.example` in both frontend and backend directories for required configuration.

## Features

- 📱 Responsive design with Tailwind CSS
- 🤖 AI-powered chatbot using OpenAI
- 💳 Payment integration with Razorpay
- 📸 Image management with Cloudinary
- 📱 Social media integration (Facebook, Instagram, Twitter)
- 👥 User authentication and authorization
- 📝 Admin dashboard for content management

## Tech Stack

- **Frontend:** React 18, Vite, React Router, Tailwind CSS
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Authentication:** JWT
- **External APIs:** OpenAI, Razorpay, Cloudinary, Meta Graph, Twitter API

---

**Created:** April 16, 2026
