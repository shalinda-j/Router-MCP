module.exports = {
  // Server configuration
  server: {
    port: process.env.PORT || 3000,
    host: process.env.HOST || 'localhost'
  },
  
  // Supported AI Models
  aiModels: {
    openai: {
      name: 'OpenAI',
      apiKey: process.env.OPENAI_API_KEY,
      apiUrl: 'https://api.openai.com/v1'
    },
    gemini: {
      name: 'Gemini',
      apiKey: process.env.GEMINI_API_KEY,
      apiUrl: 'https://generativelanguage.googleapis.com/v1beta'
    },
    glm: {
      name: 'GLM',
      apiKey: process.env.GLM_API_KEY,
      apiUrl: process.env.GLM_API_URL || 'https://open.bigmodel.cn/api/paas/v4'
    }
  },
  
  // Team Roles Configuration
  teamRoles: {
    teamLead: {
      name: 'Team Lead',
      description: 'Responsible for overall project direction and team coordination',
      model: 'openai'
    },
    projectManager: {
      name: 'Project Manager',
      description: 'Manages project timeline, resources, and deliverables',
      model: 'gemini'
    },
    softwareEngineer: {
      name: 'Software Engineer',
      description: 'Implements code solutions and technical architecture',
      model: 'openai'
    },
    qaEngineer: {
      name: 'QA Engineer',
      description: 'Ensures quality through testing and validation',
      model: 'glm'
    },
    architect: {
      name: 'Architect',
      description: 'Designs system architecture and technical decisions',
      model: 'gemini'
    },
    uiUxDesigner: {
      name: 'UI/UX Designer',
      description: 'Creates user interfaces and experience designs',
      model: 'openai'
    },
    cybersecurityAnalyst: {
      name: 'Cybersecurity Analyst',
      description: 'Ensures security best practices and vulnerability assessment',
      model: 'glm'
    },
    seoManager: {
      name: 'SEO Manager',
      description: 'Optimizes content and structure for search engines',
      model: 'gemini'
    }
  },
  
  // Communication settings
  communication: {
    // Timeout for model responses (in milliseconds)
    modelTimeout: 30000,
    // Retry attempts for failed model requests
    retryAttempts: 3
  }
};