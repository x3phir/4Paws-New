module.exports = (sequelize, DataTypes) => {
  const Kucing = sequelize.define('Kucing', {
    kucing_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    shelter_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'shelter',
        key: 'shelter_id'
      }
    },
    nama: DataTypes.STRING,
    usia: DataTypes.INTEGER,
    gender: DataTypes.STRING,
    lokasi: DataTypes.STRING,
    status: DataTypes.BOOLEAN,
    foto: DataTypes.STRING
  }, {
    tableName: 'kucing',
    timestamps: false
  });

  Kucing.associate = models => {
    Kucing.belongsTo(models.Shelter, { foreignKey: 'shelter_id' });
    Kucing.hasMany(models.Adopsi, { foreignKey: 'kucing_id' });
  };

  return Kucing;
};
