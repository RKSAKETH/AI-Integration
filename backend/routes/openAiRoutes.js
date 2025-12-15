import express from "express";
import OpenAI from "openai";
import {Router} from "express";

const router = Router()
router.post("/", async (req,res)=>{
    try {
        const prompt = req.body.prompt;
        console.log(prompt);
        const response = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
        });

        return res.json({ reply: response.choices[0].message.content });
    } 
    catch (err) {
        res.status(500).json({ error: err.message });
    }
})
export default router;