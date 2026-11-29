const express = require('express');
const { reservas } = require('../data/mockData');
const { PUNTOS, sumarPuntos } = require('../utils/gamificacion');

const router = express.Router();

const FECHA_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const HORA_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

function esFechaValida(fecha) {
  if (!FECHA_REGEX.test(fecha)) return false;
  const d = new Date(`${fecha}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(fecha);
}

function validarReserva(body) {
  const errores = [];
  const { nombreCliente, fecha, hora, personas, juegoSolicitado } = body;

  if (typeof nombreCliente !== 'string' || !nombreCliente.trim()) {
    errores.push('El campo "nombreCliente" es obligatorio.');
  }
  if (typeof fecha !== 'string' || !fecha.trim()) {
    errores.push('El campo "fecha" es obligatorio.');
  } else if (!esFechaValida(fecha)) {
    errores.push('El campo "fecha" debe tener el formato AAAA-MM-DD.');
  }
  if (typeof hora !== 'string' || !hora.trim()) {
    errores.push('El campo "hora" es obligatorio.');
  } else if (!HORA_REGEX.test(hora)) {
    errores.push('El campo "hora" debe tener el formato HH:MM (24 horas).');
  }
  if (personas === undefined || personas === null || personas === '') {
    errores.push('El campo "personas" es obligatorio.');
  } else {
    const n = Number(personas);
    if (!Number.isInteger(n) || n < 1 || n > 12) {
      errores.push('El campo "personas" debe ser un número entero entre 1 y 12.');
    }
  }
  if (typeof juegoSolicitado !== 'string' || !juegoSolicitado.trim()) {
    errores.push('El campo "juegoSolicitado" es obligatorio.');
  }
  return errores;
}

/**
 * @swagger
 * /api/reservas:
 *   get:
 *     summary: Obtiene todas las reservas registradas
 *     tags: [Reservas]
 *     responses:
 *       200:
 *         description: Lista de reservas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Reserva'
 */
router.get('/', (req, res) => {
  res.status(200).json(reservas);
});

/**
 * @swagger
 * /api/reservas:
 *   post:
 *     summary: Crea una reserva y suma 50 puntos al usuario
 *     tags: [Reservas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NuevaReserva'
 *     responses:
 *       201:
 *         description: Reserva creada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Reserva creada con éxito. ¡Ganaste 50 puntos!
 *                 reserva:
 *                   $ref: '#/components/schemas/Reserva'
 *                 puntosGanados:
 *                   type: integer
 *                   example: 50
 *                 usuario:
 *                   $ref: '#/components/schemas/Usuario'
 *       400:
 *         description: Datos inválidos o incompletos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/', (req, res) => {
  const body = req.body || {};
  const errores = validarReserva(body);
  if (errores.length > 0) {
    return res.status(400).json({ error: 'Datos de reserva inválidos.', detalles: errores });
  }

  const nuevoId = reservas.length > 0 ? Math.max(...reservas.map((r) => r.id)) + 1 : 1;
  const reserva = {
    id: nuevoId,
    nombreCliente: body.nombreCliente.trim(),
    fecha: body.fecha,
    hora: body.hora,
    personas: Number(body.personas),
    juegoSolicitado: body.juegoSolicitado.trim(),
  };
  reservas.push(reserva);

  const usuario = sumarPuntos(PUNTOS.RESERVA);

  res.status(201).json({
    mensaje: `Reserva creada con éxito. ¡Ganaste ${PUNTOS.RESERVA} puntos!`,
    reserva,
    puntosGanados: PUNTOS.RESERVA,
    usuario,
  });
});

/**
 * @swagger
 * /api/reservas/{id}:
 *   delete:
 *     summary: Cancela y elimina una reserva por su ID
 *     tags: [Reservas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la reserva
 *     responses:
 *       200:
 *         description: Reserva eliminada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Reserva 1 cancelada correctamente.
 *                 reserva:
 *                   $ref: '#/components/schemas/Reserva'
 *       400:
 *         description: ID inválido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Reserva no encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'El ID de la reserva debe ser un número entero positivo.' });
  }
  const indice = reservas.findIndex((r) => r.id === id);
  if (indice === -1) {
    return res.status(404).json({ error: `No existe una reserva con ID ${id}.` });
  }
  const [eliminada] = reservas.splice(indice, 1);
  res.status(200).json({ mensaje: `Reserva ${id} cancelada correctamente.`, reserva: eliminada });
});

module.exports = router;
