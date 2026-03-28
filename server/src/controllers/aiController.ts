import { Request, Response } from "express";

export const generateAIResponse = async (req: Request, res: Response) => {
  try {
    const { name, message } = req.body;
    
    // Simulate AI processing
    const aiResponse = `Hi ${name}, thank you for reaching out! Based on your message about "${message.slice(0, 20)}...", I'd love to discuss how I can help. I'll get back to you shortly!`;
    
    res.json({ 
      success: true, 
      suggestion: aiResponse,
      analysis: "Positive intent detected. High relevance to full-stack development."
    });
  } catch (error) {
    res.status(500).json({ error: "AI processing failed" });
  }
};
