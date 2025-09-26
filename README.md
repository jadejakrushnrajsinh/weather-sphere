# WeatherSphere

## Overview

WeatherSphere is a full-stack web application for fetching and displaying weather data using the OpenWeatherMap API. It features a frontend dashboard for weather visualization and an admin panel for managing users and search logs. The backend handles authentication, data persistence, and API integrations, making it a comprehensive weather monitoring tool.

## Features

- **Weather Dashboard**: Frontend fetches real-time weather data and displays it with charts (using Chart.js).
- **User Authentication**: JWT-based login for admin users.
- **Admin Panel**: Manage users and view search history/logs.
- **Search Logging**: Logs user weather searches in MongoDB.
- **Responsive Design**: Uses Font Awesome for icons and modern UI elements.
- **Seed Data**: Pre-populate database with sample users and searches.

## Tech Stack

- **Backend**: Node.js with Express.js
- **Database**: MongoDB (via Mongoose)
- **Authentication**: JWT (jsonwebtoken), bcryptjs for password hashing
- **API Integration**: OpenWeatherMap API for weather data
- **Frontend**: HTML5, CSS3, Vanilla JavaScript, Chart.js for visualizations, Font Awesome for icons
- **Middleware**: CORS, dotenv for environment variables
- **Other**: Nodemon for development

## Setup and Installation

1. **Clone the Repository**:

   ```
   git clone https://github.com/jadejakrushnrajsinh/weather-sphere.git
   cd weather-sphere
   ```

2. **Install Dependencies**:

   ```
   npm install
   ```

3. **Environment Setup**:

   - Create a `.env` file in the root directory with the following variables:
     ```
     PORT=5000
     MONGODB_URI=your_mongodb_connection_string
     JWT_SECRET=your_jwt_secret
     OPENWEATHER_API_KEY=your_openweather_api_key
     ```
   - Obtain an OpenWeatherMap API key from [openweathermap.org](https://openweathermap.org/api).

4. **Seed the Database** (optional, for sample data):

   ```
   node seed.js
   ```

5. **Run the Application**:

   - Start the server:
     ```
     npm start
     ```
   - Or for development with auto-restart:
     ```
     npm run dev
     ```
   - Open `index.html` in a browser for the frontend (or serve it via the backend if configured).
   - Admin login: Default credentials (if seeded) - username: admin, password: password.

6. **Access**:
   - Frontend: http://localhost:5000 (or open index.html directly)
   - Backend API: http://localhost:5000/api (endpoints like /auth/login, /admin/users)

## Usage

- **Frontend**: Enter a city name to search for weather; view charts and data.
- **Admin**: Log in at /admin to view users and search logs.
- **API Endpoints**:
  - POST /api/auth/register - User registration
  - POST /api/auth/login - Admin login
  - GET /api/admin/users - Get users (admin only)
  - GET /api/admin/searches - Get search logs (admin only)

## Planned Improvements

Based on the project TODO:

- Add security middleware (Helmet, rate limiting).
- Implement input validation for all routes.
- Enhance error handling in routes and middleware.
- Write unit and integration tests for backend.
- Fully integrate frontend with backend for dynamic data.
- Optimize database queries and add caching for weather data.
- Add user registration and personal search history.
- Add deployment configuration (e.g., Docker, Heroku).

## Contributing

Contributions are welcome! Fork the repository, make changes, and submit a pull request.

## License

This project is open-source and available under the MIT License.
