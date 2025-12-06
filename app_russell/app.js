const express = require('express');
const app = express();
const port = 8080;


app.get('/', (req, res) => {
  res.send('Hello World');
});

app.use(function(err,rq,res,next){
  console.error(err.stack);
  res.status(500).send("Une erreur s'est produite!");
});

app.listen(port, () => {
  console.log(`L"application écoute sur le port ${port}`);
});
