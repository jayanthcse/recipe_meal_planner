# Recipe & Meal Planner

A full-stack MERN (MongoDB, Express, React, Node.js) web application for discovering recipes, planning meals, and managing dietary preferences. Integrated with the Spoonacular API for comprehensive recipe and nutrition data.

## Features

- 🔐 **User Authentication** - Secure JWT-based authentication with bcrypt password hashing
- 🔍 **Recipe Search** - Search thousands of recipes with advanced filters (cuisine, diet, meal type, intolerances)
- 📖 **Recipe Details** - View detailed recipe information including ingredients, instructions, and nutrition
- ❤️ **Save Favorites** - Save and manage your favorite recipes
- 📅 **Meal Planning** - Generate personalized weekly meal plans based on dietary preferences
- 👤 **User Profile** - Manage dietary preferences and account settings
- 🎨 **Modern UI** - Beautiful, responsive design with smooth animations

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose ODM
- JWT Authentication
- Bcrypt for password hashing
- Spoonacular API integration

### Frontend
- React 18
- React Router for navigation
- Axios for API calls
- React Icons
- Modern CSS with responsive design

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB instance
- Spoonacular API key

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/jayanthcse/recipe_meal_planner.git
cd recipe_meal_planner
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
SPOONACULAR_API_KEY=your_spoonacular_api_key
```

### 3. Frontend Setup

```bash
cd ../client
npm install
```

## Running the Application

### Start Backend Server

```bash
cd server
npm run dev
```

Backend will run on http://localhost:5000

### Start Frontend Development Server

```bash
cd client
npm run dev
```

Frontend will run on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Recipes
- `GET /api/recipes/search` - Search recipes
- `GET /api/recipes/:id` - Get recipe details
- `GET /api/recipes/random` - Get random recipes
- `GET /api/recipes/:id/similar` - Get similar recipes

### User
- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update user profile (protected)
- `PUT /api/users/preferences` - Update dietary preferences (protected)
- `POST /api/users/favorites` - Save recipe to favorites (protected)
- `GET /api/users/favorites` - Get saved recipes (protected)
- `DELETE /api/users/favorites/:recipeId` - Remove from favorites (protected)

### Meal Plans
- `POST /api/mealplans/generate` - Generate meal plan (protected)
- `POST /api/mealplans` - Save meal plan (protected)
- `GET /api/mealplans` - Get user's meal plans (protected)
- `GET /api/mealplans/:id` - Get specific meal plan (protected)
- `DELETE /api/mealplans/:id` - Delete meal plan (protected)

### Ingredients
- `GET /api/ingredients/autocomplete` - Get ingredient suggestions
- `GET /api/ingredients/search` - Search ingredients
- `GET /api/ingredients/:id` - Get ingredient information

## Project Structure

```
recipe-meal-planner/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── context/       # React context (Auth)
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   └── styles/        # CSS files
│   └── package.json
├── server/                # Express backend
│   ├── config/           # Database configuration
│   ├── middleware/       # Express middleware
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── services/         # External API services
│   └── server.js         # Entry point
└── README.md
```

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `SPOONACULAR_API_KEY` - Spoonacular API key

## Features in Detail

### Recipe Search
- Search by keywords, ingredients, cuisine, diet type
- Filter by meal type (breakfast, lunch, dinner, snack)
- Filter by dietary restrictions and intolerances
- Pagination support

### Meal Planning
- Generate weekly meal plans
- Customize by target calories and diet type
- Save and manage multiple meal plans
- View nutritional information per day

### User Preferences
- Set diet type (vegetarian, vegan, keto, paleo, gluten-free)
- Specify food intolerances
- Set target daily calories
- Preferences automatically applied to searches and meal plans

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Acknowledgments

- [Spoonacular API](https://spoonacular.com/food-api) for recipe and nutrition data
- React and Node.js communities for excellent documentation

## Contact

For questions or support, please open an issue on GitHub.
