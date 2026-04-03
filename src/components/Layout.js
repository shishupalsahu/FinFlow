import React from 'react';
import { LayoutDashboard, ReceiptText, PieChart, UserCircle } from 'lucide-react';

const Layout = ({ children, role, setRole, activeTab, setActiveTab }) => {
  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="w-64 min-h-screen bg-white border-r border-gray-200 p-6 fixed">
        <h1 className="text-2xl font-bold text-blue-600 mb-10">FinFlow</h1>
        <nav className="space-y-4">
          <div 
            onClick={() => setActiveTab('Dashboard')}
            className={`flex items-center gap-3 font-medium cursor-pointer transition-colors ${activeTab === 'Dashboard' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
          >
            <LayoutDashboard size={20} /> Dashboard
          </div>
          <div 
            onClick={() => setActiveTab('Transactions')}
            className={`flex items-center gap-3 font-medium cursor-pointer transition-colors ${activeTab === 'Transactions' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
          >
            <ReceiptText size={20} /> Transactions
          </div>
          <div 
            onClick={() => setActiveTab('Insights')}
            className={`flex items-center gap-3 font-medium cursor-pointer transition-colors ${activeTab === 'Insights' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
          >
            <PieChart size={20} /> Insights
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="ml-64 w-full p-8">
        <header className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-semibold">
            {activeTab === 'Dashboard' && 'Welcome back, User'}
            {activeTab === 'Transactions' && 'Transaction History'}
            {activeTab === 'Insights' && 'Financial Insights'}
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500 font-medium">Role: {role}</span>
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              className="border border-gray-300 rounded-md px-2 py-1 text-sm bg-white cursor-pointer"
            >
              <option value="Admin">Admin</option>
              <option value="Viewer">Viewer</option>
            </select>
            <UserCircle className="text-gray-400" size={32} />
          </div>
        </header>
        {children}
      </main>
    </div>
  );
};

export default Layout;
// import React from 'react';
// import { LayoutDashboard, ReceiptText, PieChart, UserCircle } from 'lucide-react';

// const Layout = ({ children, role, setRole }) => {
//   return (
//     <div className="flex">
//       {/* Sidebar */}
//       <aside className="w-64 min-h-screen bg-white border-r border-gray-200 p-6 fixed">
//         <h1 className="text-2xl font-bold text-blue-600 mb-10">FinFlow</h1>
//         <nav className="space-y-4">
//           <div className="flex items-center gap-3 text-blue-600 font-medium cursor-pointer">
//             <LayoutDashboard size={20} /> Dashboard
//           </div>
//           <div className="flex items-center gap-3 text-gray-500 hover:text-blue-600 cursor-pointer transition-colors">
//             <ReceiptText size={20} /> Transactions
//           </div>
//           <div className="flex items-center gap-3 text-gray-500 hover:text-blue-600 cursor-pointer transition-colors">
//             <PieChart size={20} /> Insights
//           </div>
//         </nav>
//       </aside>

//       {/* Main Content Area */}
//       <main className="ml-64 w-full p-8">
//         <header className="flex justify-between items-center mb-8">
//           <h2 className="text-xl font-semibold">Welcome back, User</h2>
//           <div className="flex items-center gap-4">
//             <span className="text-sm text-gray-500 font-medium">Role: {role}</span>
//             <select 
//               value={role} 
//               onChange={(e) => setRole(e.target.value)}
//               className="border border-gray-300 rounded-md px-2 py-1 text-sm bg-white"
//             >
//               <option value="Admin">Admin</option>
//               <option value="Viewer">Viewer</option>
//             </select>
//             <UserCircle className="text-gray-400" size={32} />
//           </div>
//         </header>
//         {children}
//       </main>
//     </div>
//   );
// };

// export default Layout;
