const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors'); 
const path = require('path'); 

dotenv.config(); 

const app = express(); 

app.use(cors()); 
app.use(express.json()); 

connectDB();

app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/orders', require('./routes/orders'));


app.use(express.static(path.join(__dirname, '../farmfresh-frontend')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../farmfresh-frontend', 'index.html'));
});

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
