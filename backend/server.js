const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/vendors', require('./routes/vendors'));
app.use('/api/stalls', require('./routes/stalls'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/reports', require('./routes/reports'));
app.use('/api/notes', require('./routes/notes'));
app.use('/api/qrpayment', require('./routes/qrpayment'));

app.get('/api/health', (req, res) => res.json({ status: 'Vendora API is running.' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Vendora backend running on http://localhost:${PORT}`);
});