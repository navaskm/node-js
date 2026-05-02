const express = require('express');
const path = require('path');
const app = express();

app.use(express.static('./public'));

app.get('/', (req,res) => {
  console.log('user hit the resource');
  res.status(200).send('hello world');
});

app.get('/about', (req,res) => {
  console.log('user hit the about resource');
  res.status(200).send('About page')
});

app.get('/navigation', (req,res) => {
  res.sendFile(path.resolve(__dirname, './navigation-bar/index.html'));
});

// app.all('*', (req,res)=>{
//   res.status(404).send('<h1>Page not fount</h1>')
// })
app.use((req,res) => {
  res.status(404).send('<h1>Page not fount</h1>')
});

app.listen(4000, () => {
  console.log('server is listening of port 4000');
});