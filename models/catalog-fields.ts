import sequelize from 'sequelize';

const { DataTypes } = sequelize;

export const text = () => ({ type: DataTypes.TEXT, allowNull: false });
export const slug = () => ({ ...text(), unique: true });
export const foreignKey = () => ({ type: DataTypes.INTEGER, allowNull: false });
export const stock = () => integer(0, 999_999, true);
export const price = () => integer(1, 99_999_999, false);

export function integer(min: number, max: number, allowNull: boolean) {
  return {
    type: DataTypes.INTEGER,
    allowNull,
    validate: {
      withinRange(value: unknown) {
        if (value === null && allowNull) return;
        if (typeof value !== 'number' || !Number.isInteger(value) || value < min || value > max) {
          throw new Error('Integer outside catalog limits');
        }
      },
    },
  };
}
