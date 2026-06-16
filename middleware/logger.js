class Logger {
  static requestLogger(req, res, next) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
    if (['POST', 'PUT', 'PATCH'].includes(req.method) && Object.keys(req.body || {}).length) {
      console.log('Request body:', JSON.stringify(req.body));
    }
    next();
  }
}

module.exports = Logger;
