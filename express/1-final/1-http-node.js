const http = require('http');
const { readFileSync } = require('fs');

const homePage = readFileSync('./index.html');

const navigationBarHtml = readFileSync('./navigation-bar/index.html')
const navigationBarStyle = readFileSync('./navigation-bar/style.css')
const navigationBarLogo = readFileSync('./navigation-bar/logo.svg')
const navigationBarJS = readFileSync('./navigation-bar/script.js')

const server = http.createServer((req,res) => {

  // home page
  if(req.url === '/'){
    res.writeHead(200,{'content-type':'text/html'});
    res.write(homePage);
    res.end();
  }

  // about page
  else if (req.url === '/about') {
    res.writeHead(200,{'content-type':'text/html'});
    res.write("<h1>About Page</h1>");
    res.end();
  }

  // navigation bar html
  else if(req.url === '/'){
    res.writeHead(200,{'content-type':'text/html'});
    res.write(navigationBarHtml);
    res.end();
  }

  // navigation page style
  else if (req.url === '/style.css') {
    res.writeHead(200,{'content-type':'text/css'});
    res.write(navigationBarStyle);
    res.end();
  }

  // navigation page logo
  else if (req.url === '/logo.svg') {
    res.writeHead(200,{'content-type':'image/svg+xml'});
    res.write(navigationBarLogo);
    res.end();
  }

  // navigation page script
  else if (req.url === '/script.js') {
    res.writeHead(200,{'content-type':'text/javascript'});
    res.write(navigationBarJS);
    res.end();
  }

  // 404 page
  else {
    res.writeHead(404,{'content-type':'text/html'});
    res.write("<h1>page not fount</h1>");
    res.write("<a href='/'>back to home page</a>");
    res.end();
  };
});

server.listen(4000);