import mongoose from "mongoose";

const conectarDB = async () => {
    try {
        const connectionDB = await mongoose.connect(process.env.MONGO_URI);
        const url = `conectando a mongoDB server :${connectionDB.connection.host} - en puerto:${connectionDB.connection.port}`;
        console.log(url);

    } catch (error) {
        console.log(`Error: ${error.message}`);
        process.exit(1);
    }
}

export default conectarDB;