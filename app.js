require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 API CRUD funcionando',
    endpoints: {
      create: 'POST /api/users',
      readAll: 'GET /api/users',
      readOne: 'GET /api/users/:id',
      update: 'PUT /api/users/:id',
      delete: 'DELETE /api/users/:id'
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
