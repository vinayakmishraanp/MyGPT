import { GoogleGenAI } from "@google/genai";
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";
import dns from "node:dns";

dns.setServers([
  "8.8.8.8",
  "8.8.4.4"
]);

const app=express();
const PORT=8000; 
  const apiKey = process.env.Gemini_api;
  const MONGO_API=process.env.MONGO_API;


app.use(express.json());
app.use(cors());



app.use("/api",chatRoutes);

const contentDB = async()=>{
    try{
        await mongoose.connect(MONGO_API);
        console.log("Connected");
    }
    catch(err){
        console.log(err);
    }
}


app.post('/test', async (req, res) => {

    try {

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                  text: req.body.message
                                }
                            ]
                        }
                    ]
                })
            }
        );


        const data = await response.json();

        // console.log(data);
     const answer = data.candidates[0].content.parts[0].text;

console.log(answer);
        res.status(response.status).json(data);

    } catch (error) {

        console.log("Error:", error.message);

        res.status(500).json({
            error: error.message
        });

    }
});

app.listen(PORT, () => {
    console.log("Server is running");
    contentDB();
});



// const ai = new GoogleGenAI({
//   apiKey: process.env.Gemini_api
// });

// const interaction = await ai.interactions.create({
//   model: "gemini-3.5-flash",
//   input: "hii",
// });
// console.log(interaction.output_text);
