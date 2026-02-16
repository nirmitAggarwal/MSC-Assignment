import UrlShortener from '../models/UrlShortener.js';
import { saveActivity } from '../middleware/activityLogger.js';

export const getUrls = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const urls = await UrlShortener.find({ userId }).sort({ createdAt: -1 });

    if (req.xhr || req.headers.accept.includes('application/json')) {
      return res.json({ urls });
    }

    res.render('tools/urlshortener', { urls, theme: req.user?.preferences?.theme || 'dark' });
  } catch (error) {
    console.error('Get URLs error:', error);
    res.status(500).json({ error: 'Failed to fetch URLs' });
  }
};

export const shortenUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;
    const userId = req.session.user.id;

    if (!originalUrl) {
      return res.status(400).json({ error: 'URL is required' });
    }

    const url = new UrlShortener({
      userId,
      originalUrl
    });

    await url.save();
    await saveActivity('url-shortener', 'Shortened URL', { userId, url: originalUrl });

    const shortUrl = `${req.protocol}://${req.get('host')}/s/${url.shortCode}`;

    res.json({ success: true, url: { ...url.toObject(), shortUrl } });
  } catch (error) {
    console.error('Shorten URL error:', error);
    res.status(500).json({ error: 'Failed to shorten URL' });
  }
};

export const redirectShortUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await UrlShortener.findOneAndUpdate(
      { shortCode },
      { $inc: { clicks: 1 } },
      { new: true }
    );

    if (!url) {
      return res.status(404).render('404', { message: 'Short URL not found' });
    }

    // Log activity if user is authenticated
    if (req.session?.user) {
      await saveActivity('url-shortener', 'Accessed shortened URL', {
        userId: req.session.user.id,
        url: url.originalUrl
      });
    }

    res.redirect(url.originalUrl);
  } catch (error) {
    console.error('Redirect error:', error);
    res.status(500).render('error', { error: 'Failed to redirect' });
  }
};

export const deleteUrl = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.session.user.id;

    await UrlShortener.findOneAndDelete({ _id: id, userId });
    await saveActivity('url-shortener', 'Deleted shortened URL', { userId });

    res.json({ success: true });
  } catch (error) {
    console.error('Delete URL error:', error);
    res.status(500).json({ error: 'Failed to delete URL' });
  }
};

export default { getUrls, shortenUrl, redirectShortUrl, deleteUrl };
