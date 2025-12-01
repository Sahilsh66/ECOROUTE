# EcoRoute - AI-Powered Eco-Friendly Route Planning

EcoRoute is a React application that helps users find the most eco-friendly and efficient routes using AI-powered route optimization. The application uses a local Gemma:2b model for intelligent route selection.

## Features

- 🗺️ **Interactive Map Interface** - Built with Leaflet for seamless route visualization
- 🤖 **AI Route Optimization** - Local Gemma model selects the best route based on preferences
- 🌱 **Eco-Friendly Metrics** - CO2 emissions, fuel consumption, and eco scores
- 🚗 **Multiple Vehicle Types** - Support for cars, motorcycles, trucks, buses, bicycles, and walking
- ⚡ **Real-time Route Calculation** - Using OSRM (Open Source Routing Machine)
- 🎯 **Smart Preferences** - Eco-friendly, fastest, shortest, cost-saving, and balanced options

## Prerequisites

Before running the application, you need to set up the local Gemma API:

1. **Install Ollama**: Download from [https://ollama.ai/](https://ollama.ai/)
2. **Pull the Gemma Model**: Run `ollama pull gemma:2b`
3. **Start Ollama Service**: Run `ollama serve`

For detailed setup instructions, see [GEMMA_SETUP.md](./GEMMA_SETUP.md).

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Testing

Test the local Gemma API connection:

```bash
node test-gemma-connection.js
```

## Build

```bash
npm run build
```

## Technology Stack

- **Frontend**: React + Vite
- **Maps**: Leaflet.js
- **Routing**: OSRM (Open Source Routing Machine)
- **AI**: Local Gemma:2b model via Ollama
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios

## Project Structure

```
src/
├── components/          # React components
├── config/             # Configuration files
├── hooks/              # Custom React hooks
├── pages/              # Page components
├── services/           # API services
└── utils/              # Utility functions
```

## API Endpoints

- **Local Gemma API**: `http://localhost:11434/api/chat`
- **OSRM Routing**: `https://router.project-osrm.org/route/v1`
- **Geocoding**: `https://nominatim.openstreetmap.org/search`
