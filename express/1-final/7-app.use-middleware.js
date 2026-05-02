const express = require('express');
const logger = require('./logger');
const app = express();

// TAKE ALL ROUTES
app.use(logger);

// TAKE ONLY /api ROUTES
// app.use('/api', logger);

app.get('/', (req,res)=>{
  // logger(req,res)
  res.send('Home');
});

app.get('/about', (req,res) => {
  res.send('About Page')
});

// TAKE AFTER THIS LINE ALL ROUTES
// app.use(logger);

app.get('/api/products', (req,res) => {
  res.send('products')
});

app.get('/api/item', (req,res) => {
  res.send('item')
});

app.listen(4000, ()=>{
  console.log('server is listening on port 4000...')
});