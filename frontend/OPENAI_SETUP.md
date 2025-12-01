# Local Gemma API Setup Guide

This application uses a local Gemma:2b model to intelligently select the best route based on user preferences.

## Setup Instructions

### 1. Install Ollama

1. Download and install Ollama from [https://ollama.ai/](https://ollama.ai/)
2. Follow the installation instructions for your operating system
3. Verify installation by running `ollama --version` in your terminal

### 2. Pull the Gemma Model

1. Open your terminal and run:
   ```bash
   ollama pull gemma:2b
   ```
2. Wait for the model to download (this may take a few minutes)

### 3. Start the Ollama Service

1. Start the Ollama service:
   ```bash
   ollama serve
   ```
2. The API will be available at `http://localhost:11434`

### 4. Verify Configuration

The application will automatically connect to the local Gemma API. You can verify the connection by:
1. Ensuring Ollama is running on port 11434
2. Checking that the gemma:2b model is available
3. Testing the API connection using the test function

## Features

With local Gemma integration, the application can:

- **Intelligently select routes** based on user preferences (eco-friendly, fastest, shortest)
- **Analyze multiple route options** and choose the optimal one
- **Consider environmental impact** when making recommendations
- **Balance efficiency and sustainability** in route selection

## API Usage

The local Gemma API is used to:
- Analyze route characteristics (distance, duration, fuel consumption, CO2 emissions)
- Consider user preferences (eco-friendly, fastest, shortest)
- Select the best route from available alternatives
- Provide intelligent recommendations

## Cost Considerations

- Local Gemma API calls are free (no external API costs)
- Uses gemma:2b model (lightweight and fast)
- Runs entirely on your local machine
- No internet connection required for AI features

## Troubleshooting

### Ollama Service Issues
- Ensure Ollama is running with `ollama serve`
- Check that the service is accessible at `http://localhost:11434`
- Verify the gemma:2b model is installed with `ollama list`

### Model Issues
- If the model is not found, run `ollama pull gemma:2b`
- Check available models with `ollama list`
- Ensure sufficient disk space for the model

### Fallback Behavior
- If local Gemma API is unavailable, the app will select the first available route
- No functionality is lost if the API is down
- All route information is still displayed

## Security Notes

- The Gemma model runs entirely on your local machine
- No data is sent to external services
- All route analysis happens locally
- No API keys or external dependencies required 