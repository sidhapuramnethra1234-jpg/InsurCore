import React, { useState } from 'react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('policies');
  
  // Form states
  const [product_id, setProductId] = useState('PROD-01');
  const [baseRate, setBaseRate] = useState(100);
  const [age, setAge] = useState(30);
  const [coverageAmount, setCoverageAmount] = useState(500000);
  const [insuredId, setInsuredId] = useState('USER-101');
  
  const [output, setOutput] = useState('System ready. Submit a policy or claim to test endpoints.');

  const handleCreatePolicy = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/v1/policies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id,
          base_rate: parseFloat(baseRate),
          age: parseInt(age),
          coverage_amount: parseFloat(coverageAmount),
          insured_id: insuredId,
          start_date: '2026-01-01',
          end_date: '2027-01-01'
        })
      });
      const data = await response.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput(`Error: ${err.message}`);
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h1>🛡️ InsurCore Platform Dashboard</h1>
      <p>Digital Insurance Policy, Underwriting, and Claims Management Platform</p>

      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={() => setActiveTab('policies')} 
          style={{ padding: '10px 20px', marginRight: '10px', background: activeTab === 'policies' ? '#007BFF' : '#ccc', color: '#fff', border: 'none', cursor: 'pointer' }}
        >
          Underwrite Policy
        </button>
        <button 
          onClick={() => setActiveTab('claims')} 
          style={{ padding: '10px 20px', background: activeTab === 'claims' ? '#007BFF' : '#ccc', color: '#fff', border: 'none', cursor: 'pointer' }}
        >
          Claims Management
        </button>
      </div>

      {activeTab === 'policies' && (
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '5px' }}>
          <h3>Create & Underwrite New Policy</h3>
          <form onSubmit={handleCreatePolicy} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label>Product ID: <input value={product_id} onChange={e => setProductId(e.target.value)} /></label>
            <label>Base Rate: <input type="number" value={baseRate} onChange={e => setBaseRate(e.target.value)} /></label>
            <label>Insured Age: <input type="number" value={age} onChange={e => setAge(e.target.value)} /></label>
            <label>Coverage Amount: <input type="number" value={coverageAmount} onChange={e => setCoverageAmount(e.target.value)} /></label>
            <label>Insured ID: <input value={insuredId} onChange={e => setInsuredId(e.target.value)} /></label>
            <button type="submit" style={{ padding: '10px', background: '#28a745', color: '#fff', border: 'none', cursor: 'pointer' }}>Calculate & Issue Policy</button>
          </form>
        </div>
      )}

      {activeTab === 'claims' && (
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '5px' }}>
          <h3>Claims Adjudication Portal</h3>
          <p>Submit and adjudicate claims with immutable audit logging enabled.</p>
        </div>
      )}

      <div style={{ marginTop: '20px', background: '#f4f4f4', padding: '15px', borderRadius: '5px' }}>
        <h4>Live Output / API Response:</h4>
        <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{output}</pre>
      </div>
    </div>
  );
}

export default App;