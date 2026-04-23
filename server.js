const express = require('express');
const app = express();
const recipeRoutes = require('./routes/recipeRoute');

require('dotenv').config();
const port = process.env.PORT || 5000;

app.use(express.json()); /* Agar bisa membaca body JSON */

/* Route dengan prefix API */
app.use('/api', recipeRoutes);

app.listen(3000, () => {
    console.log('Server running on port 3000');
});