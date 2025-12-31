import express from "express"
import { config } from "dotenv"
import { connect } from './db/db_Connection.js';
import { intelRouter } from "./routers/intelrouter.js";
config()

const app  = express()
app.use(express.json())
const db =  await connect()

// create Middleware general
app.use("/", (req, res, next) => {
   console.log(req.method, req.path)
   next()
})

app.use("/reports", intelRouter)


app.listen(process.env.PORT,()=> {
    console.log(`app listen on http://localhost:${process.env.PORT}`);
})






// const listOfIntelReports = await getAllReports()
// console.log(listOfIntelReports);






