# AUTO_JAM official✅ - Premium Car Marketplace Website

A modern, professional car marketplace website built with **NestJS**, **TypeScript**, **HTML5**, **CSS3**, and **SQLite**. Features a beautiful responsive UI with smooth animations, admin authentication, and complete car management system.

## 🚀 Key Features

### 🎨 Frontend
- **Modern Premium Design** - Beautiful gradient backgrounds, smooth transitions, professional UI
- **Fully Responsive** - Perfect display on desktop, tablet, and mobile devices
- **Smooth Animations** - Hover effects, card scale animations, fade-in effects
- **Professional UI/UX** - Glowing text, shadow depth, modern color schemes
- **Interactive Components** - Clickable profile, modal dialogs, dynamic content

### 👨‍💼 Admin Features
- **Secure Login/Register** - JWT-based authentication with bcrypt password hashing
- **Admin Panel** - Complete car management interface
- **Car Management** - Add, edit, delete cars
- **Image Upload** - Upload car images directly
- **Car Database** - SQLite with efficient queries

### 🛠️ Backend
- **RESTful APIs** - Complete REST API for all operations
- **JWT Authentication** - Secure token-based auth
- **File Upload** - Multer integration for images
- **SQLite Database** - Fast and reliable
- **CORS Enabled** - Secure cross-origin requests

---

## ⚡ Quick Start (5 Minutes)

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Start the Server
```bash
npm run start:dev
```

### 3. Open Your Browser
Navigate to: **http://localhost:3000**

### 4. Login to Admin Panel
- **Email**: `admin@autojam.uz`
- **Password**: `admin123`

---

## 📋 Default Admin Credentials

```
Email:    admin@autojam.uz
Password: admin123
```

⚠️ **Change these in production!**

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Register new admin

### Cars
- `GET /api/cars` - Get all cars
- `GET /api/cars/:id` - Get car by ID
- `POST /api/cars` - Create new car
- `PATCH /api/cars/:id` - Update car
- `DELETE /api/cars/:id` - Delete car

### Upload
- `POST /api/upload/image` - Upload car image

---

## 🏗️ Project Structure

```
auto-jam/
├── public/                      # Frontend files
│   ├── css/styles.css          # Styling with animations
│   ├── js/main.js              # Frontend logic
│   ├── uploads/                # Car images
│   └── index.html              # Main page
│
├── src/                         # Backend code
│   ├── auth/                   # Authentication
│   ├── cars/                   # Car management
│   ├── upload/                 # File uploads
│   ├── app.module.ts           # Root module
│   ├── main.ts                 # Entry point
│   └── prisma.service.ts       # Database
│
├── prisma/
│   ├── schema.prisma           # Database schema
│   ├── dev.db                  # SQLite database
│   └── migrations/             # Migrations
│
└── package.json                # Dependencies
```

---

## 🎨 Design Highlights

### Modern Premium Colors
- **Primary**: Dark Blue (#1a1a2e)
- **Accent**: Vibrant Red/Pink (#e94560)
- **Background**: Beautiful gradients

### Smooth Animations
- Logo glow effect
- Card hover animations
- Navigation underlines
- Modal slide-ups
- Responsive transitions

### Responsive Design
- Desktop: 4-column grid
- Tablet: 2-column grid
- Mobile: Single column

---

## 🔐 Security

✅ Bcrypt password hashing
✅ JWT token authentication
✅ Input validation
✅ CORS protection
✅ File type validation

---

## 🛠️ Build & Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm run start:prod
```

---

## 📦 Tech Stack

**Backend**
- NestJS 11
- TypeScript 5.7
- SQLite with better-sqlite3
- JWT Authentication
- Multer for uploads

**Frontend**
- HTML5
- CSS3 (with animations)
- Vanilla TypeScript

---

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

---

## 📞 Contact Information

**AUTO_JAM official✅**

- 📱 Phone: +998 (20) 010-77-40
- 📘 Facebook: https://www.facebook.com/Autojam.uz
- 📸 Instagram: https://www.instagram.com/auto_jam.uz/

---

## 📄 License

All rights reserved © 2024 AUTO_JAM official✅

---

## 🎯 Features Included

✅ Premium modern UI/UX
✅ Admin authentication
✅ Car CRUD operations
✅ Image upload
✅ Responsive design
✅ Smooth animations
✅ Professional styling
✅ Database persistence
✅ REST APIs
✅ Security best practices

---

**AUTO_JAM official✅** - Premium Car Marketplace | Made with ❤️ | 2024
