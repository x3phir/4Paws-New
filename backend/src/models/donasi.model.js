module.exports = (sequelize, DataTypes) => {
  const Donasi = sequelize.define('Donasi', {
    donasi_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    donatur_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'users',
        key: 'user_id'
      }
    },
    shelter_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'shelter',
        key: 'shelter_id'
      }
    },
    nominal_donasi: DataTypes.DOUBLE,
    bukti_transfer: DataTypes.STRING,
    tanggal_donasi: DataTypes.DATE
  }, {
    tableName: 'donasi',
    timestamps: false
  });

  Donasi.associate = models => {
    Donasi.belongsTo(models.Users, { foreignKey: 'donatur_id' });
    Donasi.belongsTo(models.Shelter, { foreignKey: 'shelter_id' });
  };

  return Donasi;
};
