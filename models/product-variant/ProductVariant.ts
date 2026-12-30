import type { Sequelize } from 'sequelize';

export function defineProductVariant(db: Sequelize, fields: typeof import('../catalog-fields')) {
  return db.define('ProductVariant', {
    productId: fields.foreignKey(),
    key: fields.text(),
    label: fields.text(),
    stock: fields.stock(),
  }, {
    tableName: 'product_variants',
    underscored: true,
    indexes: [{ unique: true, fields: ['product_id', 'key'] }],
  });
}
