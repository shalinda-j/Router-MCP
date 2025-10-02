const OpenAIClient = require('../api/OpenAIClient');
const GeminiClient = require('../api/GeminiClient');
const GLMClient = require('../api/GLMClient');
const ModelContext = require('./ModelContext');

class AIModelManager {
  constructor(config) {
    this.config = config;
    this.models = new Map();
    this.initializeModels();
  }

  initializeModels() {
    // Initialize all configured AI models with their specific clients
    for (const [key, modelConfig] of Object.entries(this.config.aiModels)) {
      let client;
      
      switch (key) {
        case 'openai':
          client = new OpenAIClient(modelConfig.apiKey);
          break;
        case 'gemini':
          client = new GeminiClient(modelConfig.apiKey);
          break;
        case 'glm':
          client = new GLMClient(modelConfig.apiKey, modelConfig.apiUrl);
          break;
        default:
          // Fallback to a generic client if needed
          client = this.createGenericClient(modelConfig);
      }
      
      this.models.set(key, {
        name: modelConfig.name,
        apiKey: modelConfig.apiKey,
        apiUrl: modelConfig.apiUrl,
        client: client
      });
    }
  }

  createGenericClient(modelConfig) {
    // Create a generic client for models that don't have specific implementations
    return {
      name: modelConfig.name,
      generateResponse: async (context, options) => {
        const prompt = context.getHistory().map(h => h.content).join('\n');
        console.log(`Sending request to ${modelConfig.name}: ${prompt}`);
        return `Response from ${modelConfig.name} for prompt: ${prompt}`;
      }
    };
  }

  getModel(modelKey) {
    return this.models.get(modelKey);
  }

  async sendRequestToModel(modelKey, context, options = {}) {
    const model = this.getModel(modelKey);
    if (!model) {
      throw new Error(`Model ${modelKey} not found`);
    }

    try {
      // Use the specific client's generateResponse method
      const response = await model.client.generateResponse(context, options);
      return response;
    } catch (error) {
      console.error(`Error sending request to ${modelKey}:`, error);
      throw error;
    }
  }

  listModels() {
    return Array.from(this.models.keys());
  }
}

module.exports = AIModelManager;