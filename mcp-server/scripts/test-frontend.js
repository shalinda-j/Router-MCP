// Simple test to verify the frontend is being served
const axios = require('axios');

async function testFrontend() {
  try {
    console.log('Testing MCP Server Frontend...');
    
    // Test that the frontend HTML is being served
    const response = await axios.get('http://localhost:3000/');
    
    if (response.status === 200 && response.data.includes('<title>MCP Server Interface</title>')) {
      console.log('✅ Frontend is being served correctly');
    } else {
      console.log('❌ Frontend test failed - unexpected response');
    }
    
    // Test API endpoint
    const apiResponse = await axios.get('http://localhost:3000/api/roles');
    
    if (apiResponse.status === 200 && Array.isArray(apiResponse.data)) {
      console.log('✅ API is working correctly');
      console.log(`Found ${apiResponse.data.length} roles`);
    } else {
      console.log('❌ API test failed');
    }
    
  } catch (error) {
    console.error('Error testing frontend:', error.message);
  }
}

testFrontend();