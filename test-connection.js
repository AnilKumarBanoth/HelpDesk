// Simple test script to verify backend connection
const axios = require('axios');

const testConnection = async () => {
  try {
    console.log('🔍 Testing backend connection...');
    
    // Test health endpoint
    const healthResponse = await axios.get('http://localhost:5000/api/health');
    console.log('✅ Health check passed:', healthResponse.data);
    
    // Test login endpoint
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      username: 'admin',
      password: 'admin123'
    });
    console.log('✅ Login test passed:', loginResponse.data.user);
    
    console.log('\n🎉 Backend is working correctly!');
    console.log('🌐 Frontend URL: http://localhost:4028');
    console.log('🔧 Backend URL: http://localhost:5000');
    console.log('\n📝 Login credentials:');
    console.log('   Username: admin');
    console.log('   Password: admin123');
    
  } catch (error) {
    console.error('❌ Connection test failed:');
    console.error('Make sure the backend is running on http://localhost:5000');
    console.error('Error:', error.message);
  }
};

testConnection();