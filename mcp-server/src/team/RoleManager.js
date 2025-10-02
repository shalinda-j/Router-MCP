const ModelContext = require('../models/ModelContext');

class RoleManager {
  constructor(config, aiModelManager) {
    this.config = config;
    this.aiModelManager = aiModelManager;
    this.roles = new Map();
    this.initializeRoles();
  }

  initializeRoles() {
    // Initialize all team roles with their assigned models
    for (const [key, roleConfig] of Object.entries(this.config.teamRoles)) {
      this.roles.set(key, {
        name: roleConfig.name,
        description: roleConfig.description,
        model: roleConfig.model,
        assignedModel: this.aiModelManager.getModel(roleConfig.model)
      });
    }
  }

  getRole(roleKey) {
    return this.roles.get(roleKey);
  }

  async assignTaskToRole(roleKey, task, modelContext, taskContext = {}) {
    const role = this.getRole(roleKey);
    if (!role) {
      throw new Error(`Role ${roleKey} not found`);
    }

    // Create a prompt that includes role context and task
    const prompt = this.createRolePrompt(role, task, taskContext);
    modelContext.addMessage('user', prompt);
    
    // Set model-specific options based on the role
    const options = this.getModelOptionsForRole(roleKey);
    
    try {
      // Send request to the model assigned to this role
      const response = await this.aiModelManager.sendRequestToModel(
        role.model, 
        modelContext,
        options
      );
      
      modelContext.addMessage('assistant', response);

      return {
        role: roleKey,
        roleName: role.name,
        response: response
      };
    } catch (error) {
      console.error(`Error assigning task to role ${roleKey}:`, error);
      throw error;
    }
  }

  createRolePrompt(role, task, taskContext) {
    // Create a detailed prompt that includes role context
    return `
      You are a ${role.name}.
      Your role description: ${role.description}
      
      Task to complete: ${task}
      
      Context information:
      ${JSON.stringify(taskContext, null, 2)}
      
      Please provide your response as a ${role.name} addressing this task.
    `;
  }
  
  getModelOptionsForRole(roleKey) {
    // Define model-specific options for each role
    const roleOptions = {
      teamLead: {
        model: "gpt-4",
        temperature: 0.5,
        maxTokens: 1000
      },
      projectManager: {
        model: "gemini-pro",
        temperature: 0.3,
        maxTokens: 1200
      },
      softwareEngineer: {
        model: "gpt-4",
        temperature: 0.2,
        maxTokens: 1500
      },
      qaEngineer: {
        model: "glm-4",
        temperature: 0.3,
        maxTokens: 800
      },
      architect: {
        model: "gemini-pro",
        temperature: 0.4,
        maxTokens: 1300
      },
      uiUxDesigner: {
        model: "gpt-4",
        temperature: 0.6,
        maxTokens: 1000
      },
      cybersecurityAnalyst: {
        model: "glm-4",
        temperature: 0.2,
        maxTokens: 900
      },
      seoManager: {
        model: "gemini-pro",
        temperature: 0.5,
        maxTokens: 800
      }
    };
    
    return roleOptions[roleKey] || {};
  }

  listRoles() {
    return Array.from(this.roles.keys()).map(key => ({
      key: key,
      name: this.roles.get(key).name,
      description: this.roles.get(key).description,
      model: this.roles.get(key).model
    }));
  }
}

module.exports = RoleManager;