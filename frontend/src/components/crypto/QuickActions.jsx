import React from 'react';
import { UserPlus, Download, Upload, HelpCircle, Users, Box, Repeat, ArrowRightCircle } from 'lucide-react';

const QuickActions = ({ actions }) => {
  const iconMap = {
    'user-plus': UserPlus,
    'download': Download,
    'upload': Upload,
    'help-circle': HelpCircle,
    'users': Users,
    'box': Box,
    'repeat': Repeat,
    'arrow-right-circle': ArrowRightCircle
  };
  
  return (
    <div className="px-4 py-6">
      <div className="grid grid-cols-4 gap-4">
        {actions.map((action) => {
          const IconComponent = iconMap[action.icon];
          return (
            <button
              key={action.id}
              className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-[#0f1621] transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-[#0f1621] border border-gray-700 flex items-center justify-center">
                <IconComponent className="w-6 h-6 text-cyan-400" />
              </div>
              <span className="text-white text-xs text-center">{action.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;
