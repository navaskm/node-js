const express = require('express');
const {people} = require('./data');
const app = express();

// STATIC ASSETS
app.use(express.static('./method-public'));

// PARSE FORM DATA
app.use(express.urlencoded({ extended:false }));

// PARSE JSON
app.use(express.json());

app.get('/api/people', (req,res) => {
  res.status(200).json({success:true, data:people});
});


app.post('/login', (req,res) => {
  // console.log(req.body);

  const { name } = req.body;
  if (name) {
    return res.status(200).send(`Welcome ${name}`);
  };

  res.status(401).send("Please Provide Credentials");
});


app.post('/api/people', (req,res) => {

  const { id, name, age, job } = req.body;
  if(!name){
    return res.status(400).json({success:false, msg:'please provide value'});
  }
  res.status(201).json({success:true, person:name});
});


app.post('/api/postman/people', (req,res) => {
  const { id, name, age, job } = req.body;
  if(!id && !name && !age && !job){
    return res.status(400).json({success:false, msg:'please provide value'});
  }
  res.status(201).json({success:true, data:[...people,{id, name, age, job}]});
});


app.put('/api/people/:id', (req,res) => {

  const {id} = req.params;
  const {name} = req.body;

  // const data = people.find(person => person.id === Number(id));

  // if(!data){
  //   return res.status(404).json({success:false, msg:`no person with id = ${id}`});
  // };

  // const newPerson = people.map(data => {
  //   if(data.id === Number(id)){
  //     data.name = name;
  //   };

  //   return data;
  // });

  // res.status(201).json({success:true, data:newPerson});



  // IN MY OWN CODE
  for (const person of people) {
    if(person.id === Number(id)){
      person.name = name;
      return res.status(201).json({success:true, data:person});
    };
  };

  res.status(404).json({success:false, msg:`no person with id = ${id}`});
});


app.delete('/api/people/:id', (req,res) => {

  const {id} = req.params;

  const data = people.find(person => person.id === Number(id));

  if(!data){
    return res.status(404).json({success:false, msg:`no person with id = ${id}`});
  };

  const newPeople = people.filter(person => person.id !== Number(id));
  return res.status(200).json({success:true, data:newPeople});


  // IN MY OWN CODE
  // const {id} = req.params
  // const indexOfPerson = people.findIndex(person => person.id === Number(id));

  // if(indexOfPerson === -1){
  //   return res.status(404).json({success:false, msg:`Can't find person with id : ${id}`})
  // };

  // people.splice(indexOfPerson, 1);
  // return res.status(200).json({success:true, data:people});
  
});

app.listen(4000, ()=>{
  console.log('server is listening on port 4000...');
});