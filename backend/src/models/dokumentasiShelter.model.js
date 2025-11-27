module.exports = (sequelize, DataTypes) => {
  const DokumentasiShelter = sequelize.define('DokumentasiShelter', {
    foto_id: {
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
    foto: DataTypes.STRING,
    keterangan: DataTypes.STRING,
    created_at: DataTypes.DATE
  }, {
    tableName: 'dokumentasi_shelter',
    timestamps: false
  });

  DokumentasiShelter.associate = models => {
    DokumentasiShelter.belongsTo(models.Shelter, { foreignKey: 'shelter_id' });
  };

  return DokumentasiShelter;
};
