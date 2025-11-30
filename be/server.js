const express = require('express');
require('dotenv').config();
const cors = require('cors'); // 👈 thêm dòng này
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors({ origin: '*' }));

app.get('/', (req, res) => {
  res.send('Clothing API is Running...');
});

app.use(routes);

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
