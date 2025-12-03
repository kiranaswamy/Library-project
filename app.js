const express = require("express");
const cors = require("cors");

const bookRoutes = require("./routes/libraryRoutes");
const db = require('./utils/db-connection')

const app = express();

app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
    res.send('Server is created')
})

app.use("/api", bookRoutes);



db.sync()
.then(() => {
  app.listen(3000, () => console.log("Server running on port 3000"));
}).catch((err)=>{
    console.log(err)
})
