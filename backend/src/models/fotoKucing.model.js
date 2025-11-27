module.exports = (sequelize, DataTypes) => {
  const FotoKucing = sequelize.define("FotoKucing", {
    foto_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    kucing_id: DataTypes.INTEGER,
    url_foto: DataTypes.STRING,
  }, {
    tableName: "foto_kucing",
    timestamps: true,
  });

  FotoKucing.associate = (models) => {
    FotoKucing.belongsTo(models.Kucing, { foreignKey: "kucing_id" });
  };

  return FotoKucing;
};
