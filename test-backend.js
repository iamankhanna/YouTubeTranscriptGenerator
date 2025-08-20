const axios = require('axios');

async function testBackend() {
    try {
        console.log('🧪 Testing backend server...');

        // Test health endpoint
        const healthResponse = await axios.get('http://localhost:5001/api/health');
        console.log('✅ Health check passed:', healthResponse.data);

        // Test transcript endpoint with a sample URL
        const testUrl = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'; // Rick Roll video
        console.log('📹 Testing transcript endpoint with:', testUrl);

        const transcriptResponse = await axios.post('http://localhost:5001/api/transcript', {
            videoUrl: testUrl
        });

        console.log('✅ Transcript fetch successful!');
        console.log('📊 Found segments:', transcriptResponse.data.totalSegments);
        console.log('🔍 First segment preview:', transcriptResponse.data.transcript[0]?.text?.substring(0, 100) + '...');

    } catch (error) {
        if (error.code === 'ECONNREFUSED') {
            console.log('❌ Backend server is not running. Please start it first with: npm run server');
        } else if (error.response) {
            console.log('❌ API Error:', error.response.data);
        } else {
            console.log('❌ Error:', error.message);
        }
    }
}

// Run the test
testBackend(); 