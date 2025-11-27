module.exports = (sequelize, DataTypes) => {
  const AdopterDetail = sequelize.define('AdopterDetail', {
    adopter_detail_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    adopsi_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'adopsi',
        key: 'adopsi_id'
      }
    },
    nama_lengkap: DataTypes.STRING,
    pekerjaan: DataTypes.STRING,
    umur: DataTypes.INTEGER,
    no_telp: DataTypes.STRING,
    alamat: DataTypes.STRING,
    foto_ktp: DataTypes.STRING
  }, {
    tableName: 'adopter_detail',
    timestamps: false
  });

  AdopterDetail.associate = models => {
    AdopterDetail.belongsTo(models.Adopsi, { foreignKey: 'adopsi_id' });
  };

  return AdopterDetail;
};
