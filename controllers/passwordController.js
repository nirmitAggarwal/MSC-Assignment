import { saveActivity } from '../middleware/activityLogger.js';

// Password generator controller
export const getPasswordGenerator = (req, res) => {
  try {
    res.render('tools/password-generator', { theme: req.user?.preferences?.theme || 'dark' });
  } catch (error) {
    console.error('Get password generator error:', error);
    res.status(500).json({ error: 'Failed to load password generator' });
  }
};

export const generatePassword = async (req, res) => {
  try {
    const { length, useUppercase, useLowercase, useNumbers, useSymbols } = req.body;
    const userId = req.session.user.id;

    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let characters = '';
    if (useUppercase) characters += uppercase;
    if (useLowercase) characters += lowercase;
    if (useNumbers) characters += numbers;
    if (useSymbols) characters += symbols;

    if (!characters) characters = lowercase + numbers;

    let password = '';
    for (let i = 0; i < length; i++) {
      password += characters.charAt(Math.floor(Math.random() * characters.length));
    }

    await saveActivity('password-gen', 'Generated password', {
      userId,
      length,
      options: { useUppercase, useLowercase, useNumbers, useSymbols }
    });

    res.json({ success: true, password });
  } catch (error) {
    console.error('Generate password error:', error);
    res.status(500).json({ error: 'Failed to generate password' });
  }
};

export default { getPasswordGenerator, generatePassword };
