const cluster = require('cluster');
const os = require('os');
const express=require("express"); 
const app=express(); 

const totalCPUs = os.cpus().length;

if (cluster.isMaster) {
  // Master process code
  console.log(`Master ${process.pid} is running`);

  console.log(`Number of CPUs is ${totalCPUs}`);

  // Fork workers equal to the number of CPU cores
  for (let i = 0; i < os.cpus().length; i++) {
    cluster.fork();
  }

  // Listen for worker exit and fork a new one
  cluster.on('exit', (worker) => {
    console.log(`Worker ${worker.process.pid} died`);
    cluster.fork();
  });
} else {
  // Worker process code
  console.log(`Worker ${process.pid} started`);

  app.get('/', (req,res) =>{
        res.send('hello world')
  })

  app.get("/api/:n", function (req, res) {
    let n = parseInt(req.params.n);
    let count = 0;

    if (n > 5000000000) n = 5000000000;

    for (let i = 0; i <= n; i++) {
      count += i;
    }

    res.send(`Final count is ${count} ${process.pid}`);
  });

  const port=8000; 
    app.listen(port,()=>{ 
      console.log(`server running at port ${port}`); 
    }); 
}