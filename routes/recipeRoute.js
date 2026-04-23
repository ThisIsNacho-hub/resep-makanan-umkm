const express = require('express');
const router = express.Router();

/* Import Controller (Poin 12) */
const recipeControllers = require('../controllers/recipeControllers');

/* Import Middleware (Poin 11) */
const validateRecipe = require('../middlewares/validateRecipe');

/* Endpoint: Menampilkan semua resep (GET /resepUMKM) - Poin 10 */
router.get('/resepUMKM', recipeControllers.getAllRecipes);

/* Endpoint: Menambah resep baru (POST /resepUMKM) */
/* Kita sisipkan validateRecipe di sini sebelum controller */
router.post('/resepUMKM', validateRecipe, recipeControllers.createRecipe);

module.exports = router;