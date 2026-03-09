const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// ATENÇÃO: A rota /list precisa vir ANTES de /:orderId
// senão o Express interpretaria "list" como um orderId
router.get('/list', orderController.getAll);

router.post('/', orderController.create);           // POST   /order
router.get('/:orderId', orderController.getOne);    // GET    /order/:orderId
router.put('/:orderId', orderController.update);    // PUT    /order/:orderId
router.delete('/:orderId', orderController.remove); // DELETE /order/:orderId

module.exports = router;