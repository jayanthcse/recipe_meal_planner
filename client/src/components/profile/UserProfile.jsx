import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';
import '../../styles/Profile.css';

const UserProfile = () => {
  const { user } = useAuth();
  const [preferences, setPreferences] = useState({
    diet: 'none',
    intolerances: [],
    targetCalories: 2000
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchPreferences();
  }, []);

  const fetchPreferences = async () => {
    try {
      const response = await API.get('/users/profile');
      if (response.data.user.preferences) {
        setPreferences(response.data.user.preferences);
      }
    } catch (error) {
      console.error('Error fetching preferences:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPreferences({ ...preferences, [name]: value });
  };

  const handleIntoleranceChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setPreferences({
        ...preferences,
        intolerances: [...preferences.intolerances, value]
      });
    } else {
      setPreferences({
        ...preferences,
        intolerances: preferences.intolerances.filter(i => i !== value)
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await API.put('/users/preferences', preferences);
      setMessage('Preferences saved successfully!');
    } catch (error) {
      setMessage('Failed to save preferences');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Welcome, {user?.name}!</p>
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <h2>Account Information</h2>
          <div className="info-item">
            <label>Name:</label>
            <span>{user?.name}</span>
          </div>
          <div className="info-item">
            <label>Email:</label>
            <span>{user?.email}</span>
          </div>
        </div>

        <div className="profile-section">
          <h2>Dietary Preferences</h2>
          {message && <div className="success-message">{message}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Diet Type</label>
              <select name="diet" value={preferences.diet} onChange={handleChange}>
                <option value="none">None</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="vegan">Vegan</option>
                <option value="paleo">Paleo</option>
                <option value="ketogenic">Ketogenic</option>
                <option value="glutenFree">Gluten Free</option>
              </select>
            </div>

            <div className="form-group">
              <label>Food Intolerances</label>
              <div className="checkbox-group">
                {['dairy', 'egg', 'gluten', 'peanut', 'seafood', 'soy'].map(intolerance => (
                  <label key={intolerance} className="checkbox-label">
                    <input
                      type="checkbox"
                      value={intolerance}
                      checked={preferences.intolerances.includes(intolerance)}
                      onChange={handleIntoleranceChange}
                    />
                    {intolerance.charAt(0).toUpperCase() + intolerance.slice(1)}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Target Daily Calories</label>
              <input
                type="number"
                name="targetCalories"
                value={preferences.targetCalories}
                onChange={handleChange}
                min="1200"
                max="4000"
                step="100"
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Preferences'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
