const express = require('express');
const router = express.Router();

// Importando os Controllers
const CreateFileController = require('../app/Controllers/CreateFileController');
const DeleteFileController = require('../app/Controllers/DeleteFileController');

// Definição das rotas
router.post('/files', CreateFileController.handle);
router.delete('/files/:name', DeleteFileController.handle);

module.exports = router;