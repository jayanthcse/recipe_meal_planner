import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Home from './pages/Home';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import RecipeSearch from './components/recipes/RecipeSearch';
import RecipeDetail from './components/recipes/RecipeDetail';
import MealPlanGenerator from './components/mealplan/MealPlanGenerator';
import SavedRecipes from './components/profile/SavedRecipes';
import UserProfile from './components/profile/UserProfile';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/recipes" element={<RecipeSearch />} />
              <Route path="/recipes/:id" element={<RecipeDetail />} />
              
              <Route path="/meal-plans" element={
                <ProtectedRoute>
                  <MealPlanGenerator />
                </ProtectedRoute>
              } />
              
              <Route path="/favorites" element={
                <ProtectedRoute>
                  <SavedRecipes />
                </ProtectedRoute>
              } />
              
              <Route path="/profile" element={
                <ProtectedRoute>
                  <UserProfile />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
