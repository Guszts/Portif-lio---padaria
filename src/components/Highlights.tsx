import React from 'react';

export function Highlights() {
  const highlights = [
    { text: "Handcrafted Daily" },
    { text: "Premium Ingredients" },
    { text: "Same-Day Pickup" },
    { text: "Small Batch Quality" },
  ];

  return (
    <div className="border-y border-bakery-border bg-bakery-bg">
      <div className="max-w-7xl mx-auto px-6 max-sm:px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {highlights.map((item, index) => (
            <div 
              key={index} 
              className={`flex items-center justify-center space-x-3 ${index !== highlights.length - 1 ? 'md:border-r border-bakery-border' : ''}`}
            >
              <span className="text-[14px] font-medium text-bakery-dark uppercase tracking-wide">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
