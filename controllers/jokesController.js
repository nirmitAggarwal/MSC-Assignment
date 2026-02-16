import axios from 'axios';
import Joke from '../models/Joke.js';
import { saveActivity } from '../middleware/activityLogger.js';

export const getJokes = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const savedJokes = await Joke.find({ userId }).sort({ savedAt: -1 });

    if (req.xhr || req.headers.accept.includes('application/json')) {
      return res.json({ jokes: savedJokes });
    }

    res.render('tools/jokes', { jokes: savedJokes, theme: 'dark' });
  } catch (error) {
    console.error('Get jokes error:', error);
    res.status(500).json({ error: 'Failed to fetch jokes' });
  }
};

export const fetchRandomJoke = async (req, res) => {
  try {
    const userId = req.session.user.id;
    let { category = 'Any' } = req.body;

    // Map frontend categories to JokeAPI categories
    const categoryMap = {
      'general': 'Any',
      'programming': 'Programming',
      'dark': 'Dark',
      'pun': 'Pun',
      'knock-knock': 'Knock-knock',
      'spooky': 'Spooky'
    };

    category = categoryMap[category] || 'Any';

    let joke = null;
    let jokeFormat = 'single';

    try {
      // Fetch from JokeAPI v2
      const response = await axios.get(`https://v2.jokeapi.dev/joke/${category}`, {
        params: {
          format: 'json',
          safe: 'true', // Filter out unsafe jokes
          type: 'single,twopart' // Accept both types
        },
        timeout: 5000
      });

      if (response.data && !response.data.error) {
        const jokeData = response.data;
        
        // Handle different response types
        if (jokeData.type === 'single') {
          joke = jokeData.joke;
          jokeFormat = 'single';
        } else if (jokeData.type === 'twopart') {
          joke = `${jokeData.setup}\n\n${jokeData.delivery}`;
          jokeFormat = 'twopart';
        }
      }
    } catch (apiError) {
      console.warn('JokeAPI error, using fallback:', apiError.message);
      // Fallback jokes if API fails
      const fallbackJokes = {
        'Any': [
          'Why don\'t scientists trust atoms? Because they make up everything!',
          'Why did the scarecrow win an award? He was outstanding in his field!',
          'What do you call a bear with no teeth? A gummy bear!'
        ],
        'Programming': [
          'Why do Java developers wear glasses? Because they do not C!',
          'Why did the developer go broke? Because he used up all his cache!',
          'How many programmers does it take to change a light bulb? None, that\'s a hardware problem!'
        ],
        'Dark': [
          'I told my computer I needed a break, and now it won\'t stop sending me Kit-Kat ads.',
          'I\'m reading a book about anti-gravity. It\'s impossible to put down.'
        ],
        'Pun': [
          'Did you hear about the mathematician who\'s afraid of negative numbers? He will stop at nothing to avoid them!'
        ]
      };

      const fallbackArray = fallbackJokes[category] || fallbackJokes['Any'];
      joke = fallbackArray[Math.floor(Math.random() * fallbackArray.length)];
      jokeFormat = 'fallback';
    }

    await saveActivity('jokes', `Fetched ${category} joke`, { userId });

    res.json({ 
      success: true, 
      joke: joke || 'No joke available. Try again!', 
      category,
      format: jokeFormat
    });
  } catch (error) {
    console.error('Fetch joke error:', error);
    res.status(500).json({ error: 'Failed to fetch joke' });
  }
};

export const saveJoke = async (req, res) => {
  try {
    const { jokeText, jokeType } = req.body;
    const userId = req.session.user.id;

    const joke = new Joke({
      userId,
      jokeText,
      jokeType: jokeType || 'general'
    });

    await joke.save();
    await saveActivity('jokes', 'Saved a joke', { userId });

    res.json({ success: true, joke });
  } catch (error) {
    console.error('Save joke error:', error);
    res.status(500).json({ error: 'Failed to save joke' });
  }
};

export const toggleLikeJoke = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.session.user.id;

    const joke = await Joke.findOneAndUpdate(
      { _id: id, userId },
      { liked: { $not: '$liked' } },
      { new: true }
    );

    await saveActivity('jokes', joke.liked ? 'Liked a joke' : 'Unliked a joke', { userId });

    res.json({ success: true, joke });
  } catch (error) {
    console.error('Toggle like error:', error);
    res.status(500).json({ error: 'Failed to toggle like' });
  }
};

export const deleteJoke = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.session.user.id;

    await Joke.findOneAndDelete({ _id: id, userId });
    await saveActivity('jokes', 'Deleted a saved joke', { userId });

    res.json({ success: true });
  } catch (error) {
    console.error('Delete joke error:', error);
    res.status(500).json({ error: 'Failed to delete joke' });
  }
};

export default { getJokes, fetchRandomJoke, saveJoke, toggleLikeJoke, deleteJoke };
