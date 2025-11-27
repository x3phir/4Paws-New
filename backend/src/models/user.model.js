module.exports = (sequelize, DataTypes) => {
    const Users = sequelize.define('Users', {
        user_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nama_lengkap: DataTypes.STRING,
        email: DataTypes.STRING,
        password: DataTypes.STRING,
        no_telp: DataTypes.STRING,
        alamat: DataTypes.STRING,
        is_admin: DataTypes.BOOLEAN
    }, {
        tableName: 'users',
        timestamps: false
    });

    Users.associate = models => {
        Users.hasMany(models.Donasi, { foreignKey: 'donatur_id' });
        Users.hasMany(models.LaporanKucing, { foreignKey: 'pelapor_id' });
        Users.hasMany(models.Adopsi, { foreignKey: 'adopter_id' });
    };

    return Users;
};
