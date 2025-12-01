import { config } from '../config/env.js';

export const testGemmaAPI = async () => {
  try {
    console.log('=== Testing Local Gemma API ===');

    const response = await fetch(config.GEMMA_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: config.GEMMA_MODEL,
        messages: [
          {
            role: 'user',
            content: 'Say "Hello from EcoRoute!" and nothing else.'
          }
        ],
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const responseData = await response.json();
    console.log('✅ API Test Successful!');
    console.log('Response:', responseData.message?.content || responseData.response);

    return responseData;

  } catch (error) {
    console.error('❌ API Test Failed');
    console.error(error.message);
  }
};
testGemmaAPI();