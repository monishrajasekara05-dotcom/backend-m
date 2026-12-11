import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv"
import routes from "./routes/userRoute.js"
import cors from "cors"
import dns from "dns";

if (dns.getServers().includes("127.0.0.1")) {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

const app = express()
app.use(bodyParser.json());
dotenv.config()
app.use(cors())

const PORT = process.env.PORT || 7000;

const MONGOURL = process.env.MONGO_URL;

mongoose

    .connect(MONGOURL)
    .then(() => {

        console.log("Database connected successfully");
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });


    })

    .catch((error) => {
        console.log("Database connection failed", error);
    });


app.use("/api", routes)
