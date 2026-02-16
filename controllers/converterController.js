import { saveActivity } from '../middleware/activityLogger.js';
import User from '../models/User.js';

export const getConverter = (req, res) => {
  try {
    const user = req.session.user;
    res.render('tools/converter', {
      preferences: user?.preferences || {},
      theme: user?.preferences?.theme || 'dark'
    });
  } catch (error) {
    console.error('Get converter error:', error);
    res.status(500).json({ error: 'Failed to load converter' });
  }
};

export const convertLength = async (req, res) => {
  try {
    const { value, fromUnit, toUnit } = req.body;

    const lengthFactors = {
      km: 1000,
      miles: 1609.34,
      meters: 1,
      feet: 0.3048
    };

    const valueInMeters = value * lengthFactors[fromUnit];
    const result = valueInMeters / lengthFactors[toUnit];

    await saveActivity('converter', `Converted length: ${fromUnit} to ${toUnit}`, {
      userId: req.session.user.id,
      value,
      fromUnit,
      toUnit
    });

    res.json({ success: true, result: result.toFixed(4) });
  } catch (error) {
    console.error('Length conversion error:', error);
    res.status(500).json({ error: 'Conversion failed' });
  }
};

export const convertWeight = async (req, res) => {
  try {
    const { value, fromUnit, toUnit } = req.body;

    const weightFactors = {
      kg: 1,
      lbs: 0.453592,
      grams: 0.001
    };

    const valueInKg = value * weightFactors[fromUnit];
    const result = valueInKg / weightFactors[toUnit];

    await saveActivity('converter', `Converted weight: ${fromUnit} to ${toUnit}`, {
      userId: req.session.user.id,
      value,
      fromUnit,
      toUnit
    });

    res.json({ success: true, result: result.toFixed(4) });
  } catch (error) {
    console.error('Weight conversion error:', error);
    res.status(500).json({ error: 'Conversion failed' });
  }
};

export const convertTemperature = async (req, res) => {
  try {
    const { value, fromUnit, toUnit } = req.body;

    let result;

    if (fromUnit === toUnit) {
      result = value;
    } else if (fromUnit === 'celsius' && toUnit === 'fahrenheit') {
      result = (value * 9) / 5 + 32;
    } else if (fromUnit === 'fahrenheit' && toUnit === 'celsius') {
      result = ((value - 32) * 5) / 9;
    } else {
      return res.status(400).json({ error: 'Invalid conversion' });
    }

    await saveActivity('converter', `Converted temperature: ${fromUnit} to ${toUnit}`, {
      userId: req.session.user.id,
      value,
      fromUnit,
      toUnit
    });

    res.json({ success: true, result: result.toFixed(2) });
  } catch (error) {
    console.error('Temperature conversion error:', error);
    res.status(500).json({ error: 'Conversion failed' });
  }
};

export default {
  getConverter,
  convertLength,
  convertWeight,
  convertTemperature
};
