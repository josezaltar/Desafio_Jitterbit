const orderService = require('../services/orderService');

// POST /order — Cria um novo pedido
async function create(req, res) {
  try {
    const { numeroPedido, valorTotal, dataCriacao, items } = req.body;

    // Validação dos campos obrigatórios
    if (!numeroPedido || !valorTotal || !dataCriacao || !items || items.length === 0) {
      return res.status(400).json({ error: 'Campos obrigatórios ausentes.' });
    }

    const order = await orderService.createOrder(req.body);
    return res.status(201).json(order); // 201 = Created
  } catch (err) {
    // Erro de chave duplicada no PostgreSQL
    if (err.code === '23505') {
      return res.status(409).json({ error: 'Pedido com esse número já existe.' });
    }
    console.error(err);
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
}

// GET /order/:orderId — Busca um pedido pelo ID
async function getOne(req, res) {
  try {
    const order = await orderService.getOrderById(req.params.orderId);
    if (!order) {
      return res.status(404).json({ error: 'Pedido não encontrado.' });
    }
    return res.status(200).json(order);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
}

// GET /order/list — Lista todos os pedidos
async function getAll(req, res) {
  try {
    const orders = await orderService.getAllOrders();
    return res.status(200).json(orders);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
}

// PUT /order/:orderId — Atualiza um pedido
async function update(req, res) {
  try {
    const order = await orderService.updateOrder(req.params.orderId, req.body);
    if (!order) {
      return res.status(404).json({ error: 'Pedido não encontrado.' });
    }
    return res.status(200).json(order);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
}

// DELETE /order/:orderId — Deleta um pedido
async function remove(req, res) {
  try {
    const deleted = await orderService.deleteOrder(req.params.orderId);
    if (!deleted) {
      return res.status(404).json({ error: 'Pedido não encontrado.' });
    }
    return res.status(200).json({ message: 'Pedido deletado com sucesso.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
}

module.exports = { create, getOne, getAll, update, remove };