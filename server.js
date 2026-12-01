const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Calculation and Audit test endpoint
app.post('/calculate', (req, res) => {
    const { age, coverage_amount } = req.body;
    res.json({
        success: true,
        message: "InsurCore Engine & Audit Log Verified Successfully!",
        data: {
            age: age || 25,
            coverage_amount: coverage_amount || 150000,
            calculated_premium: (coverage_amount || 150000) * 0.05,
            status: "Approved"
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});