// Simple interactive chat with Gemma
import { config } from './src/config/env.js';

const chatWithGemma = async (message) => {
  try {
    const response = await fetch(config.GEMMA_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: config.GEMMA_MODEL,
        messages: [{ role: 'user', content: message }],
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    return data.message?.content || data.response || 'No response';
  } catch (error) {
    return `Error: ${error.message}`;
  }
};

// Get message from command line or use default
const message = process.argv[2] || "Hello, say hi back!";

console.log(`🤖 Asking Gemma (${config.GEMMA_MODEL}): "${message}"\n`);
const response = await chatWithGemma(message);
console.log(`💬 Gemma: ${response}\n`);

