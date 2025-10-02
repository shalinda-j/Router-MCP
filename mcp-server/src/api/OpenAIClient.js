const OpenAI = require('openai');

class OpenAIClient {
  constructor(apiKey) {
    // Only initialize the client if we have an API key
    if (apiKey) {
      this.client = new OpenAI({
        apiKey: apiKey
      });
    }
    this.hasApiKey = !!apiKey;
  }

  async generateResponse(prompt, options = {}) {
    // If we don't have an API key, return a simulated response
    if (!this.hasApiKey) {
      return this.generateSimulatedResponse(prompt, options);
    }
    
    try {
      const completion = await this.client.chat.completions.create({
        model: options.model || "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a helpful assistant."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: options.temperature || 0.7,
        max_tokens: options.maxTokens || 500
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API Error:', error);
      // Return simulated response if API fails
      return this.generateSimulatedResponse(prompt, options);
    }
  }
  
  generateSimulatedResponse(prompt, options = {}) {
    // Generate a simulated response for demonstration purposes
    const roleMatch = prompt.match(/You are a ([^.]+)\./);
    const role = roleMatch ? roleMatch[1] : 'assistant';
    
    return `[Simulated response from ${role}] 
    This is a simulated response for demonstration purposes. In a production environment, 
    this would be a real response from the OpenAI API. The prompt was: "${prompt.substring(0, 100)}..."
    
    As a ${role}, I would typically provide detailed and helpful information based on the task.
    
    Model used: ${options.model || 'default'}
    Temperature: ${options.temperature || 0.7}`;
  }
}

module.exports = OpenAIClient;