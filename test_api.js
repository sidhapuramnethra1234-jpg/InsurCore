const axios = require('axios');

async function testApi() {
    try {
        const response = await axios.post('http://localhost:5000/api/policies/calculate', {
            age: 30,
            coverage_amount: 100000,
            product_id: 'TERM-01'
        });
        console.log("SUCCESS RESPONSE:", response.data);
    } catch (error) {
        console.error("API ERROR:", error.response ? error.response.data : error.message);
    }
}

testApi();