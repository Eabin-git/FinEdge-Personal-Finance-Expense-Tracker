const express = require('express');
const cors = require('cors');
require('dotenv').config({ path: './properties.env' });
const userRoutes = require('./routes/userRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const budgetRoutes = require('./routes/budgetRoutes');
const logger = require('./middleware/logger');
const rateLimiter = require('./middleware/rateLimiter');
const { ErrorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger.requestLogger);
app.use(rateLimiter.limitRequests);

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'Server is running',
    timestamp: new Date(),
    uptime: process.uptime(),
  });
});

app.use('/', userRoutes);
app.use('/', transactionRoutes);
app.use('/', budgetRoutes);

app.use(ErrorHandler.handle);

const port = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(port, () => {
    console.log(`server is running on port ${port}`);
  });
}


module.exports = app;

