"use client";

import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  fullWidth?: boolean;
  variant?: "solid" | "outline";
  className?: string; //  allow extra classes
};

export const Button = ({
  children,
  onClick,
  fullWidth,
  variant = "solid",
  className = "",
}: ButtonProps) => {
  const baseStyles =
    "px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg";
  const solidStyles =
    "bg-purple-600 text-white hover:bg-purple-700 hover:shadow-purple-500/50";
  const outlineStyles =
    "border border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white hover:shadow-purple-500/50";

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${
        variant === "outline" ? outlineStyles : solidStyles
      } ${fullWidth ? "w-full" : "inline-block"} ${className}`}
    >
      {children}
    </button>
  );
};
