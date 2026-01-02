# DanceStudio - Online Dance Learning Platform

A modern, responsive web application for online dance classes with user authentication, role-based access control, video management, and real-time notifications.

## 🎯 Project Overview

DanceStudio is a full-stack web application that allows students to learn dance through video tutorials and enables instructors to manage content and students. The platform features a clean, modern design with separate interfaces for students and instructors, complete with a comprehensive notification system.

## ✨ Features Implemented

### 🔐 Authentication & Authorization
- **JWT-based authentication** with secure token handling
- **Role-based access control** (Student/Instructor/Admin)
- **Cross-browser authentication** with localStorage validation
- **Protected routes** with automatic redirects
- **Session persistence** across browser instances

### 📢 Notification System
- **Real-time notifications** from instructors to students
- **Targeted messaging** (All students, Active subscribers, Skill levels)
- **Cross-browser functionality** with backend storage
- **Notification types** (Announcements, Class updates, New content, Reminders)
- **Persistent notification history** in MongoDB
- **Role-based notification access** (Send vs View permissions)

### 👥 User Management
- **Student registration** with profile management
- **Instructor registration** with credentials verification
- **Admin dashboard** for user oversight
- **Role-based dashboards** tailored by user type
- **Profile settings** and account management
- **Student analytics** and progress tracking

### 🎥 Video & Class Management
- **Video upload system** for instructors (Multer + MongoDB)
- **Class creation and management** with video assignments
- **Video library** with favorites and watch tracking
- **Progress tracking** for student learning
- **File validation** (video formats only)
- **Metadata storage** in database

### 💳 Subscription System
- **Subscription plans** (Monthly $19.99, Yearly $199.99)
- **Access control** for premium content
- **Subscription management** dashboard
- **Plan upgrade prompts** for non-subscribers
- **Ready for payment integration** (Stripe/Razorpay)

### 📊 Analytics & Management
- **Student management** with detailed profiles
- **Analytics dashboard** with key metrics
- **Revenue tracking** and subscription analytics
- **Class scheduling** system
- **Performance monitoring**

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox/Grid
- **JavaScript (ES6+)** - Interactive functionality
- **Responsive Design** - Mobile-first approach

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Multer** for file uploads
- **CORS** for cross-origin requests

```
dance-website/
├── frontend/
│   ├── index.html              # Homepage
│   ├── css/style.css          # Styling
│   ├── js/main.js            # JavaScript
│   └── pages/                # All pages
│       ├── login.html
│       ├── signup.html
│       ├── student-dashboard.html
│       └── admin-dashboard.html
└── backend/
    ├── models/               # Database schemas
    │   ├── User.js
    │   ├── Video.js
    │   ├── Class.js
    │   └── Notification.js
    ├── routes/               # API endpoints
    │   ├── auth.routes.js
    │   ├── admin.routes.js
    │   ├── video.routes.js
    │   └── classes.routes.js
    ├── uploads/videos/       # Video storage
    ├── server.js            # Main server
    ├── .env                 # Environment variables
    └── package.json         # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dance-website
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Create .env file
   echo "PORT=5000
   MONGO_URI=mongodb://localhost:27017/dancestudio
   JWT_SECRET=your_jwt_secret_key_here" > .env
   
   # Start backend
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   # Open index.html in browser or use Live Server
   # Or serve with local server:
   python -m http.server 3000
   ```

4. **Access the application**
   - Frontend: http://localhost:3000 (or file://)
   - Backend API: http://localhost:5000

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Token verification

### Videos
- `GET /api/videos` - All videos (authenticated)
- `POST /api/videos/upload` - Upload video (instructors only)
- `GET /api/videos/:id/stream` - Stream video content

### Classes
- `GET /api/classes` - Get all classes
- `POST /api/classes` - Create new class (instructors)
- `GET /api/classes/:id` - Get class details
- `POST /api/classes/:id/videos` - Add video to class
- `DELETE /api/classes/:id/videos/:videoId` - Remove video from class

### Notifications
- `POST /api/admin/notifications` - Send notification (instructors)
- `GET /api/admin/notifications` - Get notifications (role-based)

### Admin
- `GET /api/admin/students` - Get all students
- `GET /api/admin/students/:id` - Get student details
- `GET /api/admin/analytics` - Get platform analytics

## 🔑 Key Features Breakdown

### 1. Cross-Browser Authentication
```javascript
// Authentication check on page load
window.addEventListener('DOMContentLoaded', function() {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('userRole');
    
    if (!token || userRole !== 'student') {
        window.location.href = '../index.html';
        return;
    }
    
    // Verify token with backend
    fetch('http://localhost:5000/api/auth/verify', {
        headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(response => response.json())
    .then(data => {
        if (!data.success) {
            localStorage.clear();
            window.location.href = 'login.html';
        }
    });
});
```

### 2. Notification System
```javascript
// Send notification (Instructor)
async function sendNotification() {
    const response = await fetch('http://localhost:5000/api/admin/notifications', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
            type: 'announcement',
            subject: 'New Class Available',
            message: 'Check out our latest dance tutorial!',
            target: 'all'
        })
    });
}

// Load notifications (Student)
async function loadNotifications() {
    const response = await fetch('http://localhost:5000/api/admin/notifications', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    displayNotifications(data.notifications);
}
```

### 3. Role-Based Access Control
```javascript
// Middleware for role checking
exports.adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin' && req.user.role !== 'instructor') {
    return res.status(403).json({ message: 'Admin or Instructor access required' });
  }
  next();
};

// Usage in routes
router.post('/notifications', auth, adminOnly, sendNotification);
router.get('/students', auth, adminOnly, getStudents);
```

### 4. Video Management System
```javascript
// Video upload with Multer
const upload = multer({
  storage: multer.diskStorage({
    destination: 'uploads/videos/',
    filename: (req, file, cb) => {
      cb(null, `${Date.now()}-${file.originalname}`);
    }
  }),
  fileFilter: (req, file, cb) => {
    const allowedTypes = /mp4|avi|mov|wmv/;
    cb(null, allowedTypes.test(file.mimetype));
  }
});

// Video streaming endpoint
router.get('/:id/stream', (req, res) => {
  const videoPath = path.join(__dirname, '../uploads/videos/', video.filename);
  res.sendFile(videoPath);
});
```

## 🎨 Design Features

### Color Scheme
- Primary: `#2c3e50` (Dark Blue)
- Accent: `#e74c3c` (Red)
- Background: `#f8f9fa` (Light Gray)
- Text: `#333` (Dark Gray)

### Layout
- Mobile-first responsive design
- CSS Grid and Flexbox layouts
- Smooth animations and transitions
- Card-based component design

## 🔐 User Flow

1. **Registration**: User selects role (Student/Instructor) and creates account
2. **Login**: Role-based authentication with dashboard redirect
3. **Student Dashboard**: Access videos, track progress, view notifications
4. **Instructor Dashboard**: Upload content, manage classes, send notifications
5. **Cross-browser**: Notifications and authentication work across different browsers

## 📊 Database Schema

### User Model
```javascript
{
  name: String,
  email: String,
  password: String, // bcrypt hashed
  role: String, // 'student' | 'instructor' | 'admin'
  subscription: {
    isActive: Boolean,
    plan: String,
    startDate: Date,
    expiresAt: Date
  },
  instructorProfile: {
    experience: String,
    specialization: String,
    isApproved: Boolean
  }
}
```

### Notification Model
```javascript
{
  type: String, // 'announcement' | 'class_update' | 'new_content' | 'reminder'
  subject: String,
  message: String,
  target: String, // 'all' | 'active' | 'beginners' | 'intermediate' | 'advanced'
  sender: ObjectId, // Reference to User
  createdAt: Date
}
```

## 🚀 Future Enhancements

- Payment gateway integration (Stripe/Razorpay)
- Real-time chat system
- Video streaming optimization
- Mobile app development
- Advanced analytics dashboard
- Email notification system

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/new-feature`)
3. Commit changes (`git commit -am 'Add new feature'`)
4. Push to branch (`git push origin feature/new-feature`)
5. Create Pull Request

## 📝 License

This project is licensed under the MIT License.

---

**Built with ❤️ for dance enthusiasts worldwide**