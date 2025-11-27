require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Static files untuk upload
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Database connection test
const db = require('./models');
db.sequelize.authenticate()
  .then(() => console.log('✅ Database connected successfully'))
  .catch(err => console.error('❌ Database connection error:', err));

// Fix sequences for serial primary keys if needed to avoid duplicate key errors
db.sequelize.authenticate()
  .then(async () => {
    try {
      const fixSql = async (table, pk) => {
        // set sequence to max(pk)+1
        const seqSql = `SELECT setval(pg_get_serial_sequence('${table}', '${pk}'), COALESCE(MAX(${pk}),0) + 1, false) FROM ${table};`;
        await db.sequelize.query(seqSql);
        console.log(`🔧 Sequence for ${table}.${pk} adjusted`);
      };

      // Adjust known sequences
      await fixSql('donasi', 'donasi_id');
      await fixSql('laporankucing', 'laporan_id');
      await fixSql('adopsi', 'adopsi_id');
      await fixSql('keuanganshelter', 'keuangan_id');
    } catch (err) {
      console.warn('⚠️ Failed to adjust sequences automatically:', err.message || err);
    }
  })
  .catch(() => {/* ignore second auth */ });

// Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/shelter', require('./routes/shelter.routes'));
app.use('/api/kucing', require('./routes/kucing.routes'));
app.use('/api/laporan', require('./routes/laporan.routes'));
app.use('/api/donasi', require('./routes/donasi.routes'));
app.use('/api/adopsi', require('./routes/adopsi.routes'));
app.use('/api/user', require('./routes/users.routes'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});