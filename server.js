require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Anthropic = require('@anthropic-ai/sdk');

// Initialize Express app and set up the port
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Allows requests from your Shopify store
app.use(express.json()); // Parses incoming JSON requests

// Initialize the Anthropic client with your API key from the environment variables
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// The API endpoint for the chat assistant
app.post('/ask', async (req, res) => {
  try {
    const userMessage = req.body.message;

    if (!userMessage) {
      return res.status(400).json({ error: "No message provided." });
    }

    // Call the Anthropic API
    const completion = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 1024,
      messages: [{ role: "user", content: userMessage }],
    });

    // Extract the AI's response text
    const reply = completion.content[0].text;
    res.json({ reply: reply });

  } catch (error) {
    console.error("Error calling Anthropic API:", error);
    res.status(500).json({ error: "Failed to get a response from the AI." });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});



