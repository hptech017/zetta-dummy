import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import countrybgimg2 from "../../assets/countrybgimg2.png";

const faqs = [
  {
    question: "What is this crypto investment platform?",
    answer:
      "Our platform is a secure and scalable web-based system integrated with Binance Smart Chain, offering AI-powered trading, multi-level referral rewards, and seamless USDT (BEP20) transactions to help you grow your wealth.",
  },
  {
    question: "How do I start investing?",
    answer:
      "Register with your email, pay a $5 subscription fee to unlock features, link your external wallet, and choose an investment package starting at $100..",
  },
  {
    question: "How does the referral program work?",
    answer:
      "Earn 5% of the investment amount instantly when you refer someone directly. For example, a $100 referral package earns you $5. Build your network to unlock additional weekly team rewards.",
  },
  {
    question: "What are the withdrawal terms?",
    answer:
      "The minimum withdrawal is $20 . To withdraw your capital, and it will be processed after 30 days. Keep your capital deposited to continue earning returns.",
  },
  {
    question: "How to become eligible for income from all 5 level?",
    answer:
      "Unlock all 5 level refer 3 direct user.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-[#151515] sm:min-h-screen py-14 flex items-center justify-center px-4 relative">
      <div className="w-full max-w-6xl z-20">
        <h6 className="text-center gradient-text text-lg font-semibold">
          Frequently Asked Questions
        </h6>
        <h2 className="text-white text-[2.5rem] sm:text-[4rem] font-bold text-center mb-4">
          Questions & Answers
        </h2>
        <p className="text-center text-lg sm:text-xl my-4 max-w-3xl mx-auto text-gray-300">
          Everything you need to know about our crypto investment platform, AI trading, referrals, and more. Reach out if you have additional questions!
        </p>

        {faqs.map((faq, index) => (
          <div key={index} className="mb-4 relative z-50">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full bg-[#232323] hover:bg-[#1b1b1b] text-white text-left p-5 rounded-xl flex justify-between items-center text-xl transition duration-300"
            >
              <span>{faq.question}</span>
              <FaChevronDown
                className={`w-5 h-5 transform transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""
                  }`}
              />
            </button>
            {openIndex === index && (
              <div className="bg-black/40 text-gray-300 text-lg p-5 rounded-b-xl transition-all duration-300">
                {faq.answer}
              </div>
            )}
          </div>
        ))}

        {/* Optional background image if needed */}
        {/* <img
          src={countrybgimg2}
          className="absolute bottom-0 right-0 z-10 w-[70rem] opacity-10 pointer-events-none"
          alt=""
        /> */}
      </div>
    </div>
  );
}