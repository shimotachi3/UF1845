// server.js
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Connexió MongoDB (ajusta la URI a la teva BD)
mongoose.connect('mongodb://127.0.0.1:27017/uf1845', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("✅ Connectat a MongoDB"))
  .catch(err => console.error("❌ Error de connexió a MongoDB:", err));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Views
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Rutes
const apartmentsRoutes = require('./routes/apartments');
app.use('/', apartmentsRoutes);

// Inici servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor en marxa a http://localhost:${PORT}`);
});
