module.exports = (sequelize, DataTypes) => {
  const Shelter = sequelize.define('Shelter', {
    shelter_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    owner_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'users',
        key: 'user_id'
      }
    },
    nama_shelter: DataTypes.STRING,
    alamat: DataTypes.STRING,
    tahun_berdiri: DataTypes.DATE,
    instagram: DataTypes.STRING,
    no_telp: DataTypes.STRING,
    total_kucing: DataTypes.INTEGER,
    total_rescue: DataTypes.INTEGER,
    total_dirawat: DataTypes.INTEGER,
    total_adopsi: DataTypes.INTEGER,
    foto_shelter: DataTypes.STRING
  }, {
    tableName: 'shelter',
    timestamps: false
  });

  Shelter.associate = models => {
    Shelter.belongsTo(models.Users, { foreignKey: 'owner_id', as: 'owner' });
    // Shelter.hasMany(models.DokumentasiShelter, { foreignKey: 'shelter_id' });
    Shelter.hasMany(models.KeuanganShelter, { foreignKey: 'shelter_id' });
    Shelter.hasMany(models.Kucing, { foreignKey: 'shelter_id' });
    Shelter.hasMany(models.Donasi, { foreignKey: 'shelter_id' });
    Shelter.hasMany(models.Rescue, { foreignKey: 'shelter_id' });
  };

  return Shelter;
};
