# AI Setup Guide

This AI Employee uses **Hugging Face Inference API** - completely free and requires no API key!

## How It Works

- **AI Provider**: Hugging Face (Free, no API key needed)
- **Model**: GPT-2 (default) - a free text generation model
- **Fallback**: Automatic rule-based responses if API is unavailable

## Usage

Just open `index.html` in your web browser - no setup required!

The AI will automatically:
1. Try to get a response from Hugging Face AI
2. Fall back to intelligent rule-based responses if the API is unavailable
3. Handle errors gracefully

## Changing the AI Model

If you want to try a different model, edit `script.js` and change:

```javascript
const AI_CONFIG = {
    model: 'gpt2' // Try: 'distilgpt2', 'microsoft/DialoGPT-medium'
};
```

## Notes

- First request may take a few seconds (model loading)
- The app automatically falls back to rule-based responses if needed
- No API keys or registration required
- Works completely offline for fallback responses
