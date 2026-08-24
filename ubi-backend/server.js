const express = require('express');
const cors = require('cors');
require('dotenv').config();


const ubiRoutes = require('./src/routes/ubi.routes');

const app = express();

app.use(cors());
app.use(express.json());


app.use('/api', ubiRoutes);

const PORT = process.env.PORT || 5005;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});