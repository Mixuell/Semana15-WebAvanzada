const { Category } = require('../models');

const getCategories = async (_req, res) => {
  try {
    const categories = await Category.findAll({ order: [['nombre', 'ASC']] });
    return res.json(categories);
  } catch (error) {
    return res.status(500).json({ message: 'Error al listar categorias', error: error.message });
  }
};

module.exports = {
  getCategories,
};
