const ModelContext = require('../models/ModelContext');

class WorkflowCoordinator {
  constructor(roleManager, aiModelManager) {
    this.roleManager = roleManager;
    this.aiModelManager = aiModelManager;
    this.workflowHistory = [];
  }

  async executeWorkflow(projectDescription) {
    console.log('Starting workflow execution for:', projectDescription);
    const modelContext = new ModelContext();
    
    try {
      // Step 1: Have the Project Manager create a project plan
      const projectPlan = await this.roleManager.assignTaskToRole(
        'projectManager',
        `Create a detailed project plan for: ${projectDescription}`,
        modelContext,
        { phase: 'planning' }
      );
      
      this.addToHistory('projectManager', projectPlan.response);
      
      // Step 2: Have the Architect design the system architecture
      const architecture = await this.roleManager.assignTaskToRole(
        'architect',
        `Based on this project plan, design a system architecture: ${projectPlan.response}`,
        modelContext,
        { phase: 'architecture' }
      );
      
      this.addToHistory('architect', architecture.response);
      
      // Step 3: Have the Team Lead review and approve the plan
      const approval = await this.roleManager.assignTaskToRole(
        'teamLead',
        `Review this project plan and architecture. Approve or suggest changes:
         Project Plan: ${projectPlan.response}
         Architecture: ${architecture.response}`,
        modelContext,
        { phase: 'approval' }
      );
      
      this.addToHistory('teamLead', approval.response);
      
      // Step 4: Have the Software Engineer implement based on the plan
      const implementation = await this.roleManager.assignTaskToRole(
        'softwareEngineer',
        `Implement the system based on this approved plan and architecture:
         Project Plan: ${projectPlan.response}
         Architecture: ${architecture.response}
         Approval: ${approval.response}`,
        modelContext,
        { phase: 'implementation' }
      );
      
      this.addToHistory('softwareEngineer', implementation.response);
      
      // Step 5: Have the QA Engineer test the implementation
      const testing = await this.roleManager.assignTaskToRole(
        'qaEngineer',
        `Test this implementation and report any issues:
         Implementation: ${implementation.response}`,
        modelContext,
        { phase: 'testing' }
      );
      
      this.addToHistory('qaEngineer', testing.response);
      
      // Step 6: Have the Cybersecurity Analyst review for security issues
      const securityReview = await this.roleManager.assignTaskToRole(
        'cybersecurityAnalyst',
        `Review this implementation for security vulnerabilities:
         Implementation: ${implementation.response}`,
        modelContext,
        { phase: 'security' }
      );
      
      this.addToHistory('cybersecurityAnalyst', securityReview.response);
      
      // Step 7: Have the UI/UX Designer optimize the user interface
      const uiUxOptimization = await this.roleManager.assignTaskToRole(
        'uiUxDesigner',
        `Optimize the user interface and experience for this implementation:
         Implementation: ${implementation.response}`,
        modelContext,
        { phase: 'uiux' }
      );
      
      this.addToHistory('uiUxDesigner', uiUxOptimization.response);
      
      // Step 8: Have the SEO Manager optimize for search engines
      const seoOptimization = await this.roleManager.assignTaskToRole(
        'seoManager',
        `Optimize this implementation for search engines:
         Implementation: ${implementation.response}`,
        modelContext,
        { phase: 'seo' }
      );
      
      this.addToHistory('seoManager', seoOptimization.response);
      
      // Final step: Compile all results
      return {
        projectDescription,
        projectPlan: projectPlan.response,
        architecture: architecture.response,
        approval: approval.response,
        implementation: implementation.response,
        testing: testing.response,
        securityReview: securityReview.response,
        uiUxOptimization: uiUxOptimization.response,
        seoOptimization: seoOptimization.response,
        workflowHistory: this.workflowHistory
      };
    } catch (error) {
      console.error('Workflow execution failed:', error);
      throw new Error(`Workflow execution failed: ${error.message}`);
    }
  }
  
  async executeIterativeWorkflow(projectDescription, iterations = 3) {
    console.log(`Starting iterative workflow execution for: ${projectDescription} with ${iterations} iterations`);
    
    let currentProjectDescription = projectDescription;
    let iterationResults = [];
    
    for (let i = 0; i < iterations; i++) {
      console.log(`Executing iteration ${i + 1}`);
      
      try {
        const result = await this.executeWorkflow(currentProjectDescription);
        iterationResults.push({
          iteration: i + 1,
          result: result
        });
        
        // Update the project description for the next iteration based on feedback
        currentProjectDescription = `Refined project based on previous iteration: ${projectDescription}
          Previous implementation feedback: ${result.testing}
          Security considerations: ${result.securityReview}`;
          
      } catch (error) {
        console.error(`Iteration ${i + 1} failed:`, error);
        iterationResults.push({
          iteration: i + 1,
          error: error.message
        });
      }
    }
    
    return {
      projectDescription,
      iterations: iterationResults
    };
  }
  
  async coordinateRoles(role1, task1, role2, task2, taskContext = {}) {
    // Coordinate between two roles for collaborative work
    console.log(`Coordinating between ${role1} and ${role2}`);
    const modelContext = new ModelContext();
    
    try {
      // Assign tasks to both roles
      const result1 = await this.roleManager.assignTaskToRole(role1, task1, modelContext, taskContext);
      const result2 = await this.roleManager.assignTaskToRole(role2, task2, modelContext, taskContext);
      
      // Have them review each other's work
      const review1 = await this.roleManager.assignTaskToRole(
        role1,
        `Review this work from ${role2} and provide feedback: ${result2.response}`,
        modelContext,
        { ...taskContext, phase: 'review' }
      );
      
      const review2 = await this.roleManager.assignTaskToRole(
        role2,
        `Review this work from ${role1} and provide feedback: ${result1.response}`,
        modelContext,
        { ...taskContext, phase: 'review' }
      );
      
      // Consolidate the results
      const consolidation = await this.roleManager.assignTaskToRole(
        'teamLead',
        `Consolidate these two pieces of work and reviews:
         Work 1 (${role1}): ${result1.response}
         Work 2 (${role2}): ${result2.response}
         Review 1: ${review1.response}
         Review 2: ${review2.response}`,
        modelContext,
        { ...taskContext, phase: 'consolidation' }
      );
      
      return {
        role1: { role: role1, work: result1.response, review: review1.response },
        role2: { role: role2, work: result2.response, review: review2.response },
        consolidated: consolidation.response
      };
    } catch (error) {
      console.error('Role coordination failed:', error);
      throw new Error(`Role coordination failed: ${error.message}`);
    }
  }
  
  addToHistory(role, response) {
    this.workflowHistory.push({
      timestamp: new Date().toISOString(),
      role: role,
      response: response
    });
  }
  
  getWorkflowHistory() {
    return this.workflowHistory;
  }
}

module.exports = WorkflowCoordinator;