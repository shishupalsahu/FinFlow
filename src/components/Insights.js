import React from 'react';
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

const Insights = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      
      {/* Insight 1: Highest Spending */}
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 flex items-start gap-3">
        <TrendingDown className="text-blue-500 mt-1 flex-shrink-0" size={20} />
        <div>
          <h4 className="text-sm font-semibold text-blue-900">Highest Spending</h4>
          <p className="text-sm text-blue-700 mt-1">Housing remains your highest expense category, taking up 54% of your total expenses.</p>
        </div>
      </div>

      {/* Insight 2: Monthly Comparison */}
      <div className="bg-green-50 p-4 rounded-lg border border-green-100 flex items-start gap-3">
        <TrendingUp className="text-green-500 mt-1 flex-shrink-0" size={20} />
        <div>
          <h4 className="text-sm font-semibold text-green-900">Monthly Comparison</h4>
          <p className="text-sm text-green-700 mt-1">You spent 15% less this month compared to last month. Great job saving!</p>
        </div>
      </div>

      {/* Insight 3: General Observation */}
      <div className="bg-orange-50 p-4 rounded-lg border border-orange-100 flex items-start gap-3">
        <AlertCircle className="text-orange-500 mt-1 flex-shrink-0" size={20} />
        <div>
          <h4 className="text-sm font-semibold text-orange-900">Observation</h4>
          <p className="text-sm text-orange-700 mt-1">Transport costs have spiked slightly this week. Consider reviewing your recent rides.</p>
        </div>
      </div>

    </div>
  );
};

export default Insights;