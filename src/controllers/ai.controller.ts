import axios from "axios";
import { Request, Response } from "express";


export const  genarateContent = async(req:Request,res:Response)=>{
    // sdk eke ek gannawanm install karanna oni

    // back end ekk idan back end ekata request ekak yawanna oni enisa axios use karanna puluwan
const { text, maxToken } = req.body

   const aiResponse = await axios.post(
     "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
     {
       contents: [
         {
           parts: [{ text }]
         }
       ],
       generationConfig: {
         maxOutputTokens: maxToken || 150
       }
     },
     {
       headers: {
         "Content-Type": "application/json",
         "X-goog-api-key": "AIzaSyBaOPjZAGM6ZPD72wVpvxZmUUbR6QztQu0"
       }
     }
   )

   const genratedContent =
     aiResponse.data?.candidates?.[0]?.content?.[0]?.text ||
     aiResponse.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
     "No data"

   console.log(res)

   res.status(200).json({
     data: genratedContent
   })
}