# Installation & Setup Guide

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Modern web browser
- Git

## Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/dance-website.git
cd dance-website
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```

Edit the `.env` file with your configuration:
```env
MONGODB_URI=mongodb://localhost:27017/dancestudio
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

### 3. Start the Backend Server
```bash
npm run dev
```
The API will be available at `http://localhost:5000`

### 4. Frontend Setup
```bash
cd ../frontend
```

Open `index.html` in your browser or use a local server:
```bash
# Using Python
python -m http.server 3000

# Using Node.js http-server
npx http-server -p 3000

# Using Live Server (VS Code extension)
# Right-click on index.html and select "Open with Live Server"
```

## Database Setup

### Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service
3. The application will automatically create the database

### MongoDB Atlas (Cloud)
1. Create account at mongodb.com
2. Create a new cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/dancestudio` |
| `JWT_SECRET` | Secret key for JWT tokens | Required |
| `JWT_EXPIRE` | JWT token expiration | `7d` |
| `PORT` | Backend server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Videos
- `GET /api/videos` - Get all videos
- `POST /api/videos` - Upload video (admin only)

### Subscription
- `POST /api/subscription/create` - Create subscription
- `GET /api/subscription/status` - Check subscription status

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`

2. **Port Already in Use**
   - Change PORT in `.env` file
   - Kill process using the port

3. **CORS Issues**
   - Ensure frontend URL is correct
   - Check CORS configuration in server.js

### Getting Help

- Check the [Issues](https://github.com/YOUR_USERNAME/dance-website/issues) page
- Create a new issue with detailed information
- Join our community discussions

## Development

### Project Structure
```
dance-website/
├── frontend/           # Frontend files
├── backend/           # Node.js API
├── README.md         # Project overview
└── SETUP.md          # This file
```

### Available Scripts

Backend:
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

## Deployment

### Backend Deployment (Heroku)
1. Create Heroku app
2. Set environment variables
3. Deploy using Git

### Frontend Deployment (Netlify/Vercel)
1. Connect GitHub repository
2. Set build directory to `frontend`
3. Deploy automatically on push

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.