const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const routes = require('./routes');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/flipr')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.use('/', routes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
