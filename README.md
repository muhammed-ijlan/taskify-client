
## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/muhammed-ijlan/taskify-client.git
cd realtime-app
````

### 2️⃣ Install Dependencies

* **Frontend**

```bash
npm install
```

## 📦 Use Environment Variables

* **VITE_APP_API_URI:** your-uri


---

## ▶️ Run the App

* Start **Frontend**

```bash
cd frontend
npm run dev
```

Frontend runs by default on **[http://localhost:5173](http://localhost:5173)**

---

## 🔌 Realtime Features

* Establishes **socket connection** between client and server
* Logs client connect/disconnect events
* Emits events from server → updates UI instantly in React

---


## 📦 Tech Stack

* **Frontend:** React (Vite), Socket.IO Client
* **Backend:** Node.js, Express, Socket.IO
* **Realtime Transport:** WebSockets

---

## 📌 Notes

* Ensure **CORS is properly configured** in the backend:


## 📝 License

This project is licensed under the **MIT License**.

