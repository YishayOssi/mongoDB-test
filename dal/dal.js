import { getDB } from "../db/db_Connection.js"; 
import { ObjectId } from "mongodb"; 



export async function getAllReports() {
    return await getDB().collection('intel_reports').find({}).toArray();
}



export async function insertReport(report) {
    const newReport = {
        fieldCode: report.fieldCode,    
        location: report.location,       
        threatLevel: report.threatLevel, 
        description: report.description,
        timestamp: new Date(),               
        confirmed: false                     
    };
    const data = await getDB().collection('intel_reports').insertOne(newReport);
    console.log(data);
}




export async function getHighThreatReports() {
    return await getDB().collection('intel_reports').find({ 
        threatLevel: { $gte: 4 } 
    }).toArray();
}


export async function confirmReport(id) {
    return await getDB().collection('intel_reports').updateOne(
        { _id: new ObjectId(id) },
        { $set: { confirmed: true } }
    );
}


export async function deleteReport(id) {
    return await getDB().collection('intel_reports').deleteOne({ 
        _id: new ObjectId(id) 
    });
}

