import sequelize, { type Sequelize } from 'sequelize';

export function defineCategory(db: Sequelize, fields: typeof import('../catalog-fields')) {
  return db.define('Category', {
    slug: fields.slug(),
    name: fields.text(),
    minQuantity: fields.integer(1, 9_999, true),
    quantityPricingActive: { type: sequelize.DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  }, { tableName: 'categories', underscored: true });
}
