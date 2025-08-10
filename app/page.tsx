"use client";
import Header from "../components/Header";
import { Button } from "../components/ui/button";
import FeatureCard from "../components/ui/FeatureCard";
import TestimonialCard from "../components/ui/TestimonialCard";
import FAQSection from "../components/FAQSection";
import Footer from "../components/Footer";
import CTASection from "../components/CTASection";

import {
  Rocket,
  Sparkles,
  ShieldCheck,
  Zap,
  Cpu,
  ChartBar,
} from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "AI-Powered Campaigns",
      description: "Launch smart campaigns that adapt and learn in real-time.",
      bg: "from-yellow-100 to-yellow-50",
      text: "text-yellow-800",
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Automated Optimization",
      description: "Let AI improve your performance automatically.",
      bg: "from-orange-100 to-orange-50",
      text: "text-orange-800",
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Data Privacy First",
      description: "Built with strong privacy standards from the ground up.",
      bg: "from-green-100 to-green-50",
      text: "text-green-800",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Real-time Analytics",
      description: "Track performance instantly with live metrics.",
      bg: "from-pink-100 to-pink-50",
      text: "text-pink-800",
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "Smart Audience Targeting",
      description: "Reach the perfect audience with AI-driven insights.",
      bg: "from-blue-100 to-blue-50",
      text: "text-blue-800",
    },
    {
      icon: <ChartBar className="w-8 h-8" />,
      title: "Detailed Insights",
      description: "Get clear, actionable insights for better decisions.",
      bg: "from-red-100 to-red-50",
      text: "text-red-800",
    },
  ];

  const pricingPlans = [
    {
      title: "Basic",
      price: "$19/mo",
      features: ["Feature A", "Feature B", "Feature C"],
      buttonText: "Get Basic",
    },
    {
      title: "Pro",
      price: "$49/mo",
      features: ["Feature A", "Feature B", "Feature C", "Feature D"],
      buttonText: "Get Pro",
      popular: true,
    },
    {
      title: "Enterprise",
      price: "$99/mo",
      features: ["All Features", "Priority Support", "Custom Integrations"],
      buttonText: "Contact Us",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director, TechFlow",
      text: "ADmyBRAND's AI tools helped us cut costs and improve ad performance drastically.",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "James Smith",
      role: "CEO, GrowthCorp",
      text: "Our campaigns are now more efficient than ever — incredible results in weeks!",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Alicia Lee",
      role: "CMO, BrandWave",
      text: "The real-time analytics are a game-changer. We make faster and smarter decisions now.",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

  return (
    <div>
      <Header />

      
    <main className="pt-20 min-h-screen text-gray-300 px-4 pt-20 sm:px-6 py-12 sm:py-20">

     {/* Hero Section */}
<div className="relative overflow-hidden rounded-3xl p-8 sm:p-16 bg-gradient-to-r from-black via-gray-900 to-white border-2 border-purple-500 shadow-[0_0_40px_rgba(168,85,247,0.6)] backdrop-blur-xl max-w-5xl mx-auto text-center">
  {/* Background Glow */}
  <div className="absolute top-[-50px] left-[-50px] w-[300px] h-[300px] bg-purple-500/30 rounded-full blur-3xl"></div>
  <div className="absolute bottom-[-60px] right-[-60px] w-[250px] h-[250px] bg-purple-300/20 rounded-full blur-3xl"></div>

  {/* Headline */}
  <h1 className="relative z-10 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
    Supercharge Your Marketing with{" "}
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 animate-gradient">
      AI
    </span>
  </h1>

  {/* Subtext */}
  <p className="relative z-10 mt-6 text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
    ADmyBRAND AI Suite helps you automate, optimize, and scale your
    digital campaigns — effortlessly.
  </p>
</div>


        {/* Buttons */}
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 w-full">
          <Button className="w-full sm:w-auto px-8 py-4 text-lg rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-[0_0_25px_rgba(236,72,153,0.9)] transition-all">
            Get Started Free
          </Button>
          <Button variant="outline" className="w-full sm:w-auto px-8 py-4 text-lg rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 border-purple-400 text-white hover:bg-purple-500/10 transition-all">
         Watch Demo
         </Button>

        </div>
     

      {/* Features Section */}
      <section className="w-full max-w-7xl mx-auto mt-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-700 py-16 rounded-2xl shadow-xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-white drop-shadow-md">
          Powerful Features
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              className="bg-white/80 p-6 rounded-xl shadow-lg border border-white/40 hover:shadow-2xl hover:shadow-yellow-300/30 transition-all backdrop-blur-md"
            />
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-6xl mx-auto mt-20 px-4 sm:px-6">
        <h2 className="text-3xl text-black sm:text-4xl font-bold mb-10 text-center">Pricing Plans</h2>
        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {pricingPlans.map(({ title, price, features, buttonText, popular }, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-2xl border backdrop-blur-md ${
                popular
                  ? "bg-gradient-to-br from-yellow-500 to-orange-500 text-black shadow-lg shadow-orange-500/50 border-transparent scale-105"
                  : "bg-white/70 border-yellow-200 text-black"
              } transition-transform hover:scale-105`}
            >
              {popular && (
                <span className="text-sm bg-white text-orange-600 font-semibold px-3 py-1 rounded-full mb-4 inline-block">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl font-bold">{title}</h3>
              <p className="text-4xl font-extrabold mt-2">{price}</p>
              <ul className={`mt-6 space-y-2 break-words ${popular ? "text-white/90" : "text-gray-700"}`}>
                {features.map((f, i) => (
                  <li key={i}>• {f}</li>
                ))}
              </ul>
              <Button
  className={`mt-6 w-full ${
    popular
      ? "bg-purple text-black hover:bg-gray-100" // Changed from text-orange-600 → text-black
      : "bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:shadow-lg hover:shadow-orange-400/50"
  }`}
>
                {buttonText}
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-6xl mx-auto mt-20 px-4 sm:px-6 py-16 rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-lg">
        <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center text-black">
          What Our Clients Say
        </h2>
        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-6 border border-black shadow-lg hover:shadow-[0_0_20px_rgba(0,0,0,0.5)] transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-16 h-16 rounded-full border border-black"
                />
                <p className="italic text-black">{t.text}</p>
                <h3 className="text-lg font-bold text-black">{t.name}</h3>
                <p className="text-sm text-black">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-5xl mx-auto mt-20 px-4 sm:px-6">
        <FAQSection />
      </section>

     {/* CTA Section */}
     <CTASection />

      {/* Footer */}
      <Footer />
    </main>
</div>
  );
}
