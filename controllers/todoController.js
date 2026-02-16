import Todo from '../models/Todo.js';
import { saveActivity } from '../middleware/activityLogger.js';

export const getTodos = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const todos = await Todo.find({ userId }).sort({ createdAt: -1 });
    
    if (req.xhr || req.headers.accept.includes('application/json')) {
      return res.json({ todos });
    }
    
    res.render('tools/todo', { todos, theme: req.user?.preferences?.theme || 'dark' });
  } catch (error) {
    console.error('Get todos error:', error);
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
};

export const createTodo = async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;
    const userId = req.session.user.id;

    const todo = new Todo({
      userId,
      title,
      description,
      priority: priority || 'medium',
      dueDate: dueDate || null
    });

    await todo.save();
    await saveActivity('todo', 'Created task', { userId, title });

    res.json({ success: true, todo });
  } catch (error) {
    console.error('Create todo error:', error);
    res.status(500).json({ error: 'Failed to create todo' });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed, priority, dueDate } = req.body;
    const userId = req.session.user.id;

    const todo = await Todo.findOneAndUpdate(
      { _id: id, userId },
      { title, description, completed, priority, dueDate, updatedAt: Date.now() },
      { new: true }
    );

    await saveActivity('todo', `Updated task: ${completed ? 'marked complete' : 'updated'}`, {
      userId,
      title
    });

    res.json({ success: true, todo });
  } catch (error) {
    console.error('Update todo error:', error);
    res.status(500).json({ error: 'Failed to update todo' });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.session.user.id;

    await Todo.findOneAndDelete({ _id: id, userId });
    await saveActivity('todo', 'Deleted task', { userId });

    res.json({ success: true });
  } catch (error) {
    console.error('Delete todo error:', error);
    res.status(500).json({ error: 'Failed to delete todo' });
  }
};

export default { getTodos, createTodo, updateTodo, deleteTodo };
