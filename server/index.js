require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// OpenAI Configuration
// NOTE: Ensure OPENAI_API_KEY is set in .env file
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock-key', // Fallback for dev without key
});

// Routes
app.get('/', (req, res) => {
    res.send('BookNest API is running...');
});

// AI Generation Endpoint
app.post('/ai/generate', async (req, res) => {
    const { prompt, context } = req.body;

    if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
    }

    try {
        // Construct the full prompt for the AI
        // We want short, friendly, student-focused responses.
        const systemMessage = `You are a helpful reading assistant for students. 
        Your goal is to help them track books, improve reading habits, and discover new titles.
        Keep your responses short (max 5-6 lines), friendly, and encouraging. 
        Avoid robotic language. Speak like a supportive study buddy.`;

        // If no API key is present (dev mode), return mock data
        if (!process.env.OPENAI_API_KEY) {
            console.log("Mocking AI response for:", prompt);
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            return res.json({
                result: "This is a simulated AI response. Please add your OPENAI_API_KEY to the .env file in the server directory to get real AI suggestions! But for now: Read more, it's good for you!"
            });
        }

        const completion = await openai.chat.completions.create({
            messages: [
                { role: "system", content: systemMessage },
                { role: "user", content: `Context: ${JSON.stringify(context || {})}\n\nRequest: ${prompt}` }
            ],
            model: "gpt-3.5-turbo",
            max_tokens: 150, // Keep it short
        });

        const result = completion.choices[0].message.content;
        res.json({ result });

    } catch (error) {
        console.error('AI Error:', error);
        res.status(500).json({ error: 'Failed to generate AI response' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
