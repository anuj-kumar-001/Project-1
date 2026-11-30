import mongoose from "mongoose"
import {DB_NAME} from "../constants.js"

const connectDb = async ()=>{
    try{
      const connectionInstance = await mongoose.connect(
        process.env.MONGODB_URI,
        {
          dbName : DB_NAME
        }
       );
       console.log(`MongoDb connected!!  DB host ${connectionInstance.connection.host}`)
    }
    catch(error){
        console.log("Error while connection db ", error);
        throw error;
    }
}

export default connectDb