/* eslint-disable @typescript-eslint/no-require-imports */
const { categories, products, variants, initializePrices } = require('../lib/catalog-initial-state.cjs');

module.exports = {
  up(query) {
    return query.sequelize.transaction(async transaction => {
      const insert = (table, rows) => query.bulkInsert(table, rows, { transaction, returning: true });
      const ids = rows => new Map(rows.map(row => [row.slug, row.id]));
      const categoryIds = ids(await insert('categories', categories));
      const productIds = ids(await insert('products', products.map(({ category, ...product }) => ({
        ...initializePrices(product), category_id: categoryIds.get(category),
      }))));
      await insert('product_variants', variants.map(({ product, ...variant }) => ({
        ...variant, product_id: productIds.get(product),
      })));
    });
  },
  down() { throw new Error('Removing a potentially edited catalog is not supported'); },
};
