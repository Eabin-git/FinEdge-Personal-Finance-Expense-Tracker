const { AppError } = require('./errorHandler');

const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 80;
const ipStore = new Map();

class RateLimiter {
  static limitRequests(req, res, next) {
    const ip = req.ip || req.connection.remoteAddress || 'unknown';
    const now = Date.now();
    const record = ipStore.get(ip) || { count: 0, expiresAt: now + RATE_LIMIT_WINDOW_MS };

    if (now > record.expiresAt) {
      record.count = 0;
      record.expiresAt = now + RATE_LIMIT_WINDOW_MS;
    }

    record.count += 1;
    ipStore.set(ip, record);

    res.setHeader('X-RateLimit-Limit', MAX_REQUESTS_PER_WINDOW);
    res.setHeader('X-RateLimit-Remaining', Math.max(0, MAX_REQUESTS_PER_WINDOW - record.count));
    res.setHeader('X-RateLimit-Reset', Math.ceil(record.expiresAt / 1000));

    if (record.count > MAX_REQUESTS_PER_WINDOW) {
      return next(new AppError(429, 'Too many requests, please try again later.'));
    }

    next();
  }
}

module.exports = RateLimiter;
