import express from "express"
import { getAllReports, insertReport, getHighThreatReports, confirmReport, deleteReport } from "../dal/dal.js";

export const intelRouter = express.Router()



intelRouter.get("/", async (req, res) => {
    const data = await getAllReports()
    res.json(data)
});


intelRouter.post("/", async (req, res) => {
    await insertReport(req.body)
    return res.json("bla")
})



intelRouter.get("/high", async (req, res)=>{
   const data = await getHighThreatReports()
   res.json(data)
})



intelRouter.put("/:id/confirm", async (req, res)=>{
    await confirmReport(req.params.id)
    res.send("the confirmed Successfully changed...")
})   



intelRouter.delete("/:id", async (req, res)=>{
   await deleteReport(req.params.id)
   res.send("The report was successfully deleted...")
})