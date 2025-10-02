const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Load configuration
const config = require('../configs/mcp.config.js');

// Import core modules
const AIModelManager = require('./models/AIModelManager.js');
const RoleManager = require('./team/RoleManager.js');
const WorkflowCoordinator = require('./coordinator/WorkflowCoordinator.js');
const ModelContext = require('./models/ModelContext.js');

const app = express();
const PORT = config.server.port;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, '../public')));

// Initialize core components
const aiModelManager = new AIModelManager(config);
const roleManager = new RoleManager(config, aiModelManager);
const workflowCoordinator = new WorkflowCoordinator(roleManager, aiModelManager);

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// API endpoint to initiate a workflow
app.post('/api/workflow', async (req, res) => {
  try {
    const { projectDescription } = req.body;
    
    if (!projectDescription) {
      return res.status(400).json({ error: 'Project description is required' });
    }
    
    const result = await workflowCoordinator.executeWorkflow(projectDescription);
    res.json(result);
  } catch (error) {
    console.error('Workflow execution error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// API endpoint to initiate an iterative workflow
app.post('/api/workflow/iterative', async (req, res) => {
  try {
    const { projectDescription, iterations } = req.body;
    
    if (!projectDescription) {
      return res.status(400).json({ error: 'Project description is required' });
    }
    
    const result = await workflowCoordinator.executeIterativeWorkflow(
      projectDescription, 
      iterations || 3
    );
    res.json(result);
  } catch (error) {
    console.error('Iterative workflow execution error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// API endpoint to coordinate between two roles
app.post('/api/coordinate', async (req, res) => {
  try {
    const { role1, task1, role2, task2, context } = req.body;
    
    if (!role1 || !task1 || !role2 || !task2) {
      return res.status(400).json({ 
        error: 'role1, task1, role2, and task2 are all required' 
      });
    }
    
    const result = await workflowCoordinator.coordinateRoles(
      role1, task1, role2, task2, context || {}
    );
    res.json(result);
  } catch (error) {
    console.error('Role coordination error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// API endpoint to get role information
app.get('/api/roles', (req, res) => {
  res.json(roleManager.listRoles());
});

// API endpoint to assign a task to a specific role
app.post('/api/roles/:roleKey/task', async (req, res) => {
  try {
    const { roleKey } = req.params;
    const { task, context } = req.body;
    
    if (!task) {
      return res.status(400).json({ error: 'Task is required' });
    }
    
    const modelContext = new ModelContext();
    const result = await roleManager.assignTaskToRole(roleKey, task, modelContext, context);
    res.json(result);
  } catch (error) {
    console.error('Task assignment error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`MCP Server is running on port ${PORT}`);
  console.log(`Access the web interface at http://localhost:${PORT}`);
});