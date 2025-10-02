const axios = require('axios');

class GLMClient {
  constructor(apiKey, apiUrl) {
    this.apiKey = apiKey;
    this.apiUrl = apiUrl || 'https://open.bigmodel.cn/api/paas/v4';
    this.hasApiKey = !!apiKey;
  }

  async generateResponse(prompt, options = {}) {
    // If we don't have an API key, return a simulated response
    if (!this.hasApiKey) {
      return this.generateSimulatedResponse(prompt, options);
    }
    
    try {
      const response = await axios.post(
        `${this.apiUrl}/chat/completions`,
        {
          model: options.model || "glm-4",
          messages: [
            {
              role: "user",
              content: prompt
            }
          ],
          temperature: options.temperature || 0.7,
          max_tokens: options.maxTokens || 500
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('GLM API Error:', error.response?.data || error.message);
      // Return simulated response if API fails
      return this.generateSimulatedResponse(prompt, options);
    }
  }
  
  generateSimulatedResponse(prompt, options = {}) {
    // Generate a simulated response for demonstration purposes
    const roleMatch = prompt.match(/You are a ([^.]+)\./);
    const role = roleMatch ? roleMatch[1] : 'assistant';
    
    return `[Simulated response from ${role}] 
    This is a simulated response from Zhipu AI GLM for demonstration purposes. In a production environment, 
    this would be a real response from the GLM API. The prompt was: "${prompt.substring(0, 100)}..."
    
    As a ${role}, I would provide specialized expertise in my domain.
    
    Model used: ${options.model || 'glm-4'}
    Temperature: ${options.temperature || 0.7}`;
  }
}

module.exports = GLMClient;