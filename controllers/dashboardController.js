import Activity from '../models/Activity.js';
import User from '../models/User.js';
import Todo from '../models/Todo.js';
import Note from '../models/Note.js';
import UrlShortener from '../models/UrlShortener.js';
import ToolState from '../models/ToolState.js';

export const getDashboard = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const user = await User.findById(userId);

    // Get recently used tools
    const recentActivities = await Activity.aggregate([
      { $match: { userId: userId } },
      { $group: { _id: '$toolName', count: { $sum: 1 }, lastUsed: { $max: '$timestamp' } } },
      { $sort: { lastUsed: -1 } },
      { $limit: 4 }
    ]);

    // Get today's usage
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayActivities = await Activity.countDocuments({
      userId: userId,
      timestamp: { $gte: today }
    });

    // Get pending todos
    const pendingTodos = await Todo.countDocuments({
      userId: userId,
      completed: false
    });

    // Get total notes
    const totalNotes = await Note.countDocuments({ userId: userId });

    // Get saved tool states
    const toolStates = await ToolState.find({ userId: userId });

    res.render('dashboard', {
      user,
      recentActivities,
      todayActivities,
      pendingTodos,
      totalNotes,
      toolStates,
      theme: user.preferences.theme
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).render('error', { error: 'Failed to load dashboard' });
  }
};

export const getAnalytics = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const user = await User.findById(userId);

    // Tool usage stats
    const toolStats = await Activity.aggregate([
      { $match: { userId: userId } },
      {
        $group: {
          _id: '$toolName',
          count: { $sum: 1 },
          totalDuration: { $sum: '$duration' }
        }
      },
      { $sort: { count: -1 } }
    ]);

    // Weekly usage
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const weeklyUsage = await Activity.aggregate([
      {
        $match: {
          userId: userId,
          timestamp: { $gte: sevenDaysAgo }
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Most used tool
    const mostUsedTool = toolStats[0] || { _id: 'N/A', count: 0 };

    res.render('analytics', {
      user,
      toolStats,
      weeklyUsage,
      mostUsedTool,
      theme: user.preferences.theme
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).render('error', { error: 'Failed to load analytics' });
  }
};

export default { getDashboard, getAnalytics };
