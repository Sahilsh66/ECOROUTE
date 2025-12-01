// Test script to verify local Gemma API connection
const testGemmaConnection = async () => {
  try {
    console.log('Testing local Gemma API connection...');
    
    const response = await fetch('http://localhost:11434/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gemma:2b',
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
    console.log('✅ Gemma API connection successful!');
    console.log('Response:', responseData.message?.content || responseData.response);
    
    return true;
  } catch (error) {
    console.error('❌ Gemma API connection failed');
    console.error('Error:', error.message);
    console.log('\nMake sure:');
    console.log('1. Ollama is installed and running');
    console.log('2. Run: ollama serve');
    console.log('3. Run: ollama pull gemma:2b');
    return false;
  }
};

// Run the test
testGemmaConnection(); 