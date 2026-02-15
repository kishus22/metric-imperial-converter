'use strict';

const express     = require('express');
const bodyParser  = require('body-parser');
const cors        = require('cors');
require('dotenv').config();

const apiRoutes = require('./routes/api.js');

let app = express();

app.use('/public', express.static(process.cwd() + '/public'));

app.use(cors({origin: '*'}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// index
app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// api
apiRoutes(app);

// 404
app.use(function(req, res) {
  res.status(404).type('text').send('Not Found');
});

const port = process.env.PORT || 3000;

app.listen(port, function () {
  console.log('Listening on port ' + port);
});

module.exports = app;
