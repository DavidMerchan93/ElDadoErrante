const express = require('express');
const { usuarios } = require('../data/mockData');

const router = express.Router();

/**
 * @swagger
 * /api/usuarios/{id}:
 *   get:
 *     summary: Retorna el perfil, los puntos acumulados y el rango actual
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario
 *         example: 1
 *     responses:
 *       200:
 *         description: Perfil del usuario
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Usuario'
 *       404:
 *         description: Usuario no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const usuario = usuarios.find((u) => u.id === id);
  if (!usuario) {
    return res.status(404).json({ error: `No existe un usuario con ID ${req.params.id}.` });
  }
  res.status(200).json(usuario);
});

module.exports = router;
