module.exports = (sequelize, DataTypes) => {
  const Rescue = sequelize.define('Rescue', {
    rescue_id: {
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
    laporan_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'laporan_kucing',
        key: 'laporan_id'
      }
    },
    tanggal_rescue: DataTypes.DATE,
    status: DataTypes.BOOLEAN
  }, {
    tableName: 'rescue',
    timestamps: false
  });

  Rescue.associate = models => {
    Rescue.belongsTo(models.Shelter, { foreignKey: 'shelter_id' });
    Rescue.belongsTo(models.LaporanKucing, { foreignKey: 'laporan_id' });
  };

  return Rescue;
};
