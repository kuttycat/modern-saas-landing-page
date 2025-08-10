"use client";

import React from "react";
import clsx from "clsx";

type TestimonialCardProps = {
  avatar: string;
  name: string;
  role: string;
  text: string;
};

export default function TestimonialCard({
  avatar,
  name,
  role,
  text,
}: TestimonialCardProps) {
  return (
    <div
      className={clsx(
        "relative rounded-xl p-6 border border-black shadow-md hover:shadow-[0_0_20px_rgba(0,0,0,0.4)] transition-all transform hover:-translate-y-1 hover:scale-105",
        "bg-white/90 backdrop-blur-sm"
      )}
    >
      {/* Avatar */}
      <div className="w-14 h-14 rounded-full overflow-hidden border border-black shadow-sm mx-auto mb-4">
        <img src={avatar} alt={name} className="w-full h-full object-cover" />
      </div>

      {/* Quote */}
      <p className="italic text-sm mb-4 text-center text-black">"{text}"</p>

      {/* Name & Role */}
      <div className="text-center">
        <p className="font-semibold text-black">{name}</p>
        <p className="text-sm text-gray-700">{role}</p>
      </div>
    </div>
  );
}
