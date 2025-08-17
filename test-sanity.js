const { createClient } = require('next-sanity');

const client = createClient({
  projectId: 'bn82lsuk',
  dataset: 'production',
  apiVersion: '2023-05-03',
  useCdn: false, // Force fresh data
});

async function testConnection() {
  try {
    console.log('Testing Sanity connection...');
    
    // Test 1: Basic query
    console.log('\nTest 1: Basic query');
    const testQuery = '*[0]';
    const result = await client.fetch(testQuery);
    console.log('Query result:', JSON.stringify(result, null, 2));
    
    // Test 2: Check posts
    console.log('\nTest 2: Check posts');
    const posts = await client.fetch('*[_type == "post"]');
    console.log(`Found ${posts.length} posts`);
    
    // Test 3: Check schema types
    console.log('\nTest 3: Check schema types');
    const types = await client.fetch('*[0]._type');
    console.log('Schema types sample:', types);
    
  } catch (error) {
    console.error('Error testing Sanity connection:');
    console.error('Message:', error.message);
    console.error('Code:', error.statusCode);
    console.error('Response:', error.responseBody);
    
    // Additional debug info
    console.log('\nDebug Info:');
    console.log('- Project ID:', client.config().projectId);
    console.log('- Dataset:', client.config().dataset);
    console.log('- CDN:', client.config().useCdn ? 'enabled' : 'disabled');
    console.log('- Token:', client.config().token ? 'present' : 'not present');
    console.log('- API Version:', client.config().apiVersion);
  }
}

testConnection();
