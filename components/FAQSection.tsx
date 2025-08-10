"use client";
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem = ({ question, answer }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-black/20 rounded-xl shadow-md bg-white/80 backdrop-blur-md hover:shadow-lg hover:shadow-purple-400/30 transition-all duration-300 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 flex justify-between items-center text-left"
      >
        <span className="text-lg font-semibold text-gray-900">{question}</span>
        <FiChevronDown
          className={`transform transition-transform duration-300 text-gray-600 ${
            isOpen ? "rotate-180" : ""
          }`}
          size={20}
        />
      </button>

      <div
        className={`px-5 pb-4 text-gray-700 text-sm transition-all duration-300 ${
          isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}
      >
        {answer}
      </div>
    </div>
  );
};

export default function FAQSection() {
  const faqs = [
    {
      question: "What is ADmyBRAND AI Suite?",
      answer:
        "ADmyBRAND AI Suite is an AI-powered marketing platform designed to optimize ad campaigns, increase conversions, and reduce costs.",
    },
    {
      question: "Can I try it for free?",
      answer:
        "Yes! We offer a 14-day free trial with full access to all features so you can test before committing.",
    },
    {
      question: "Do you offer customer support?",
      answer:
        "Absolutely. Our support team is available 24/7 via chat and email to assist you.",
    },
  ];

  return (
    <section className="max-w-5xl mx-auto mt-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-10 text-purple-600">
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <FAQItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </section>
  );
}
