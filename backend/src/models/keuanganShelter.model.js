module.exports = (sequelize, DataTypes) => {
  const KeuanganShelter = sequelize.define('KeuanganShelter', {
    keuangan_id: {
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
    tanggal: DataTypes.DATE,
    pemasukan_donasi: DataTypes.DOUBLE,
    pemasukan_perawatan: DataTypes.DOUBLE,
    pemasukan_penitipan: DataTypes.DOUBLE,
    pengeluaran_makanan: DataTypes.DOUBLE,
    pengeluaran_obat: DataTypes.DOUBLE,
    pengeluaran_operasional: DataTypes.DOUBLE
  }, {
    tableName: 'keuanganshelter',
    timestamps: false
  });

  KeuanganShelter.associate = models => {
    KeuanganShelter.belongsTo(models.Shelter, { foreignKey: 'shelter_id' });
  };

  return KeuanganShelter;
};
