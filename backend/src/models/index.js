const { Sequelize } = require('sequelize');
const config = require('../config/database');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(
    dbConfig.database,
    dbConfig.username,
    dbConfig.password,
    {
        host: dbConfig.host,
        port: dbConfig.port,
        dialect: dbConfig.dialect,
        logging: dbConfig.logging,
        dialectOptions: dbConfig.dialectOptions || {}
    }
);

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
// export both 'Users' and singular 'User' keys for compatibility
db.Users = require('./user.model')(sequelize, Sequelize);
// legacy/singular alias
db.User = db.Users;
db.Shelter = require('./shelter.model')(sequelize, Sequelize);
db.Kucing = require('./kucing.model')(sequelize, Sequelize);
db.LaporanKucing = require('./laporanKucing.model')(sequelize, Sequelize);
db.Donasi = require('./donasi.model')(sequelize, Sequelize);
db.Adopsi = require('./adopsi.model')(sequelize, Sequelize);
db.AdopterDetail = require('./adopterDetail.model')(sequelize, Sequelize);
db.KeuanganShelter = require('./keuanganShelter.model')(sequelize, Sequelize);
db.Rescue = require('./rescue.model')(sequelize, Sequelize);

// Define associations
Object.keys(db).forEach(modelName => {
    if (db[modelName].associate) {
        db[modelName].associate(db);
    }
});

module.exports = db;