const http = require('http')
const fs = require('fs')
const server = http.createServer((req,res)=>{
  console.log(req.url,req.method,req.headers)

  if(req.url === '/'){
    res.setHeader('Content-Type','text/html')
  res.write(`
    <html>
    <head>
    <title>User Details</title>
    </head>
    <body>
    <form action='/submit-details' method='POST'>
    <input type='text'
    name='username'
    placeholder='enter your name'
    />
    <label for='male'>male</label>
    <input type='radio'
    name='gender'
    value='female'/>
    <label for='female'>female</label>
    <input type='radio'
    name='gender'
    value='female'/>
    <input type='submit' value='submit'/>
    </form>
    </body>
    </html>
    `)
    return res.end()
  } else if(req.url.toLowerCase() === '/submit-details' && req.method === 'POST'){
      fs.writeFileSync('user.txt','dipesh')
      res.statusCode=302;
      res.setHeader('Location','/')
  }
   
   
})


const PORT = 2000;
server.listen(PORT,()=>{
  console.log(`http://localhost:${PORT}`)
})