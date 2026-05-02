const app = require('express')();
const { people, products } = require('./data');

app.get('/',(req,res) => {
  res.send("home page</h1><a href='/api/products'>Products</a> <a href='/api/people'>People</a>");
});

// product
app.get('/api/products', (req,res)=>{
  const newProduct = products.map((product) => {
    const {id,name,price} = product;
    return {id,name,price};
  })
  res.json(newProduct);
});

// people
app.get('/api/people', (req,res)=>{
  res.json(people)
});

// single product
app.get('/api/products/:productId', (req,res)=>{
  const singleProduct = products.find((product) => product.id === parseInt(req.params.productId));
  if(!singleProduct){
    return res.status(404).send('Product not found')
  }
  return res.json(singleProduct);
});

app.get('/api/products/:productID/reviews/:reviewID', (req,res)=>{
  console.log(req.params)
  res.send("hello")
});

// query parameter
app.get('/api/v1/query', (req,res)=>{

  // console.log(req.query);
  const { search, limit } = req.query;
  let sortedProducts = [...products];

  if(search){
    sortedProducts = sortedProducts.filter((product) => {
      return product.name.startsWith(search.toLocaleLowerCase());
    });
  }

  if(limit){
    sortedProducts = sortedProducts.slice(0,Number(limit))
  }

  if(sortedProducts.length < 1){
    return res.status(200).json({success:true, data:[]})
  }

  return res.status(200).json(sortedProducts);
})

app.listen(4000,()=>{
  console.log('server listening in port 4000');
});