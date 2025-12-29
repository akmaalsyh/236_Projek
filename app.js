const express = require('express');
const app = express();

app.use(express.json());

app.use('/api', require('./routes/auth'));
app.use('/api', require('./routes/reservasi'));
app.use('/api', require('./routes/ruangan'));

module.exports = app;
