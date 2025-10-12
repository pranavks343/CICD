// Simple page accessibility test
const pages = [
  'http://localhost:3002/',
  'http://localhost:3002/login',
  'http://localhost:3002/register',
  // These require authentication, so they'll redirect to login
  'http://localhost:3002/home',
  'http://localhost:3002/dashboard',
  'http://localhost:3002/patients',
  'http://localhost:3002/appointments',
  'http://localhost:3002/settings'
];

async function testPage(url) {
  try {
    const response = await fetch(url);
    console.log(`✓ ${url} - Status: ${response.status}`);
    return { url, status: response.status, success: true };
  } catch (error) {
    console.log(`✗ ${url} - Error: ${error.message}`);
    return { url, error: error.message, success: false };
  }
}

async function testAllPages() {
  console.log('Testing frontend page accessibility...\n');
  
  const results = [];
  for (const url of pages) {
    const result = await testPage(url);
    results.push(result);
  }
  
  console.log('\n=== Summary ===');
  const successful = results.filter(r => r.success).length;
  console.log(`${successful}/${results.length} pages accessible`);
  
  const failed = results.filter(r => !r.success);
  if (failed.length > 0) {
    console.log('\nFailed pages:');
    failed.forEach(f => console.log(`- ${f.url}: ${f.error}`));
  }
}

testAllPages();
