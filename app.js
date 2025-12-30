import { connect } from './db/db_Connection.js';
import { insertReport } from './dal/dal.js';


await connect()
// שלח אובייקט עם הנתונים הנדרשים לפרויקט
const aa = await insertReport({
    fieldCode: "yishay",
    location: "Central District",
    threatLevel: 4,
    description: "Suspicious activity detected"
});



