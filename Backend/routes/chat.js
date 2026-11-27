import express from "express";
import Thread from "../models/Thread.js";
import getOpenAIAPIResponse from "../utils/openai.js";

const router=express.Router();

// test
router.post("/test",async(req,res)=>{
    try{
        const thread=new Thread({
            threadId:"xyz",
            title:"ts for",
            
        });
        const response=await thread.save();
        res.send(response);
    }
    catch(err){
        console.log(err);
        res.status(500).send(err);
    }
})


router.get("/thread",async(req,res)=>{
    try{
        const threads=await Thread.find().sort({updatedAt: -1 });
        res.send(threads);
    }
    catch(err){
        console.log(err);
        res.status(500).send(err);
    }
})

router.get("/thread/:threadId",async(req,res)=>{
    const {threadId}=req.params;
    try{
        const thread=await Thread.findOne({threadId});
        if(!thread){
       res.status(404).json({error:"thread is not defind"})
        }
        res.json(thread.messages);
    }
    catch(err){
        console.log(err);
        res.status(500).send(err);
    }
})

router.delete("/thread/:threadId",async(req,res)=>{
    const {threadId}=req.params;

    try{
        const deleteThread=await Thread.findOneAndDelete(threadId);
        if(!deleteThread){
            res.status(404).json({error:"thread is not deleted"});
        }
        res.status(200).json("thread is deleted");
    }
    catch(err){
        console.log(err);
        res.status(500).send(err);
    }
})



router.post("/chat", async (req, res) => {
    const { threadId, message } = req.body;

    if (!threadId || !message) {
        return res.status(400).json({
            error: "Missing threadId or message"
        });
    }

    try {
        let thread = await Thread.findOne({ threadId });

        if (!thread) {
            thread = new Thread({
                threadId,
                title: message,
                messages: []
            });
        }

        // Save user message
        thread.messages.push({
            role: "user",
            content: message
        });

        // Get Gemini response
        const assistantReply = await getOpenAIAPIResponse(message);

        console.log("Assistant Reply:", assistantReply);

        // Save assistant message
        thread.messages.push({
            role: "assistant",
            content: assistantReply
        });

        // Update timestamp
        thread.updatedAt = new Date();

        // Save both messages
        await thread.save();

        console.log("Saved Messages:", thread.messages);

        return res.status(200).json({
            reply: assistantReply,
            thread
        });

    } catch (err) {
        console.log("Error:", err);

        return res.status(500).json({
            error: err.message
        });
    }
});
export default router;