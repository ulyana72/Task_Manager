const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/tasksController');

router.get('/', ctrl.getAllTasks);
router.post('/', ctrl.createTask);
router.put('/:id', ctrl.updateTaskStatus);
router.delete('/:id', ctrl.deleteTask);

module.exports = router;