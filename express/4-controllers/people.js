const {people} = require('../data')


const getPeople = (req,res) => {
  res.status(200).json({success:true, data:people});
};

const createPerson = (req,res) => {

  const { id, name, age, job } = req.body;
  if(!name){
    return res.status(400).json({success:false, msg:'please provide value'});
  }
  res.status(201).json({success:true, person:name});
};

const createPersonPostman = (req,res) => {
  const { id, name, age, job } = req.body;
  if(!id && !name && !age && !job){
    return res.status(400).json({success:false, msg:'please provide value'});
  }
  res.status(201).json({success:true, data:[...people,{id, name, age, job}]});
};

const updatePerson = (req,res) => {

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
};

const deletePerson = (req,res) => {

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
  
};


module.exports = {
  getPeople,
  createPerson,
  createPersonPostman,
  updatePerson,
  deletePerson
};