import React from "react";
import b1 from "../../assets/website/Group 1321317423.png";
import { FaChevronDown } from "react-icons/fa";

const DecentralizedFuture2 = () => {
  return (
    <>
      {/* Section 1: Platform Features */}
      <section className="bg-[#151515] overflow-x-hidden text-white py-16 px-6 md:px-[13rem]">
        <div className="text-center mb-12">
          <h6 className="gradient-text text-[1.8rem] font-semibold">
            Next-Gen Crypto Investing
          </h6>
          <h2 className="text-[2.5rem] sm:text-[4rem] font-bold mt-4">
            Why Invest With Us?
          </h2>
          <p className="text-2xl text-gray-200 mt-4 max-w-7xl mx-auto">
            Our platform offers AI-driven trading , multi-level referral rewards, and secure transactions via USDT (BEP20) on Binance Smart Chain. Start with a minimum $100 and grow your wealth 
          </p>
          <ul className="text-2xl text-gray-300 mt-10 max-w-3xl mx-auto">
            <li>AI-powered trading for consistent returns</li>
            <li>Earn 5% instant referral bonuses</li>
            <li>Weekly team rewards and high-value bonuses</li>
            <li>Secure wallet integration with Binance Smart Chain</li>
          </ul>
        </div>
      </section>

      {/* Section 2: CTA */}
      <section className="bg-[#1D1E1E] text-white py-16 px-6 md:px-[13rem] overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <h6 className="gradient-text text-lg font-semibold">START YOUR JOURNEY</h6>
          <h2 className="text-[2.5rem] sm:text-[3.5rem] font-bold mt-4 leading-tight">
            Build Wealth with <br />
            AI-Powered Crypto Investing
          </h2>
          <p className="text-xl text-gray-300 mt-4">
            Join our platform today with a $5 subscription, link your wallet, and start investing in packages starting at $100. Earn profit, build your referral network, and unlock weekly rewards. Your financial future begins now!
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button className="custom-gradient-button text-white px-6 py-3 text-lg rounded-full font-medium">
              Sign Up Now
            </button>
            <button className="px-7 text-lg py-3 rounded-full bg-[#292929] hover:bg-[#383838] text-white font-semibold transition">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default DecentralizedFuture2;