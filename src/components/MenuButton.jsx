import React from 'react';

const MenuButton = ({ onClick, icon, label, colorClass }) => {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center bg-white p-5 rounded-2xl shadow-sm border border-gray-100 active:scale-95 transition-all w-full"
    >
      <div className={`${colorClass} p-3 rounded-full mb-2`}>
        {icon}
      </div>
      <span className="font-semibold text-gray-700 text-sm">{label}</span>
    </button>
  );
};

export default MenuButton;