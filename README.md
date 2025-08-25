# Dripz - Fashion Recommendation Application

## Project Overview
Dripz is a fashion recommendation application that uses AI to provide personalized style recommendations. The application consists of a React frontend and a Node.js/Express backend with MongoDB as the database.

## Project Structure

### Backend (myRest folder)
- **main.js**: Main entry point for the Express server
- **api/**: Contains AI-powered services
  - **htmlCleaner.js**: Handles HTML cleaning for web scraping
  - **recommenderAI.js**: AI service for fashion recommendations
  - **scrapperAI.js**: AI-powered web scraping utility
- **models/**: Database schemas
  - **User.js**: User authentication and profile model
  - **StylePreference.js**: User style preferences model
  - **Recommendation.js**: Fashion recommendations model
- **controllers/**: API logic
  - **authController.js**: Authentication functions
  - **recommendationController.js**: Recommendation generation functions
  - **styleController.js**: Style preferences management
- **routes/**: API endpoints
  - **authRoutes.js**: Authentication routes
  - **recommendationRoutes.js**: Recommendation-related routes
  - **styleRoutes.js**: Style preference management routes
- **middleware/**: Custom middleware
  - **auth.js**: JWT authentication middleware

### Frontend (vite-project folder)
- **src/**
  - **components/**: React UI components
    - **FashionLanding.jsx**: Main dashboard after login
    - **Hero.jsx**: Landing page
    - **History.jsx**: User's recommendation history
    - **Navbar.jsx**: Navigation component
    - **PersonalizeStyle.jsx**: User style preferences form
    - **result.jsx**: Recommendation results page
    - **ResultsPage.jsx**: Container for results
    - **SignIn.jsx**: Login form
    - **Signup.jsx**: Registration form
  - **api/**: API integration utilities
    - **index.js**: API client configuration and endpoints
  - **context/**: React contexts
    - **AuthContext.js**: Authentication state management
  - **App.jsx**: Main component with routing

## Routes Structure

- `/`: Landing page
- `/signup`: User registration
- `/signin`: User login
- `/dripz/:id`: User dashboard
- `/dripz/:id/result`: Recommendation results
- `/dripz/:id/chathistory`: Recommendation history
- `/dripz/:id/chathistory/:id`: Specific recommendation details
- `/dripz/:id/personalstyle`: Personalized style settings

## Setup Instructions

### Backend Setup
1. Navigate to the backend directory:
```
cd myRest
```

2. Install dependencies:
```
npm install
```

3. Create a `.env` file with the following:
```
MONGODB_URI=mongodb://localhost:27017/dripzapp
JWT_SECRET=your_secret_key
PORT=3300
GEMINI_API=your_gemini_api_key
```

4. Start the server:
```
npm start
```

### Frontend Setup
1. Navigate to the frontend directory:
```
cd vite-project
```

2. Install dependencies:
```
npm install
```

3. Start the development server:
```
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register`: Register new user
- `POST /api/auth/login`: Login user
- `GET /api/auth/user`: Get user data

### Style Preferences
- `POST /api/style`: Update style preferences
- `GET /api/style`: Get style preferences

### Recommendations
- `POST /api/recommendations`: Generate new recommendation
- `GET /api/recommendations`: Get recommendation history
- `GET /api/recommendations/:id`: Get specific recommendation

## Technologies Used
- **Frontend**: React, React Router, Axios, TailwindCSS
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Authentication**: JWT, bcryptjs
- **AI Services**: Google Gemini API, Puppeteer for web scraping
- **Other**: CORS for cross-origin requests
