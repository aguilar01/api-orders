const pool = require("../database");

// Criar pedido
exports.createOrder = async (req, res) => {
  try {
    const { numeroPedido, valorTotal, dataCriacao, items } = req.body;

    await pool.query(
      "INSERT INTO orders (orderId, value, creationDate) VALUES ($1,$2,$3)",
      [numeroPedido, valorTotal, dataCriacao]
    );

    for (const item of items) {
      await pool.query(
        "INSERT INTO items (orderId, productId, quantity, price) VALUES ($1,$2,$3,$4)",
        [numeroPedido, item.idItem, item.quantidadeItem, item.valorItem]
      );
    }

    res.status(201).json({ message: "Pedido criado com sucesso" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao criar pedido", error: error.message });
  }
};

// Buscar pedido
exports.getOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await pool.query(
      "SELECT * FROM orders WHERE orderId=$1",
      [id]
    );

    const items = await pool.query(
      "SELECT productId, quantity, price FROM items WHERE orderId=$1",
      [id]
    );

    if (order.rows.length === 0) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }

    res.json({
      order: order.rows[0],
      items: items.rows
    });

  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar pedido" });
  }
};

// Listar pedidos
exports.listOrders = async (req, res) => {
  try {
    const orders = await pool.query("SELECT * FROM orders");
    res.json(orders.rows);
  } catch (error) {
    res.status(500).json({ message: "Erro ao listar pedidos" });
  }
};

// Atualizar pedido
exports.updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { valorTotal } = req.body;

    await pool.query(
      "UPDATE orders SET value=$1 WHERE orderId=$2",
      [valorTotal, id]
    );

    res.json({ message: "Pedido atualizado com sucesso" });

  } catch (error) {
    res.status(500).json({ message: "Erro ao atualizar pedido" });
  }
};

// Deletar pedido
exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM items WHERE orderId=$1", [id]);
    await pool.query("DELETE FROM orders WHERE orderId=$1", [id]);

    res.json({ message: "Pedido deletado com sucesso" });

  } catch (error) {
    res.status(500).json({ message: "Erro ao deletar pedido" });
  }
};