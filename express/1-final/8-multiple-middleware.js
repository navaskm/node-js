const express = require('express');
const logger = require('./logger');
const authorize = require('./authorize');
const app = express();

app.use([logger, authorize ]);

app.get('/', (req,res)=>{
  res.send('Home');
});

app.get('/about', (req,res) => {
  res.send('About Page');
});

app.get('/api/products', (req,res) => {
  res.send('products')
});

app.get('/api/item', (req,res) => {
  console.log(req.user)
  res.send('item')
});

app.listen(4000, ()=>{
  console.log('server is listening on port 4000...')
});