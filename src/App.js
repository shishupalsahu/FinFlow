import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';

function App() {
  // Global state for user role (Admin or Viewer)
  const [role, setRole] = useState('Admin');

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900">
      <Layout role={role} setRole={setRole}>
        <Dashboard role={role} />
      </Layout>
    </div>
  );
}

export default App;