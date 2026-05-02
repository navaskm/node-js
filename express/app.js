const express = require('express');
const app = express();
const people = require('./3-routes/people');
const auth = require('./3-routes/auth');

// STATIC ASSETS
app.use(express.static('./method-public'));

// PARSE FORM DATA
app.use(express.urlencoded({ extended:false }));

// PARSE JSON
app.use(express.json());

// EXPRESS ROUTE USE
app.use('/api/people', people);
app.use('/login', auth);


app.listen(4000, ()=>{
  console.log('server is listening on port 4000...');
});