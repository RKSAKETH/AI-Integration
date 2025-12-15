import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import { OpenAI } from "openai/client.js";
import openAiRoutes from "./routes/openAiRoutes.js";
dotenv.config()

const app = express();
app.use(cors())
app.use(express.json());  

app.use("/openai/prompt",openAiRoutes);

app.listen(process.env.PORT,()=>{
    console.log(`Sever is listening at port ${process.env.PORT}`);

})