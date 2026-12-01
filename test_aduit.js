const axios = require('axios');

async function testAuditLogs() {
    try {
        // Triggering a policy calculation request which should log to audit system
        const response = await axios.post('http://localhost:5000/api/policies/calculate', {
            age: 25,
            coverage_amount: 150000,
            product_id: 'TERM-02'
        });

        console.log("Audit Test Response Status:", response.status);
        console.log("Audit Verification Success Data:", response.data);
    } catch (error) {
        console.error("Audit Test Error:", error.message);
    }
}

testAuditLogs();