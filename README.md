# Property Consultants - Real Estate Web Application

A modern, AI-powered real estate consultancy web application built with Next.js, featuring property listings, AI chatbots, voice assistants, and comprehensive admin dashboard.

## 🏠 Project Overview

**Property Consultants** is a premium real estate consultancy platform specializing in Lahore, Pakistan, with a focus on serving buyers, investors, and overseas clients. The application features a modern corporate design with black and gold color scheme, emphasizing luxury and professionalism.

### Key Features

- **Modern Corporate Design**: Black (#000000) + Gold (#FFD700) theme with luxury touches
- **Comprehensive Property Listings**: Search, filter, and browse properties with detailed information
- **AI-Powered Assistance**: Chatbot and voice bot integration for 24/7 support
- **Admin Dashboard**: Complete property and lead management system
- **Multi-language Support**: Ready for English, Urdu, and Arabic
- **Mobile Responsive**: Optimized for all devices
- **SEO Optimized**: Built with Next.js for excellent performance

## 🚀 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **React Hook Form** - Form handling
- **React Query** - Data fetching and caching

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Multer** - File upload handling

### AI & Integrations
- **Dialogflow** - AI chatbot
- **Twilio** - Voice bot and SMS
- **Google Calendar API** - Appointment scheduling
- **AWS S3/Cloudinary** - File storage

### Deployment
- **Vercel** - Frontend hosting
- **DigitalOcean/AWS** - Backend hosting
- **MongoDB Atlas** - Database hosting

## 📁 Project Structure

```
property-consultants/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── admin/             # Admin dashboard pages
│   │   ├── about/             # About page
│   │   ├── blog/              # Blog/news page
│   │   ├── contact/           # Contact page
│   │   ├── faq/               # FAQ page
│   │   ├── properties/        # Property pages
│   │   ├── services/          # Services page
│   │   ├── testimonials/      # Testimonials page
│   │   ├── globals.css        # Global styles
│   │   ├── layout.js          # Root layout
│   │   └── page.js            # Home page
│   └── components/            # Reusable components
│       ├── Navbar.js          # Navigation component
│       ├── Hero.js            # Hero section
│       ├── Services.js        # Services section
│       ├── PropertyListings.js # Property listings
│       ├── About.js           # About section
│       ├── Contact.js         # Contact section
│       ├── Footer.js          # Footer component
│       ├── Chatbot.js         # AI chatbot
│       └── VoiceAssistant.js  # Voice assistant
├── server/                    # Backend server
│   ├── routes/               # API routes
│   ├── services/             # Business logic
│   ├── middleware/           # Express middleware
│   ├── utils/                # Utility functions
│   └── index.js              # Server entry point
├── public/                   # Static assets
├── tailwind.config.js        # Tailwind configuration
├── next.config.js            # Next.js configuration
└── package.json              # Dependencies
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn
- MongoDB (local or Atlas)
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd property-consultants
```

### 2. Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 3. Environment Setup

Create environment files:

**Frontend (.env.local):**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

**Backend (server/.env):**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/property-consultants
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:3000

# AI Services
DIALOGFLOW_PROJECT_ID=your_dialogflow_project_id
DIALOGFLOW_PRIVATE_KEY=your_dialogflow_private_key
DIALOGFLOW_CLIENT_EMAIL=your_dialogflow_client_email

# Twilio
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

# Google Calendar
GOOGLE_CALENDAR_CLIENT_ID=your_google_client_id
GOOGLE_CALENDAR_CLIENT_SECRET=your_google_client_secret

# File Storage
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_BUCKET_NAME=your_s3_bucket_name
```

### 4. Database Setup

```bash
# Start MongoDB (if running locally)
mongod

# Or use MongoDB Atlas cloud database
# Update MONGODB_URI in server/.env
```

### 5. Run the Application

```bash
# Start backend server
cd server
npm run dev

# In a new terminal, start frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🎨 Design System

### Color Palette
- **Primary Gold**: #FFD700
- **Dark Black**: #000000
- **Accent Colors**: Various shades of gold and black
- **Neutral Grays**: For text and backgrounds

### Typography
- **Headings**: Playfair Display (serif)
- **Body Text**: Inter (sans-serif)

### Components
- **Buttons**: Primary, secondary, outline variants
- **Cards**: Consistent shadow and border radius
- **Forms**: Styled inputs with focus states
- **Navigation**: Responsive with mobile menu

## 📱 Features Overview

### Public Website
- **Home Page**: Hero section, featured listings, CTA
- **About Us**: Mission, team, company information
- **Services**: Buying, selling, investment consultancy
- **Properties**: Search, filter, detailed property pages
- **Contact**: Forms, WhatsApp, phone/email
- **Blog/News**: Market updates and SEO content
- **FAQ**: Common questions and answers
- **Testimonials**: Client reviews and success stories

### Admin Dashboard
- **Property Management**: Add, edit, delete listings
- **Lead Management**: View inquiries and appointments
- **Analytics**: Track views, searches, and conversions
- **User Management**: Admin accounts and permissions

### AI Features
- **Chatbot**: Website and WhatsApp integration
- **Voice Bot**: Phone call integration
- **Appointment Booking**: Google Calendar sync
- **Lead Capture**: Automatic lead collection

## 🚀 Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Backend (DigitalOcean/AWS)
1. Create a server instance
2. Install Node.js and PM2
3. Clone repository and install dependencies
4. Set up environment variables
5. Start application with PM2

### Database (MongoDB Atlas)
1. Create MongoDB Atlas account
2. Create cluster and database
3. Set up user and network access
4. Update connection string in environment variables

## 🔧 Development

### Available Scripts

```bash
# Frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Backend
cd server
npm run dev          # Start with nodemon
npm start            # Start production server
npm test             # Run tests
```

### Code Style
- ESLint configuration for consistent code style
- Prettier for code formatting
- Component-based architecture
- Custom hooks for reusable logic

## 📊 Performance

- **Lighthouse Score**: 90+ across all metrics
- **Core Web Vitals**: Optimized for speed and user experience
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting
- **Caching**: React Query for efficient data caching

## 🔒 Security

- **JWT Authentication**: Secure admin access
- **Input Validation**: Server-side validation
- **Rate Limiting**: API rate limiting
- **CORS Configuration**: Proper cross-origin setup
- **Environment Variables**: Sensitive data protection

## 📈 Analytics & Monitoring

- **Google Analytics**: User behavior tracking
- **Error Monitoring**: Sentry integration
- **Performance Monitoring**: Real-time performance metrics
- **Lead Tracking**: Conversion funnel analysis

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Email: support@propertyconsultants.pk
- Phone: +92 300 123 4567
- WhatsApp: +92 300 123 4567

## 🗺️ Roadmap

### Phase 1 ✅ (Completed)
- Core website with static pages
- Dynamic property listings
- Basic admin dashboard
- Property details with gallery and maps

### Phase 2 (In Progress)
- AI chatbot integration
- Voice bot with Twilio
- Google Calendar sync
- Lead capture automation

### Phase 3 (Planned)
- Advanced analytics dashboard
- Blog/news system
- PDF brochure generation
- Multi-language support

### Phase 4 (Future)
- Mobile app development
- AI property recommendations
- Advanced investment insights
- International expansion

---

**Property Consultants** - Turning Properties into Opportunities 🏠✨#   N a y o n s _ P r o p e r t y _ C o n s u l t a n t  
 