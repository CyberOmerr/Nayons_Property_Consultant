Nayons Property Consultants - Real Estate Web Application
A modern, AI-powered real estate consultancy platform built with Next.js, featuring luxury property listings, AI assistants, and comprehensive admin tools.

🏠 Overview
Premium real estate consultancy specializing in Lahore, Pakistan, serving buyers, investors, and overseas clients with a sophisticated black and gold design theme.

✨ Key Features
🌐 Public Website
Modern Design - Black (#000000) + Gold (#FFD700) luxury theme

Property Listings - Search, filter, and detailed property pages

AI Assistance - 24/7 chatbot and voice bot support

Multi-language - English, Urdu, and Arabic support

Mobile Responsive - Optimized for all devices

⚡ Admin Dashboard
Property Management - Add, edit, delete listings

Lead Management - Track inquiries and appointments

Analytics - Performance insights and conversion tracking

User Management - Admin accounts and permissions

🤖 AI Integration
Chatbot - Website and WhatsApp integration

Voice Bot - Phone call automation

Appointment Booking - Google Calendar sync

Lead Capture - Automated lead collection

🛠 Tech Stack
Frontend
Next.js 14 - React framework with App Router

TailwindCSS - Utility-first styling

Framer Motion - Smooth animations

React Icons - Comprehensive icon library

Backend
Node.js & Express - Server runtime and framework

MongoDB - Database with Mongoose ODM

JWT - Secure authentication

Multer - File upload handling

AI & Services
Dialogflow - AI chatbot platform

Twilio - Voice and SMS integration

Google Calendar API - Appointment management

AWS S3/Cloudinary - Media storage

🚀 Quick Start
Prerequisites
Node.js 18+

MongoDB (local or Atlas)

Git

Installation
Clone Repository

bash
git clone <repository-url>
cd property-consultants
Install Dependencies

bash
# Frontend
npm install

# Backend
cd server && npm install && cd ..
Environment Setup

Create .env.local (frontend):

env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key
Create server/.env (backend):

env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/property-consultants
JWT_SECRET=your_jwt_secret
Run Application

bash
# Start backend (terminal 1)
cd server && npm run dev

# Start frontend (terminal 2)
npm run dev
Access Points:

Frontend: http://localhost:3000

Backend API: http://localhost:5000

📁 Project Structure
text
property-consultants/
├── src/app/                 # Next.js App Router
│   ├── admin/              # Dashboard pages
│   ├── properties/         # Property listings
│   ├── about/              # Company info
│   └── ...[other pages]
├── src/components/         # Reusable components
│   ├── Navbar.js
│   ├── PropertyListings.js
│   ├── Chatbot.js
│   └── ...[other components]
├── server/                 # Backend API
│   ├── routes/            # API endpoints
│   ├── middleware/        # Authentication
│   └── services/          # Business logic
└── public/                # Static assets
🎨 Design System
Colors
Primary: Gold (#FFD700)

Background: Black (#000000)

Text: White/light gray variants

Typography
Headings: Playfair Display (serif)

Body: Inter (sans-serif)

Components
Consistent button styles and hover effects

Card components with uniform shadows

Responsive navigation with mobile menu

📱 Core Pages
Public Website
Home - Hero, featured properties, services

Properties - Searchable listings with filters

About - Company mission and team

Services - Buying, selling, investment consulting

Contact - Multiple contact methods

Admin Features
Dashboard - Analytics and overview

Properties - CRUD operations

Leads - Inquiry management

Settings - System configuration

🚀 Deployment
Frontend (Vercel)
Connect GitHub repo to Vercel

Configure environment variables

Auto-deploy on main branch commits

Backend (DigitalOcean/AWS)
Create server instance

Install Node.js and PM2

Deploy code and set environment variables

Database (MongoDB Atlas)
Create cloud cluster

Configure access and connection string

Update environment variables

🔧 Development
Available Scripts
bash
# Frontend
npm run dev          # Development server
npm run build        # Production build
npm run start        # Production server

# Backend
cd server
npm run dev          # Development with nodemon
npm start            # Production server
Code Standards
ESLint for code quality

Prettier for formatting

Component-based architecture

Custom hooks for reusability

📊 Performance & Security
Performance
Lighthouse score 90+

Optimized Core Web Vitals

Automatic image optimization

Efficient code splitting

Security
JWT authentication

Input validation and sanitization

Rate limiting on APIs

CORS configuration
