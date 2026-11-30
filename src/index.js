import "dotenv/config";
import connectDb from "./db/index.js";
import {app} from "./app.js"

const startServer = async ()=> {
    try{
        await connectDb();
        const port = process.env.PORT || 8000;

        app.listen(port , ()=>{
            console.log(`App is listening of port ${port}`)
        })
    }
    catch(error){
        console.log(`server startup failed !!` , error);
        process.exit(1);
    }
}

startServer();