const http = require('http');

const server = http.createServer((req, res) => {

  if(req.url === '/'){
    return res.end('Home page')
  }else if(req.url === '/about'){

    // BLOCKING CODE
    for(let i = 0; i < 1000; i++){
      for(let j = 0; j < 1000; j++){
        console.log(`${i} ${j}`);
      };
    };
    return res.end('About page');
  };

  res.end('Error page');
});

server.listen(4000, () => {
  console.log('server is listening on port 4000...');
});