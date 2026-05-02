const express = require('express');
const {people} = require('./data')
const app = express();

app.get('/api/people', (req,res) => {
  res.status(200).json({success:true, data:people})
})

app.listen(4000, ()=>{
  console.log('server is listening on port 4000...')
});