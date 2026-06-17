const express = require('express');
const app = express();
app.use(express.json()); // to read JSON data  // middleware
app.use(express.urlencoded({ extended: true })); // to read URL-encoded data // middleware
const path = require('path'); 
app.use(express.static(path.join(__dirname, 'public'))); // to extract static file from public folder // middleware
app.set('view engine', 'ejs'); // to use view engine in ejs // ejs is a template engine for rendering HTML pages with dynamic data
app.get('/', (req, res) => {
  res.render("index");  
});
app.get('/profile/:name/:age',function(req,res){
    // res.send("Hello "+req.params.name+" your age is "+req.params.age);
    // res.send("hell0 "+req.params.name);
    res.send(`welcome ${req.params.name} your age is ${req.params.age}`);
    // res.send(req.params); // object of params
});
app.listen(3000, () => {
  console.log('Example app listening on port 3000!');
});