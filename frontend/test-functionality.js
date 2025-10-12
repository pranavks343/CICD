// Comprehensive functionality test
async function testBackendAPI() {
  const baseURL = 'http://localhost:8080/api';
  
  console.log('🔗 Testing Backend API Connection...\n');
  
  const tests = [
    {
      name: 'User Count',
      url: `${baseURL}/users/count`,
      expected: 'number'
    },
    {
      name: 'All Users',
      url: `${baseURL}/users`,
      expected: 'array'
    }
  ];
  
  for (const test of tests) {
    try {
      const response = await fetch(test.url);
      const data = await response.json();
      
      if (response.ok) {
        const isValid = test.expected === 'number' ? 
          typeof data === 'number' : 
          Array.isArray(data);
          
        console.log(`✅ ${test.name}: ${isValid ? 'PASS' : 'FAIL'} (${typeof data === 'object' ? JSON.stringify(data).substring(0, 50) + '...' : data})`);
      } else {
        console.log(`❌ ${test.name}: FAIL - Status ${response.status}`);
      }
    } catch (error) {
      console.log(`❌ ${test.name}: ERROR - ${error.message}`);
    }
  }
}

async function testFrontendPages() {
  console.log('\n🌐 Testing Frontend Pages...\n');
  
  const pages = [
    { name: 'Home Page', url: 'http://localhost:3002/' },
    { name: 'Login Page', url: 'http://localhost:3002/login' },
    { name: 'Register Page', url: 'http://localhost:3002/register' }
  ];
  
  for (const page of pages) {
    try {
      const response = await fetch(page.url);
      const html = await response.text();
      
      // Check for React app mounting
      const hasReactRoot = html.includes('id="root"');
      const hasTitle = html.includes('<title>');
      
      console.log(`✅ ${page.name}: ${response.status === 200 ? 'ACCESSIBLE' : 'FAILED'} ${hasReactRoot ? '(React Ready)' : '(No React Root)'}`);
    } catch (error) {
      console.log(`❌ ${page.name}: ERROR - ${error.message}`);
    }
  }
}

async function testAuthenticationFlow() {
  console.log('\n🔐 Testing Authentication Flow...\n');
  
  const baseURL = 'http://localhost:8080/api';
  
  // Test login with demo credentials
  const loginData = {
    email: 'admin@healthvault.com',
    password: 'password123'
  };
  
  try {
    const response = await fetch(`${baseURL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(loginData)
    });
    
    const result = await response.json();
    
    if (response.ok && result.token) {
      console.log('✅ Login: SUCCESS - Token received');
      console.log(`   User: ${result.user?.name || 'Unknown'}`);
      console.log(`   Role: ${result.user?.role || 'Unknown'}`);
      
      // Test protected endpoint with token
      const protectedResponse = await fetch(`${baseURL}/users`, {
        headers: {
          'Authorization': `Bearer ${result.token}`
        }
      });
      
      if (protectedResponse.ok) {
        console.log('✅ Protected Endpoint: SUCCESS - Token valid');
      } else {
        console.log('❌ Protected Endpoint: FAILED - Token invalid');
      }
      
    } else {
      console.log(`❌ Login: FAILED - ${result.message || 'Unknown error'}`);
    }
  } catch (error) {
    console.log(`❌ Login: ERROR - ${error.message}`);
  }
}

// Run all tests
async function runAllTests() {
  console.log('🧪 COMPREHENSIVE FUNCTIONALITY TEST');
  console.log('====================================\n');
  
  await testBackendAPI();
  await testFrontendPages();
  await testAuthenticationFlow();
  
  console.log('\n✅ Test Suite Complete!\n');
  console.log('📋 Next Steps:');
  console.log('   1. Open http://localhost:3002 in your browser');
  console.log('   2. Try logging in with: admin@healthvault.com / password123');
  console.log('   3. Navigate through different pages to test functionality');
  console.log('   4. Test different user roles (doctor, nurse, admin)');
}

runAllTests();
