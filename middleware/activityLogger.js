import Activity from '../models/Activity.js';

export const logActivity = async (req, res, next) => {
  try {
    if (req.user) {
      req.activityStart = Date.now();
    }
    next();
  } catch (error) {
    console.error('Activity logging middleware error:', error);
    next();
  }
};

export const saveActivity = async (toolName, action, details = {}, duration = 0) => {
  try {
    // This will be called from controllers
    return await Activity.create({
      userId: details.userId,
      toolName,
      action,
      details: { ...details },
      duration
    });
  } catch (error) {
    console.error('Error saving activity:', error);
  }
};

export default logActivity;
