# API Key Setup Guide

This guide explains how to obtain and configure API keys for the different AI models used by the MCP server.

## OpenAI (ChatGPT)

1. Visit [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in to your account
3. Navigate to the API Keys section
4. Click "Create new secret key"
5. Copy the generated key and add it to your `.env` file:
   ```
   OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

## Google Gemini

1. Go to [Google AI Studio](https://studio.google.com/)
2. Sign in with your Google account
3. Click on "Get API key" in the API key section
4. Create a new API key for your project
5. Copy the key and add it to your `.env` file:
   ```
   GEMINI_API_KEY=AIxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

## Zhipu AI (GLM)

1. Visit [Zhipu AI Open Platform](https://open.bigmodel.cn/)
2. Register or log in to your account
3. Navigate to the API Key management section
4. Create a new API key
5. Copy the key and add it to your `.env` file:
   ```
   GLM_API_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

## Environment Configuration

Create a `.env` file in the root of your project with the following structure:

```env
# Server Configuration
PORT=3000
HOST=localhost

# AI Model API Keys
OPENAI_API_KEY=your_openai_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
GLM_API_KEY=your_glm_api_key_here

# Model API URLs (if different from defaults)
GLM_API_URL=https://open.bigmodel.cn/api/paas/v4
```

## Testing Your Configuration

After setting up your API keys, you can test the configuration by starting the server:

```bash
npm start
```

Then run the test script:

```bash
node scripts/test-workflow.js
```