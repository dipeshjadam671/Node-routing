const http= require('http')
const server = http.createServer((req,res)=>{
  console.log(req.url,req.method,req.headers)
  if(req.url === '/'){
      res.setHeader('Content-Type','text/html')
      res.write(`
        <html>
        <head>
        <title>Practice Task 01</title>
        </head>
        <body>
        <h2>wel come to the Home page</h2>
          <a href="/men">Mens</a>
          <a href="/women">Womens</a>
          <a href="/kids">Kids</a>
          <a href="/cart">Cart</a>
        </body>
        </html>
        `)
        return res.end()
  }
  else if(req.url === '/men'){
res.setHeader('Content-Type','text/html')
      res.write(`
        <html>
        <head>
        <title>Practice Task 01</title>
        </head>
        <body>
        <h2>wel come to the Men Section</h2>
        </body>
        </html>
        `)
        return res.end()
  }
    else if(req.url === '/women'){
res.setHeader('Content-Type','text/html')
      res.write(`
        <html>
        <head>
        <title>Practice Task 01</title>
        </head>
        <body>
        <h2>wel come to the Women Section</h2>
        </body>
        </html>
        `)
        return res.end()
  } 
  else if(req.url === '/kids'){
    res.setHeader('Content-Type','text/html')
      res.write(`
        <html>
        <head>
        <title>Practice Task 01</title>
        </head>
        <body>
        <h2>wel come to the Kids Section</h2>
        </body>
        </html>
        `)
        return res.end()
  }
  else if(req.url === '/cart'){
     res.setHeader('Content-Type','text/html')
      res.write(`
        <html>
        <head>
        <title>Practice Task 01</title>
        </head>
        <body>
        <h2>wel come to the Cart Section</h2>
        </body>
        </html>
        `)
        return res.end()
  }
  res.setHeader('Content-Type','text/html')
  res.write(`
     <html>
        <head>
        <title>Practice Task 01</title>
        </head>
        <body>
        <h2>Page not found</h2>
        </body>
        </html>
        `)
       res.end()

})
const PORT = 2001;
server.listen(PORT,()=>{
  console.log(`http://localhost:${PORT}`)
})