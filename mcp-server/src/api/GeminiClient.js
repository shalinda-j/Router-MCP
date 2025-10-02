const { GoogleGenerativeAI } = require('@google/generative-ai');

class GeminiClient {
  constructor(apiKey) {
    this.hasApiKey = !!apiKey;
    if (apiKey) {
      this.genAI = new GoogleGenerativeAI(apiKey);
    }
  }

  async generateResponse(prompt, options = {}) {
    // If we don't have an API key, return a simulated response
    if (!this.hasApiKey) {
      return this.generateSimulatedResponse(prompt, options);
    }
    
    try {
      const model = this.genAI.getGenerativeModel({ 
        model: options.model || "gemini-pro" 
      });

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini API Error:', error);
      // Return simulated response if API fails
      return this.generateSimulatedResponse(prompt, options);
    }
  }
  
  generateSimulatedResponse(prompt, options = {}) {
    // Generate a simulated response for demonstration purposes
    const roleMatch = prompt.match(/You are a ([^.]+)\./);
    const role = roleMatch ? roleMatch[1] : 'assistant';
    
    return `[Simulated response from ${role}] 
    This is a simulated response from Google Gemini for demonstration purposes. In a production environment, 
    this would be a real response from the Gemini API. The prompt was: "${prompt.substring(0, 100)}..."
    
    As a ${role}, I would provide insightful and comprehensive information.
    
    Model used: ${options.model || 'gemini-pro'}
    Temperature: ${options.temperature || 0.7}`;
  }
}

module.exports = GeminiClient;