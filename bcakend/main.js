
import 'dotenv/config';
import { GoogleGenerativeAI } from "@google/generative-ai";
import express from "express";
import bodyparser from "body-parser";


const app = express();
app.use(express.json());
app.use(bodyparser.json());

const genAI = new GoogleGenerativeAI(process.env.API_KEY);
async function run(prompt) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    return text;
  } catch (error) {
    console.log(error)
    
  }
   
}

// run();


app.get("/api/content", async(req, res)=>{
    try {
         const data = req.body.question;
         const result = await run(data);
         res.send({
              result
         })
    
    } catch (error) {
       res.send("erro"+error)
        
    }
})
app.listen(3000, ()=>{
    console.log("server is running on port 3000");

})