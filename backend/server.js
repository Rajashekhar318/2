import express from "express";
import connectDB from "./db.js";
import cors from "cors";
import "dotenv/config"
import sRoutes from "./routes/sRoutes.js";

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", async(req, res) => {
    res.send("Server was Running Successfully");
});

app.use("/api", sRoutes);
const startServer = async() =>
{
    await connectDB();
    app.listen(5000, () =>{
        console.log("server was running .. http://localhost:5000");
    });
}
startServer();