/* eslint-disable @typescript-eslint/no-require-imports */
const fields = require('./catalog-fields.ts');
const { defineCategory } = require('./category/Category.ts');
const { defineProduct } = require('./product/Product.ts');
const { defineProductVariant } = require('./product-variant/ProductVariant.ts');

function defineCatalog(db) {
  const Category = defineCategory(db, fields);
  const Product = defineProduct(db, fields);
  const ProductVariant = defineProductVariant(db, fields);

  Category.hasMany(Product, { foreignKey: 'categoryId' });
  Product.belongsTo(Category, { foreignKey: 'categoryId' });
  Product.hasMany(ProductVariant, { foreignKey: 'productId' });
  ProductVariant.belongsTo(Product, { foreignKey: 'productId' });
  return { Category, Product, ProductVariant };
}
module.exports = { defineCatalog };
