# AUTO_JAM official✅ - Premium Car Marketplace

A modern, premium car marketplace website built with NestJS, TypeScript, and SQLite.

## 🚀 Features

- **Modern Premium Design** - Beautiful, responsive UI with smooth animations
- **Admin Authentication** - Secure login/register system
- **Car Management** - Add, edit, and delete cars
- **Image Upload** - Upload car images directly
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Real-time Data** - Cars displayed in real-time
- **Professional UI/UX** - Hover effects, animations, and smooth transitions

## 📋 Tech Stack

- **Backend**: NestJS, TypeScript
- **Frontend**: HTML5, CSS3, TypeScript
- **Database**: SQLite (via Prisma)
- **Authentication**: JWT + bcrypt
- **File Upload**: Multer

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18+)
- npm or yarn

### 1. Install Dependencies

```bash
cd auto-jam
npm install
```

### 2. Setup Database

```bash
npx prisma migrate dev --name init
```

This will:
- Create the SQLite database
- Run migrations
- Generate Prisma Client
- Create default admin account: `admin@autojam.uz` / `admin123`
- Populate with sample cars

### 3. Start the Application

```bash
npm run start:dev
```

The application will be available at: **http://localhost:3000**

## 📚 Usage

### Accessing the Application

1. Open your browser and go to `http://localhost:3000`
2. Click the profile icon in the top right
3. Login with:
   - Email: `admin@autojam.uz`
   - Password: `admin123`

### Admin Panel

Once logged in, you can:

- **Add New Cars**: Fill in car details and upload an image
- **Edit Cars**: Update car information
- **Delete Cars**: Remove cars from the marketplace
- **View Cars**: All cars are displayed as beautiful cards on the main page

### Car Details Form

When adding a car, provide:
- **Car Name**: Brand and model (e.g., "Mercedes-Benz C-Class")
- **Price**: Vehicle price in USD
- **Year**: Manufacturing year
- **Description**: Detailed description of the car
- **Image**: Upload a car photo (JPG, PNG, GIF)

## 📱 Responsive Design

The website is fully responsive:
- **Desktop**: Multi-column grid layout
- **Tablet**: 2-column grid layout
- **Mobile**: Single column layout

## 🎨 Design Features

### Colors & Styling
- **Primary Color**: Dark blue (#1a1a2e)
- **Accent Color**: Vibrant red/pink (#e94560)
- **Smooth Animations**: All transitions use cubic-bezier timing
- **Premium Shadows**: Multi-layered shadows for depth

### Interactive Elements
- **Hover Effects**: Cards scale and lift with shadow enhancement
- **Profile Icon**: Interactive with rotation and glow
- **Navigation Links**: Smooth underline animation
- **Modal Dialogs**: Smooth slide-up animation with blur backdrop

## 📁 Project Structure

```
auto-jam/
├── public/
│   ├── css/
│   │   └── styles.css          # Main stylesheet
│   ├── js/
│   │   └── main.js             # Frontend logic
│   ├── uploads/                # Car images folder
│   └── index.html              # Main HTML
├── src/
│   ├── auth/                   # Authentication module
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   ├── cars/                   # Car management module
│   │   ├── cars.controller.ts
│   │   ├── cars.service.ts
│   │   └── cars.module.ts
│   ├── upload/                 # File upload module
│   │   ├── upload.controller.ts
│   │   ├── upload.service.ts
│   │   └── upload.module.ts
│   ├── app.controller.ts
│   ├── app.service.ts
│   ├── app.module.ts
│   ├── main.ts
│   └── prisma.service.ts
├── prisma/
│   └── schema.prisma           # Database schema
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - Login admin
- `POST /api/auth/register` - Register new admin

### Cars
- `GET /api/cars` - Get all cars
- `GET /api/cars/:id` - Get car by ID
- `POST /api/cars` - Create new car
- `PATCH /api/cars/:id` - Update car
- `DELETE /api/cars/:id` - Delete car

### Upload
- `POST /api/upload/image` - Upload car image

## 🔐 Security

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- CORS enabled for frontend
- Input validation on all endpoints

## 📞 Contact Information

The footer contains:
- **Instagram**: https://www.instagram.com/auto_jam.uz/
- **Facebook**: https://www.facebook.com/Autojam.uz
- **Phone**: +998 (20) 010-77-40

## 🎯 Default Admin Account

For first-time setup, a default admin account is created:
- **Email**: admin@autojam.uz
- **Password**: admin123

**Important**: Change this password after first login in production!

## 📝 Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET=auto_jam_secret_key_2024
PORT=3000
NODE_ENV=development
```

## 🚀 Building for Production

```bash
npm run build
npm run start:prod
```

## 📦 Database Backup

The SQLite database file is located at `prisma/dev.db`. Backup this file regularly to prevent data loss.

## 🐛 Troubleshooting

### Database Issues
If you encounter database errors:
```bash
npx prisma migrate reset --force
```

### Port Already in Use
If port 3000 is in use, modify the PORT in `.env`:
```env
PORT=3001
```

### Image Upload Issues
Ensure the `public/uploads` directory has write permissions:
```bash
mkdir -p public/uploads
chmod 755 public/uploads
```

## 📄 License

All rights reserved © 2024 AUTO_JAM official✅

## 👨‍💻 Developer Notes

### Adding New Features

1. **Add Database Fields**: Update `prisma/schema.prisma`
2. **Run Migration**: `npx prisma migrate dev --name your_feature_name`
3. **Create API Endpoints**: Add to respective controller
4. **Update Frontend**: Modify HTML/CSS/JS as needed

### Testing API Endpoints

Use tools like Postman or curl:

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@autojam.uz","password":"admin123"}'

# Get all cars
curl http://localhost:3000/api/cars
```

---

**AUTO_JAM official✅** - Premium Car Marketplace | 2024
