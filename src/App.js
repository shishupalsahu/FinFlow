import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Insights from './components/Insights';

function App() {
  const [role, setRole] = useState('Admin');
  const [activeTab, setActiveTab] = useState('Dashboard');

  // This function decides which page to show
  const renderContent = () => {
    if (activeTab === 'Dashboard') return <Dashboard role={role} />;
    if (activeTab === 'Transactions') return <Transactions role={role} />;
    if (activeTab === 'Insights') return <Insights />;
  };

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900">
      <Layout role={role} setRole={setRole} activeTab={activeTab} setActiveTab={setActiveTab}>
        {renderContent()}
      </Layout>
    </div>
  );
}

export default App;
// import React, { useState } from 'react';
// import Layout from './components/Layout';
// import Dashboard from './components/Dashboard';

// function App() {
//   // Global state for user role (Admin or Viewer)
//   const [role, setRole] = useState('Admin');

//   return (
//     <div className="min-h-screen bg-gray-50 text-slate-900">
//       <Layout role={role} setRole={setRole}>
//         <Dashboard role={role} />
//       </Layout>
//     </div>
//   );
// }

// export default App;