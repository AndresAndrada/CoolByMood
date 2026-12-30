import sequelize, { type Sequelize } from 'sequelize';

export function defineProduct(db: Sequelize, fields: typeof import('../catalog-fields')) {
  return db.define('Product', {
    slug: fields.slug(),
    name: fields.text(),
    categoryId: fields.foreignKey(),
    img: { type: sequelize.DataTypes.TEXT, allowNull: true },
    shortDescription: fields.text(),
    price: fields.price(),
    priceQuantity: fields.price(),
    stock: fields.stock(),
    promoPrice: sequelize.DataTypes.INTEGER,
  }, { tableName: 'products', underscored: true });
}
