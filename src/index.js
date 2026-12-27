import express from "express";
import "dotenv/config";
import apiRoute from "./router/index.js";

const app = express();
app.use(express.json());

app.use("/api/v1",apiRoute); 
const PORT =   process.env.PORT || 4600;

app.listen(PORT,()=>console.log(`Running on port ${process.env.PORT}`));