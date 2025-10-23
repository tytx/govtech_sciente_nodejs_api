const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes/api');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});


app.use('/api', apiRoutes);
app.use(notFoundHandler);
app.use(errorHandler);


module.exports = app;
