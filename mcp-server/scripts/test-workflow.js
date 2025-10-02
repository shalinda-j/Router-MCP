const axios = require('axios');

// Test the MCP server API
async function testWorkflow() {
  try {
    console.log('Testing MCP Server Workflow API...');
    
    // Test server status
    const statusResponse = await axios.get('http://localhost:3000/');
    console.log('Server Status:', statusResponse.data);
    
    // Test workflow execution
    const workflowResponse = await axios.post('http://localhost:3000/api/workflow', {
      projectDescription: 'Build a simple e-commerce website with React frontend and Node.js backend'
    });
    
    console.log('Workflow Result:', JSON.stringify(workflowResponse.data, null, 2));
    
    // Test getting roles
    const rolesResponse = await axios.get('http://localhost:3000/api/roles');
    console.log('Available Roles:', rolesResponse.data);
    
  } catch (error) {
    console.error('Error testing MCP server:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Status code:', error.response.status);
    }
  }
}

testWorkflow();