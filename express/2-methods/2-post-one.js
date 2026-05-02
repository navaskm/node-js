const express = require('express');
const {people} = require('./data')
const app = express();

// STATIC ASSETS
app.use(express.static('./method-public'))

// PARSE FORM DATA
app.use(express.urlencoded({ extended:false }));

app.get('/api/people', (req,res) => {
  res.status(200).json({success:true, data:people});
});

app.post('/login', (req,res) => {
  // console.log(req.body);

  const { name } = req.body;
  if (name) {
    return res.status(200).send(`Welcome ${name}`)
  };
  
  res.status(401).send("Please Provide Credentials");
});

app.listen(4000, ()=>{
  console.log('server is listening on port 4000...')
});