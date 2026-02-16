import { saveActivity } from '../middleware/activityLogger.js';
import ToolState from '../models/ToolState.js';
import User from '../models/User.js';

export const getWeather = async (req, res) => {
  try {
    const userId = req.session.user.id;
    
    // Get last searched city
    const toolState = await ToolState.findOne({ userId, toolName: 'weather' });
    const lastCity = toolState?.state?.lastCity || req.user?.preferences?.defaultCity || 'London';

    res.render('tools/weather', {
      lastCity,
      theme: req.user?.preferences?.theme || 'dark'
    });
  } catch (error) {
    console.error('Get weather error:', error);
    res.status(500).json({ error: 'Failed to load weather' });
  }
};

export const searchWeather = async (req, res) => {
  try {
    const { city } = req.body;
    const userId = req.session.user.id;

    // Simulated weather data (replace with real API call)
    const weatherData = {
      city: city,
      temp: Math.floor(Math.random() * 35) + 5,
      condition: ['Sunny', 'Cloudy', 'Rainy', 'Snowy'][Math.floor(Math.random() * 4)],
      humidity: Math.floor(Math.random() * 100),
      windSpeed: Math.floor(Math.random() * 30),
      icon: '🌤️'
    };

    // Save tool state
    await ToolState.findOneAndUpdate(
      { userId, toolName: 'weather' },
      { state: { lastCity: city }, lastAccessedAt: Date.now() },
      { upsert: true }
    );

    // Log activity
    await saveActivity('weather', `Searched for weather in ${city}`, {
      userId,
      city
    });

    res.json({ success: true, data: weatherData });
  } catch (error) {
    console.error('Search weather error:', error);
    res.status(500).json({ error: 'Failed to fetch weather' });
  }
};

export default { getWeather, searchWeather };
