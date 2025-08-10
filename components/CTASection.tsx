"use client";

import { Button } from "./ui/button";

export default function CTASection() {
  return (
    <section className="relative bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white py-20 px-6 text-center rounded-2xl shadow-xl max-w-6xl mx-auto mt-20">
      <h2 className="text-4xl font-bold mb-4">Ready to Supercharge Your Marketing?</h2>
      <p className="text-lg opacity-90 mb-8">
        Join thousands of businesses using ADmyBRAND AI Suite to boost ROI and reduce ad spend.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Button variant="solid" onClick={() => alert("Get Started!")}>
          Get Started
        </Button>
        <Button variant="outline" onClick={() => alert("Learn More")}>
          Learn More
        </Button>
      </div>
    </section>
  );
}
