import React from "react";
import cardimg from "../../assets/website/Group 1321317301.png";

const Testimonials = () => {
  return (
    <section className="bg-[#151515] text-white py-16 px-6 md:px-[13rem]">
      {/* Top Heading */}
      <div className="flex flex-col items-center mb-10 text-center">
        <h6 className="gradient-text text-lg font-semibold">Testimonials</h6>
        <h2 className="text-[2.5rem] sm:text-[3.5rem] font-bold mt-4">
          What Our Investors Say
        </h2>
        <p className="text-xl text-gray-300 sm:text-2xl mt-4 max-w-3xl">
          Our platform has empowered thousands of users to grow their wealth with AI-driven trading, referral rewards, and secure transactions on Binance Smart Chain.
        </p>
      </div>

      {/* Testimonial Card */}
      <div className="border border-[#333] rounded-3xl p-10 sm:p-[5rem] flex flex-col items-center text-center mt-5">
        <img src={cardimg} alt="User Avatar" className="w-[4rem] mb-8" />
        <h4 className="text-2xl sm:text-[2rem] font-semibold">
          This platform transformed my crypto investing journey
        </h4>
        <p className="text-lg text-gray-300 sm:text-xl mt-4 max-w-2xl">
          The AI-driven trading and 5% referral bonuses make earning easy and secure. With just a $25 investment, I’ve seen consistent returns and love the user-friendly dashboard!
        </p>
      </div>
    </section>
  );
};

export default Testimonials;