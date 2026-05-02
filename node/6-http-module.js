const http = require('http');

const server = http.createServer((req,res) => {

  if(req.url === '/'){
    return res.end('Welcome to our home page');
  };

  if(req.url === '/about'){
    return res.end('here is our short history');
  };

  res.end(`
    <h3>Oops</h3>
    <p>We can't seen to find the page you are looking for</p>
    <a href="/">back to home page</a>
  `);
});

server.listen(5000);