const express = require('express');
const { juegos } = require('../data/mockData');

const router = express.Router();

/**
 * @swagger
 * /api/juegos:
 *   get:
 *     summary: Lista el catálogo de juegos de mesa
 *     tags: [Juegos]
 *     parameters:
 *       - in: query
 *         name: categoria
 *         schema:
 *           type: string
 *         required: false
 *         description: Filtra por categoría (no distingue mayúsculas). Ej. Estrategia
 *         example: Estrategia
 *     responses:
 *       200:
 *         description: Lista de juegos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Juego'
 */
router.get('/', (req, res) => {
  const { categoria } = req.query;
  if (categoria) {
    const filtro = String(categoria).trim().toLowerCase();
    return res.status(200).json(juegos.filter((j) => j.categoria.toLowerCase() === filtro));
  }
  res.status(200).json(juegos);
});

module.exports = router;
