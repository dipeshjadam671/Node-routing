const http = require('http');

const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.headers)
  if(req.url === '/'){
    res.setHeader('Content-Type','text/html')
  res.write(`
        <html>
        <head>
        <title>create Server</title>
        </head>
        <body>
        <h4>WelCome to Home</h4>
        </body>
        </html>
    `)
    return res.end()
  } else if(req.url === '/products'){
    res.setHeader('Content-Type','text/html')
  res.write(`
        <html>
        <head>
        <title>create Server</title>
        </head>
        <body>
        <h4>WelCome to Product section</h4>
        </body>
        </html>
    `)
   return res.end()
  }
  else{
    res.setHeader('Content-Type','text/html')
  res.write(`
        <html>
        <head>
        <title>create Server</title>
        </head>
        <body>
        <h4>You are out of the section</h4>
        </body>
        </html>
    `)
   return res.end()
  }
})

const PORT = 5004;
server.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
