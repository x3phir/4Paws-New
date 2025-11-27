module.exports = (sequelize, DataTypes) => {
    const Adopsi = sequelize.define('Adopsi', {
        adopsi_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        adopter_id: {
            type: DataTypes.INTEGER,
            references: {
                model: 'users',
                key: 'user_id'
            }
        },
        kucing_id: {
            type: DataTypes.INTEGER,
            references: {
                model: 'kucing',
                key: 'kucing_id'
            }
        },
        tanggal_pengajuan: DataTypes.DATE,
        status: DataTypes.BOOLEAN
    }, {
        tableName: 'adopsi',
        timestamps: false
    });

    Adopsi.associate = models => {
        Adopsi.belongsTo(models.Users, { foreignKey: 'adopter_id' });
        Adopsi.belongsTo(models.Kucing, { foreignKey: 'kucing_id' });
        Adopsi.hasOne(models.AdopterDetail, { foreignKey: 'adopsi_id' });
    };

    return Adopsi;
};
