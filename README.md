# 📖 Book of Mormon – Verse Finder

A simple web application that lets you search for verses from the **Book of Mormon** by keyword, or get a random verse.  
Built with **Firebase Hosting** + **Firebase Cloud Functions**.

---

## 🚀 Features
- 🔎 Search verses by topic (e.g., *faith*, *joy*, *service*, *charity*, *repentance*)
- 🎲 Get a random verse
- 📱 Mobile-friendly, responsive design
- ☁️ Backend served via Firebase Functions

---

## 📂 Project Structure
verse-finder/ # Project root
├── functions/ # Backend - Firebase Cloud Functions
│ ├── index.js # Function entry point
│ ├── package.json # Backend dependencies
│ └── node_modules/ # (ignored)
│
├── public/ # Frontend - static assets served by Firebase Hosting
│ ├── index.html # Main app page
│ ├── style.css # Styling
│ ├── app.js # Client-side JS (calls backend)
│ └── assets/ # (optional: images, icons, etc.)
│
├── .gitignore # Git ignore rules
├── firebase.json # Firebase hosting & functions config
├── .firebaserc # Firebase project alias
└── README.md # This file

## 🧑‍💻 Running Locally

1. **Clone the repo**
   ```bash
   git clone https://github.com/YOUR-USERNAME/verse-finder.git
   cd verse-finder

2. Install Firebase CLI

npm install -g firebase-tools

3. Install dependencies

cd functions
npm install
cd ..

4. Start emulators

firebase emulators:start

5. Open the app at http://localhost:5000/

🌍 Deployment
To deploy both Hosting and Functions to Firebase:

firebase deploy



