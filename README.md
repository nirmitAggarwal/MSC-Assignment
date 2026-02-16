# StudentHub - Student Utilities Dashboard

A comprehensive full-stack web application that combines multiple daily-use student utilities into a single authenticated dashboard with real-time activity tracking and analytics.

## 🌟 Features

### Core Features
- **User Authentication**: Secure login, signup, and logout with password hashing
- **Protected Routes**: Session-based authentication for all tools
- **Personalized Dashboard**: User-specific data and preferences
- **User-wise Data Storage**: All data persists per user in MongoDB

### 6 Integrated Tools

1. **🌤️ Weather App**
   - Search weather by city
   - Saves last searched city per user
   - Real-time weather data display

2. **🔐 Password Generator**
   - Generate secure random passwords
   - Customizable length (8-32 characters)
   - Toggle uppercase, lowercase, numbers, symbols
   - Copy to clipboard functionality

3. **✅ To-Do List (Persistent)**
   - Add, update, delete tasks
   - Priority levels (Low, Medium, High)
   - Due dates support
   - Task completion tracking

4. **🔄 Unit Converter**
   - Length: km, miles, meters, feet
   - Weight: kg, lbs, grams
   - Temperature: Celsius, Fahrenheit
   - Remembers frequently used units

5. **📝 Notes App (User-wise)**
   - Create, edit, delete notes
   - Color-coded notes (Blue, Green, Yellow, Pink, Purple)
   - Auto-save functionality
   - Pin important notes

6. **🔗 URL Shortener**
   - Create short URLs
   - Track click count per link
   - Public short URL access

### Backend Features

1. **📊 User Activity History**
   - Tracks every action: tool name, action performed, timestamp
   - Indexed queries for performance

2. **🔄 Recently Used Tools**
   - Automatically displayed on dashboard
   - Sorted by usage frequency

3. **💾 Saved States (Per Tool)**
   - Weather: Last searched city
   - Notes: Last opened note
   - To-Do: Pending tasks
   - Converter: Preferred units

4. **📈 Usage Analytics Dashboard**
   - Most used tool statistics
   - Time spent on each tool
   - Weekly usage graph with Chart.js
   - Tool usage breakdown table

5. **⚙️ Preferences & Settings**
   - Dark / Light mode toggle
   - Default city for weather
   - Preferred units for each converter type
   - Notification preferences

## 🛠️ Tech Stack

- **Runtime**: Bun (fast JavaScript runtime)
- **Backend**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Frontend**: EJS templating engine
- **Styling**: Custom Neomorphism CSS
- **Authentication**: Express Session with MongoDB Store
- **Security**: bcryptjs for password hashing

## 📋 Prerequisites

- Bun (or Node.js)
- MongoDB (local or cloud)
- Git

## 🚀 Installation & Setup

1. **Clone/Setup the Project**
   ```bash
   cd "MSC project"
   ```

2. **Install Dependencies**
   ```bash
   bun install
   ```

3. **Configure Environment**
   ```bash
   cp .env.example .env
   # Edit .env with your MongoDB URI and secrets
   ```

4. **Seeds Demo Data** (Optional)
   ```bash
   bun run seeds/seed.js
   ```

5. **Start the Server**
   ```bash
   bun run dev
   ```
   
   Server will run at: `http://localhost:5000`

## 🌐 Demo Credentials

After running the seed script:
- **Email**: demo@example.com
- **Password**: password123

## 📁 Project Structure

```
student-dashboard/
├── app.js                    # Main Express application
├── config/
│   └── database.js          # MongoDB connection
├── models/
│   ├── User.js              # User schema with preferences
│   ├── Activity.js          # Activity tracking
│   ├── Todo.js              # To-do items
│   ├── Note.js              # Notes
│   ├── UrlShortener.js      # Short URLs
│   └── ToolState.js         # Tool states
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── dashboardController.js
│   ├── todoController.js
│   ├── notesController.js
│   ├── urlController.js
│   ├── weatherController.js
│   ├── passwordController.js
│   ├── converterController.js
│   └── settingsController.js
├── routes/
│   ├── auth.js
│   ├── dashboard.js
│   ├── todo.js
│   ├── notes.js
│   ├── url.js
│   ├── weather.js
│   ├── password.js
│   ├── converter.js
│   └── settings.js
├── middleware/
│   ├── authentication.js    # Auth guard
│   └── activityLogger.js    # Activity tracking
├── views/
│   ├── index.ejs            # Landing page
│   ├── login.ejs
│   ├── signup.ejs
│   ├── dashboard.ejs
│   ├── analytics.ejs
│   ├── settings.ejs
│   ├── 404.ejs
│   ├── error.ejs
│   └── tools/
│       ├── weather.ejs
│       ├── password-generator.ejs
│       ├── todo.ejs
│       ├── notes.ejs
│       ├── converter.ejs
│       └── urlshortener.ejs
├── public/
│   ├── css/
│   │   └── neomorphism.css  # Neomorphism theme
│   └── js/
│       └── ui.js            # UI utilities
├── seeds/
│   └── seed.js              # Demo data seeding
└── package.json
```

## 🎨 Design Features

### Neomorphism Theme
- Soft, modern UI with smooth gradients and shadows
- Fixed-color-like appearance using light sources
- Dark and Light mode support
- 20px border-radius for rounded corners
- Dual-shadow technique (highlight and shadow)
- Smooth transitions and hover effects

## 🔐 Security Features

- Password hashing with bcryptjs
- Session-based authentication
- CORS enabled
- MongoDB session store
- Protected API routes
- Activity logging for accountability

## 📊 Analytics & Tracking

- Real-time activity logging
- Tool usage statistics
- Weekly usage charts
- Activity duration tracking
- User preference analytics

## 🔌 API Endpoints

### Authentication
- `POST /auth/signup` - Create account
- `POST /auth/login` - Login
- `GET /auth/logout` - Logout

### Dashboard
- `GET /dashboard` - Main dashboard
- `GET /dashboard/analytics` - Analytics page

### Tools
- `GET /api/weather` - Weather page
- `POST /api/weather/search` - Search weather
- `GET /api/password` - Password generator
- `POST /api/password/generate` - Generate password
- `GET /api/todo` - List todos
- `POST /api/todo` - Create todo
- `PUT /api/todo/:id` - Update todo
- `DELETE /api/todo/:id` - Delete todo
- `GET /api/notes` - List notes
- `POST /api/notes` - Create note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note
- `GET /api/url` - List short URLs
- `POST /api/url/shorten` - Shorten URL
- `DELETE /api/url/:id` - Delete short URL
- `GET /s/:shortCode` - Redirect to original URL
- `POST /api/converter/length` - Convert length
- `POST /api/converter/weight` - Convert weight
- `POST /api/converter/temperature` - Convert temperature

### Settings
- `GET /settings` - User preferences
- `POST /settings/preferences` - Update preferences

## 🎓 Learning Resources

This project demonstrates:
- Full-stack web development
- RESTful API design
- Database modeling
- Authentication & authorization
- Real-time activity tracking
- Analytics implementation
- Modern UI/UX with Neomorphism
- Progressive enhancement

## 🐛 Known Issues

- Weather data is simulated (integrate real API like OpenWeatherMap)
- Short URLs are public but could use rate limiting
- Charts require Chart.js CDN

## 🚧 Future Enhancements

- Real weather API integration
- Email notifications
- Social sharing features
- Mobile app version
- Dark mode improvements
- Data export functionality
- Team collaboration features
- Advanced analytics

## 📜 License

MIT

## 👥 Contributing

Feel free to fork and create pull requests for any improvements!

---

**Built with ❤️ using Bun, Express, MongoDB, and Neomorphism Design**
