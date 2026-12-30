const express = require("express");
const app = express();

app.use(express.json());

app.get('/api/health',(req,res)=>{
    res.status(200).json({
          "success": true,
          "message": "Ask My Documents API is running",
          "status": "healthy"
    })
})

app.listen(3000, ()=>{
    console.log("Server running on port 3000");
})