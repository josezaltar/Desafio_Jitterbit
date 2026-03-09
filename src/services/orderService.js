const pool = require('../config/database');

/**
 * Faz o mapeamento (mapping) do JSON recebido
 * para o formato que será salvo no banco de dados.
 */
function mapRequestToOrder(body) {
  return {
    orderId: body.numeroPedido,           // numeroPedido -> orderId
    value: body.valorTotal,               // valorTotal   -> value
    creationDate: new Date(body.dataCriacao), // dataCriacao -> creationDate
    items: body.items.map((item) => ({
      productId: parseInt(item.idItem),   // idItem        -> productId (number)
      quantity: item.quantidadeItem,      // quantidadeItem -> quantity
      price: item.valorItem,              // valorItem      -> price
    })),
  };
}

// ─── CREATE ───────────────────────────────────────────────────────────────────

async function createOrder(body) {
  const { orderId, value, creationDate, items } = mapRequestToOrder(body);

  // Inicia uma transação: ou tudo é salvo, ou nada é salvo
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Insere o pedido na tabela Order
    await client.query(
      `INSERT INTO "Order" ("orderId", "value", "creationDate") VALUES ($1, $2, $3)`,
      [orderId, value, creationDate]
    );

    // Insere cada item na tabela Items
    for (const item of items) {
      await client.query(
        `INSERT INTO "Items" ("orderId", "productId", "quantity", "price") VALUES ($1, $2, $3, $4)`,
        [orderId, item.productId, item.quantity, item.price]
      );
    }

    await client.query('COMMIT');

    // Retorna o pedido no formato mapeado
    return { orderId, value, creationDate, items };
  } catch (err) {
    await client.query('ROLLBACK'); // Desfaz tudo se algo falhar
    throw err;
  } finally {
    client.release(); // Libera a conexão de volta para o pool
  }
}

// ─── READ ONE ─────────────────────────────────────────────────────────────────

async function getOrderById(orderId) {
  // Busca o pedido
  const orderResult = await pool.query(
    `SELECT * FROM "Order" WHERE "orderId" = $1`,
    [orderId]
  );

  if (orderResult.rows.length === 0) return null;

  // Busca os itens do pedido
  const itemsResult = await pool.query(
    `SELECT "productId", "quantity", "price" FROM "Items" WHERE "orderId" = $1`,
    [orderId]
  );

  return {
    ...orderResult.rows[0],
    items: itemsResult.rows,
  };
}

// ─── READ ALL ─────────────────────────────────────────────────────────────────

async function getAllOrders() {
  const ordersResult = await pool.query(`SELECT * FROM "Order" ORDER BY "creationDate" DESC`);

  // Para cada pedido, busca seus itens
  const orders = await Promise.all(
    ordersResult.rows.map(async (order) => {
      const itemsResult = await pool.query(
        `SELECT "productId", "quantity", "price" FROM "Items" WHERE "orderId" = $1`,
        [order.orderId]
      );
      return { ...order, items: itemsResult.rows };
    })
  );

  return orders;
}

// ─── UPDATE ───────────────────────────────────────────────────────────────────

async function updateOrder(orderId, body) {
  const { value, creationDate, items } = mapRequestToOrder({ ...body, numeroPedido: orderId });

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Atualiza os dados do pedido
    const result = await client.query(
      `UPDATE "Order" SET "value" = $1, "creationDate" = $2 WHERE "orderId" = $3 RETURNING *`,
      [value, creationDate, orderId]
    );

    if (result.rows.length === 0) {
      await client.query('ROLLBACK');
      return null;
    }

    // Deleta os itens antigos e reinsere os novos
    await client.query(`DELETE FROM "Items" WHERE "orderId" = $1`, [orderId]);

    for (const item of items) {
      await client.query(
        `INSERT INTO "Items" ("orderId", "productId", "quantity", "price") VALUES ($1, $2, $3, $4)`,
        [orderId, item.productId, item.quantity, item.price]
      );
    }

    await client.query('COMMIT');
    return { orderId, value, creationDate, items };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

// ─── DELETE ───────────────────────────────────────────────────────────────────

async function deleteOrder(orderId) {
  // O CASCADE no banco já deleta os itens automaticamente
  const result = await pool.query(
    `DELETE FROM "Order" WHERE "orderId" = $1 RETURNING *`,
    [orderId]
  );
  return result.rows.length > 0;
}

module.exports = { createOrder, getOrderById, getAllOrders, updateOrder, deleteOrder };