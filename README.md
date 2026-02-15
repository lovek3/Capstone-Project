# Daily Habit Tracker

## Project Overview
The Daily Habit Tracker is a full-stack web application designed to help users build and maintain positive daily habits through structured tracking, progress visualization, and motivational reinforcement.

Users can create an account, securely log in, add and manage habits, mark daily completion, and monitor their progress using streak counters and visual analytics. The application demonstrates industry-standard practices in full-stack JavaScript development.

---

## Features
- User registration and login with secure authentication (JWT)
- Create, edit, and delete daily habits
- Daily habit completion tracking
- Automatic streak calculation (current and best streak)
- Weekly and monthly completion percentages
- Progress visualization using charts (last 30 days)
- Motivational quote displayed on the dashboard
- Fully responsive design (desktop and mobile)

---

## Technologies Used
### Frontend
- React
- React Router
- Tailwind CSS
- Chart.js

### Backend
- Node.js
- Express.js
- MongoDB (MongoDB Atlas)
- Mongoose
- JWT Authentication
- bcrypt for password hashing

### Testing
- Jest
- Supertest

### Deployment
- Backend: Render
- Frontend: Vercel / Netlify

---

## Installation Instructions

### Backend Setup
```bash
cd server
cp .env.example .env
npm install
npm run dev
```

### Frontend Setup
```bash
cd client
cp .env.example .env
npm install
npm run dev
```

---

## Usage
1. Register a new user account
2. Log in using your credentials
3. Add habits you want to track
4. Mark habits as completed daily
5. View streaks and progress analytics
6. Access the app on desktop or mobile

---

## Screenshots
- Register Page
- Login Page
- Dashboard (Desktop)
- Dashboard (Mobile)

---

## Future Improvements
- Habit reminders and notifications
- Habit categories and tags
- Social accountability features
- Advanced analytics
- React Native mobile application
