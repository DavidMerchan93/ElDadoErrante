const express = require('express');
const { newsletter } = require('../data/mockData');
const { PUNTOS, sumarPuntos } = require('../utils/gamificacion');

const router = express.Router();

const CORREO_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * @swagger
 * /api/newsletter:
 *   post:
 *     summary: Registra un correo en el boletín y suma 20 puntos al usuario
 *     tags: [Newsletter]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [correo]
 *             properties:
 *               correo:
 *                 type: string
 *                 format: email
 *                 example: aventurero@correo.com
 *     responses:
 *       201:
 *         description: Correo registrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: ¡Suscripción exitosa! Ganaste 20 puntos.
 *                 correo:
 *                   type: string
 *                 puntosGanados:
 *                   type: integer
 *                   example: 20
 *                 usuario:
 *                   $ref: '#/components/schemas/Usuario'
 *       400:
 *         description: Correo vacío, con formato inválido o ya registrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/', (req, res) => {
  const { correo } = req.body || {};

  if (typeof correo !== 'string' || !correo.trim()) {
    return res.status(400).json({ error: 'El campo "correo" es obligatorio.' });
  }
  const normalizado = correo.trim().toLowerCase();
  if (!CORREO_REGEX.test(normalizado)) {
    return res.status(400).json({ error: 'El correo no tiene un formato válido.' });
  }
  if (newsletter.some((s) => s.correo === normalizado)) {
    return res.status(400).json({ error: 'Este correo ya está suscrito al boletín.' });
  }

  newsletter.push({ id: newsletter.length + 1, correo: normalizado, fecha: new Date().toISOString() });
  const usuario = sumarPuntos(PUNTOS.NEWSLETTER);

  res.status(201).json({
    mensaje: `¡Suscripción exitosa! Ganaste ${PUNTOS.NEWSLETTER} puntos.`,
    correo: normalizado,
    puntosGanados: PUNTOS.NEWSLETTER,
    usuario,
  });
});

module.exports = router;
