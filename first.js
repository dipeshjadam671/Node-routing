const fs = require('fs')

fs.writeFile('file.txt','hey this is imported by first.js file',(error)=>{
  if(error){
    console.log('file cant be created')
  }
  else{
    console.log('file successfully created')
  }
})