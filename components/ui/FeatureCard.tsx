"use client";

import React from "react";

type FeatureCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  borderColor?: string;
  hoverColor?: string;
  className?: string;
};

const FeatureCard = ({
  icon,
  title,
  description,
  borderColor = "border-purple-400",
  hoverColor = "hover:shadow-purple-500/40",
  className = "",
}: FeatureCardProps) => {
  return (
    <div
      className={`group bg-gradient-to-br from-white/5 to-white/0 rounded-2xl p-6 flex flex-col items-center text-center border ${borderColor} transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-xl ${hoverColor} ${className}`}
    >
      {/* Icon */}
      <div className="mb-4 text-5xl transform group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>

      {/* Title */}
      <h3 className="font-bold text-xl mb-2 text-white group-hover:text-purple-300 transition-colors duration-300">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-300 text-sm leading-relaxed group-hover:text-gray-200">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;
