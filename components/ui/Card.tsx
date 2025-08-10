"use client";

import React from "react";
import { Button } from "./button";

type CardProps = {
  title: string;
  price: string;
  features: string[];
  buttonText: string;
  popular?: boolean;
};

export const Card = ({ title, price, features, buttonText, popular }: CardProps) => {
  return (
    <div
  className={`bg-white/10 p-6 rounded-xl border border-white/20 shadow-md hover:shadow-purple-500/40 transition ${
    popular ? "ring-2 ring-purple-500 bg-purple-500/10" : ""
  }`}
>

      {popular && (
        <div className="text-purple-400 font-bold mb-2 text-center">Most Popular</div>
      )}
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <p className="text-3xl font-extrabold mb-6">{price}</p>
      <ul className="mb-6 space-y-2">
        {features.map((feature, idx) => (
          <li key={idx} className="text-gray-300">
            {feature}
          </li>
        ))}
      </ul>
      <Button>{buttonText}</Button>
    </div>
  );
};
