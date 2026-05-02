const express = require('express');
const app = express();

const logger = (req,res,next) => {
  const method = req.method;
  const url = req.url;
  const time = new Date().getFullYear();
  console.log(method,url,time);
  // res.send('testing');
  next();
};

app.get('/', logger, (req,res)=>{
  res.send('Home');
});

app.get('/about', logger, (req,res) => {
  res.send('About Page');
});

app.listen(4000, ()=>{
  console.log('server is listening on port 4000...');
});