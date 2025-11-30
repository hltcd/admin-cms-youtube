const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

const productsControllers = {
  getProducts: async (req, res) => {
    try {
      // Parse query params
      let page = parseInt(req.query.page, 10);
      let limit = parseInt(req.query.limit, 10);
      const search = req.query.search || '';

      // Validate params
      if (isNaN(page) || page < 1) page = 1;
      if (isNaN(limit) || limit < 1) limit = 10;
      if (limit > 100) limit = 100;

      const skip = (page - 1) * limit;

      // Sorting
      const sortBy = req.query.sortBy || 'id';
      const order = req.query.order === 'desc' ? 'desc' : 'asc';

      // Điều kiện filter theo tên
      const where = search
        ? {
            name: { contains: search, mode: 'insensitive' },
          }
        : {};

      // Fetch data + count
      const [products, total] = await Promise.all([
        prisma.product.findMany({
          skip,
          take: limit,
          orderBy: { [sortBy]: order },
          where,
          include: {
            category: {
              select: {
                name: true,
              },
            },
            colors: {
              select: {
                color: true,
                variants: {
                  select: {
                    size: true,
                    stock: true,
                    price: true,
                  },
                },
                images: {
                  select: {
                    imageUrl: true,
                    order: true,
                  },
                },
              },
            },
          },
        }),
        prisma.product.count({ where }),
      ]);

      res.json({
        data: products,
        meta: {
          total,
          page,
          limit,
          pageCount: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },
};

module.exports = productsControllers;
