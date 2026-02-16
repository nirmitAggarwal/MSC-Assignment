import User from '../models/User.js';

export const getSettings = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const user = await User.findById(userId);

    res.render('settings', {
      user,
      theme: user.preferences.theme
    });
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ error: 'Failed to load settings' });
  }
};

export const updatePreferences = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const { theme, defaultCity, preferredUnits, notifications } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      {
        'preferences.theme': theme,
        'preferences.defaultCity': defaultCity,
        'preferences.preferredUnits': preferredUnits,
        'preferences.notifications': notifications
      },
      { new: true }
    );

    res.json({ success: true, user });
  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({ error: 'Failed to update preferences' });
  }
};

export default { getSettings, updatePreferences };
