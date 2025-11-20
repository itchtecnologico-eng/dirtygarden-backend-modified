const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const authRoutes = require('./routes/auth');
const usersRoutes = require('./routes/users');
const contractsRoutes = require('./routes/contracts');
const favoritesRoutes = require('./routes/favorites');
const messagesRoutes = require('./routes/messages');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => res.send('DirtyGarden Backend funcionando'));

app.use('/auth', authRoutes);
app.use('/users', usersRoutes);
app.use('/contracts', contractsRoutes);
app.use('/favorites', favoritesRoutes);
app.use('/messages', messagesRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Servidor corriendo en puerto ' + port));