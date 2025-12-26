# SkillSwap – Peer Skill Exchange Platform
 
 A mobile platform connecting students and professionals to exchange skills for free.

---

##  About the Project
**SkillSwap** is a barter-style platform where users can teach what they know and learn what they don't—without spending a dime. 
- **Problem**: Learning new skills is expensive.
- **Solution**: A community-driven exchange where "I teach you Python, you teach me Guitar."

---

## 📂 Folder Structure

```
skill_swap/
├── client/                 # React Native Expo App
│   ├── app/                # Expo Router Screens
│   ├── src/
│   │   ├── components/     # Reusable UI Components
│   │   ├── redux/          # Redux Slices & Store
│   │   ├── services/       # API Configuration (Axios)
│   │   └── utils/          # Helper Functions
│   └── package.json
│
├── server/                 # Node.js Express API
│   ├── config/             # DB Connection
│   ├── controllers/        # Route Logic
│   ├── middleware/         # Auth Middleware
│   ├── models/             # Mongoose Schemas
│   ├── routes/             # API Endpoints
│   ├── server.js           # Entry PointApp)**
│   └── .env                # Environment Variables
│
└── README.md               # Documentation
```

---

## Running the App

### Prerequisites
- **Node.js** (v14+)
- **MongoDB** (Local or Atlas URI)
- **Expo Go** (App on your phone) or Android/iOS Simulator

### Backend Setup
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   - The `.env` file is pre-configured with a placeholder.
   - **MongoDB Atlas Setup**:
     Set up mongodb atlas cluster and copy the connection string.
   - Update `server/.env`:
     ```env
     MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xv9sd.mongodb.net/skillswap?retryWrites=true&w=majority
     JWT_SECRET=your_jwt_secret_key
     ```
4. Start the server:
   ```bash
   npm run dev
   ```
   *Server runs on `http://localhost:5000`*

### Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. **Important**: Configure API URL
   - Open `src/services/api.js`
   - **Android Emulator**: Use `http://10.0.2.2:5000/api`
   - **iOS Simulator**: Use `http://localhost:5000/api`
   - **Physical Device**: Replace with your PC's Local IP (e.g., `http://192.168.1.5:5000/api`)
4. Start the app:
   ```bash
   npx expo start
   ```
   - Press `a` for Android.
   - Press `i` for iOS.
   - Scan QR code for Physical Device.

---

## 📡 API Documentation

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user & get Token

### Users
- `GET /api/users` - Get all users (except self)
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/profile` - Update skills & bio

### Requests
- `POST /api/requests` - Send a skill swap request
- `GET /api/requests` - Get all sent/received requests
- `PUT /api/requests/:id` - Update status (accept/reject)

### Messages
- `POST /api/messages` - Send a message
- `GET /api/messages/:userId` - Get conversation with a user

---

