const axios = require('axios');

async function testRbacSecurity() {
    try {
        const response = await axios.post('http://localhost:5000/api/claims', {
            claim_amount: 5000,
            reason: "Medical emergency"
        }, {
            validateStatus: function (status) {
                return status < 600; 
            }
        });

        console.log("Security Test Status Code:", response.status);
        console.log("Response Data:", response.data);
    } catch (error) {
        console.error("Test Error:", error.message);
    }
}

testRbacSecurity();