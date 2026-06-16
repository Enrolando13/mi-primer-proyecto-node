const express = require('express');
const router = express.Router();
const tareas = require('./data');

// GET - Listar todas las tareas
router.get('/tareas', (req, res) => {
    res.status(200).json(tareas);
});

// GET por ID
router.get('/tareas/:id', (req, res) => {
    const tarea = tareas.find(t => t.id == req.params.id);

    if (!tarea) {
        return res.status(404).json({
            mensaje: 'Tarea no encontrada'
        });
    }

    res.status(200).json(tarea);
});

// POST - Crear tarea
router.post('/tareas', (req, res) => {

    const { titulo, descripcion, completada } = req.body;

    if (!titulo || descripcion === undefined || typeof completada !== 'boolean') {
        return res.status(400).json({
            mensaje: 'Datos inválidos'
        });
    }

    const nuevaTarea = {
        id: tareas.length + 1,
        titulo,
        descripcion,
        completada
    };

    tareas.push(nuevaTarea);

    res.status(201).json({
        mensaje: 'Tarea creada correctamente',
        tarea: nuevaTarea
    });
});

// PUT - Actualizar tarea
router.put('/tareas/:id', (req, res) => {

    const tarea = tareas.find(t => t.id == req.params.id);

    if (!tarea) {
        return res.status(404).json({
            mensaje: 'Tarea no encontrada'
        });
    }

    const { titulo, descripcion, completada } = req.body;

    if (!titulo || descripcion === undefined || typeof completada !== 'boolean') {
        return res.status(400).json({
            mensaje: 'Datos inválidos'
        });
    }

    tarea.titulo = titulo;
    tarea.descripcion = descripcion;
    tarea.completada = completada;

    res.status(200).json({
        mensaje: 'Tarea actualizada correctamente',
        tarea
    });
});

// DELETE - Eliminar tarea
router.delete('/tareas/:id', (req, res) => {

    const indice = tareas.findIndex(t => t.id == req.params.id);

    if (indice === -1) {
        return res.status(404).json({
            mensaje: 'Tarea no encontrada'
        });
    }

    const eliminada = tareas.splice(indice, 1);

    res.status(200).json({
        mensaje: 'Tarea eliminada correctamente',
        tarea: eliminada[0]
    });
});

module.exports = router;