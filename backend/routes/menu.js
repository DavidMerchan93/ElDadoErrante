const express = require('express');
const { menu } = require('../data/mockData');

const router = express.Router();

/**
 * @swagger
 * /api/menu:
 *   get:
 *     summary: Lista los productos de cafetería y snacks
 *     tags: [Menú]
 *     responses:
 *       200:
 *         description: Lista de productos del menú
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ProductoMenu'
 */
router.get('/', (req, res) => {
  res.status(200).json(menu);
});

module.exports = router;
