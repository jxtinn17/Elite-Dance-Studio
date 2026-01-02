# DanceStudio - Online Dance Learning Platform

A modern, responsive web application for online dance classes with user authentication and role-based access control.

## 🎯 Project Overview

DanceStudio is a full-stack web application that allows students to learn dance through video tutorials and enables instructors to manage content and students. The platform features a clean, modern design with separate interfaces for students and instructors.

## ✨ Features

### For Students
- Browse and watch free demo videos
- User registration and authentication
- Access to premium dance tutorials (subscription-based)
- Personal dashboard with progress tracking
- Subscription management
- Responsive design for all devices

### For Instructors/Admins
- Instructor registration with credentials verification
- Content upload and management
- Student management system
- Analytics and performance tracking
- Class creation and management
- Enhanced admin dashboard

### General Features
- Modern, responsive UI/UX
- Role-based authentication (Student/Instructor)
- Video streaming capabilities
- Subscription pricing plans
- Smooth scrolling navigation
- Mobile-friendly design

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox/Grid
- **JavaScript (ES6+)** - Interactive functionality
- **Responsive Design** - Mobile-first approach

### Backend (Ready for Integration)
- Node.js + Express.js
- MongoDB for data storage
- JWT for authentication
- Multer for file uploads

## 📁 Project Structure

```
dance-website/
├── frontend/
│   ├── index.html              # Homepage
│   ├── css/
│   │   └── style.css          # Main stylesheet
│   ├── js/
│   │   └── main.js            # JavaScript functionality
│   ├── pages/
│   │   ├── login.html         # Login page
│   │   ├── signup.html        # Registration page
│   │   ├── student-dashboard.html  # Student dashboard
│   │   └── admin-dashboard.html    # Instructor dashboard
│   └── assets/                # Media files (videos, images)
└── backend/                   # Backend API (Node.js)
    ├── server.js
    ├── models/
    ├── routes/
    └── middleware/
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser
- Local web server (optional for development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dance-website
   ```

2. **Open the project**
   - Navigate to `frontend/index.html`
   - Open in your preferred web browser
   - Or use a local server like Live Server (VS Code extension)

3. **Add media files**
   - Place demo videos in `frontend/assets/` folder
   - Add hero background image as `hero-bg.jpg`

## 📱 Pages Overview

### 1. Homepage (`index.html`)
- Hero section with call-to-action
- Free demo videos section
- Subscription pricing plans
- Navigation to login/signup

### 2. Authentication Pages
- **Login** (`pages/login.html`) - User type selection and authentication
- **Signup** (`pages/signup.html`) - Registration with role selection

### 3. Dashboard Pages
- **Student Dashboard** - Class access, progress tracking, subscription management
- **Instructor Dashboard** - Content management, student analytics, class creation

## 🎨 Design Features

### Color Scheme
- Primary: `#2c3e50` (Dark Blue)
- Accent: `#e74c3c` (Red)
- Background: `#f8f9fa` (Light Gray)
- Text: `#333` (Dark Gray)

### Typography
- Font Family: Arial, sans-serif
- Responsive font sizes
- Clear hierarchy with headings

### Layout
- Mobile-first responsive design
- CSS Grid and Flexbox layouts
- Smooth animations and transitions
- Card-based component design

## 🔐 User Authentication Flow

1. **Registration**
   - User selects account type (Student/Instructor)
   - Fills required information
   - Additional fields for instructors (experience, specialization)
   - Account creation with email verification

2. **Login**
   - Email and password authentication
   - User type selection
   - Redirect to appropriate dashboard

3. **Role-Based Access**
   - Students: Limited to learning features
   - Instructors: Full content management access

## 📊 Subscription Plans

### Monthly Plan - $19.99/month
- Access to all videos
- New content weekly
- HD quality streaming

### Yearly Plan - $199.99/year (Featured)
- All monthly features
- 2 months free
- Priority support

## 🔧 Customization

### Adding New Videos
1. Place video files in `assets/` folder
2. Update video sources in `index.html`
3. Add corresponding metadata

### Styling Changes
- Modify `css/style.css` for design updates
- Update color variables for theme changes
- Adjust responsive breakpoints as needed

### Adding Features
- Extend JavaScript in `js/main.js`
- Create new pages in `pages/` directory
- Update navigation links accordingly

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📈 Future Enhancements

### Phase 1 (Current)
- ✅ Frontend UI/UX
- ✅ User authentication pages
- ✅ Role-based dashboards

### Phase 2 (Backend Integration)
- [ ] Node.js API development
- [ ] Database integration
- [ ] JWT authentication
- [ ] File upload system

### Phase 3 (Advanced Features)
- [ ] Payment gateway integration
- [ ] Video streaming optimization
- [ ] Real-time chat support
- [ ] Mobile app development

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit changes (`git commit -am 'Add new feature'`)
4. Push to branch (`git push origin feature/new-feature`)
5. Create Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions:
- Email: support@dancestudio.com
- Documentation: [Project Wiki]
- Issues: [GitHub Issues]

## 🙏 Acknowledgments

- Design inspiration from modern dance studios
- Icons and assets from open-source libraries
- Community feedback and contributions

---

**Built with ❤️ for dance enthusiasts worldwide**