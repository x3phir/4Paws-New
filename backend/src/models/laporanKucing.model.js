module.exports = (sequelize, DataTypes) => {
  const LaporanKucing = sequelize.define('LaporanKucing', {
    laporan_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    pelapor_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'users',
        key: 'user_id'
      }
    },
    lokasi_detail: DataTypes.STRING,
    latitude: DataTypes.DECIMAL,
    longitude: DataTypes.DECIMAL,
    foto_kucing: DataTypes.STRING,
    kondisi: DataTypes.STRING,
    status: DataTypes.BOOLEAN,
    created_at: DataTypes.DATE
  }, {
    tableName: 'laporankucing',
    timestamps: false
  });

  LaporanKucing.associate = models => {
    LaporanKucing.belongsTo(models.Users, { foreignKey: 'pelapor_id' });
    LaporanKucing.hasOne(models.Rescue, { foreignKey: 'laporan_id' });
  };

  return LaporanKucing;
};
