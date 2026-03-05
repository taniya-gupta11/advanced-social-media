# Advanced Social Media Platform

A full-stack **Social Media Platform** built using the MERN stack.
This project demonstrates modern web development practices including authentication, real-time communication, file uploads, and deployment-ready architecture.

---

## 🚀 Features

### Authentication

* User registration and login
* JWT-based authentication
* Protected routes

### Posts

* Create posts
* View all posts
* User profile with posts

### Real-Time Features

* Real-time messaging
* Real-time notifications

### Media Upload

* Image and video upload support
* Cloud storage integration

### Security

* Rate limiting
* Input validation
* Secure headers

### Performance

* Lazy loading
* Optimized API calls
* Efficient database queries

---

## 🛠 Tech Stack

### Frontend

* React
* Axios
* React Router

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### Real-time Communication

* Socket.io

### Media Storage

* Cloudinary

---

## 📂 Project Structure

```
advanced-social-media
│
├── backend
│   ├── config
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── controllers
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── context
│   │   └── App.jsx
│
├── tests
├── docker
├── .github/workflows
├── portfolio-website
├── resume
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```
git clone https://github.com/your-username/advanced-social-media.git
cd advanced-social-media
```

---

### 2. Setup Backend

```
cd backend
npm install
```

Create `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

Run backend:

```
npm run dev
```

---

### 3. Setup Frontend

```
cd frontend
npm install
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

---

## 🔌 API Endpoints

### Authentication

```
POST /api/auth/register
POST /api/auth/login
```

### Posts

```
GET /api/posts
POST /api/posts
DELETE /api/posts/:id
```

### Users

```
GET /api/users/profile
```

---

## 🧪 Testing

Run backend tests:

```
npm test
```

---

## 🚀 Deployment

The application can be deployed using:

* Docker
* CI/CD pipelines
* Cloud platforms

---

## 📈 Future Improvements

* Follow/Unfollow users
* Likes and comments
* Stories feature
* Advanced notifications
* Mobile responsiveness

---

## 👩‍💻 Author

Taniya Gupta
BTech (AIML)

---

## 📜 License

This project is open-source and available for educational purposes.
