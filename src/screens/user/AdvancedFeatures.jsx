import React from "react";
import t1 from "../../assets/website/t1.png";
import t2 from "../../assets/website/t2.png";
import t3 from "../../assets/website/t3.png";
import tl from "../../assets/website/Group 1321317279.png";
import t4 from "../../assets/website/t4.png";
import t5 from "../../assets/website/t5.png";
import t6 from "../../assets/website/t6.png";
import "../../styles/buttons.css";
import { useNavigate } from "react-router-dom";
import { AuthRoutes } from "../../constants/Routes";

const AdvancedFeatures = () => {
  const navigate = useNavigate();

  const advancedFeaturedData = [
    {
      id: 1,
      src: t1,
      value: "+1.5%",
    },
    {
      id: 2,
      src: t2,
      value: "+2.0%",
    },
    {
      id: 3,
      src: t3,
      value: "+1.8%",
    },
  ];

  const tokenData = [
    { img: t1, value: "+1.5%" },
    { img: t2, value: "+2.0%" },
    { img: t3, value: "+1.8%" },
    { img: t4, value: "+1.5%" },
    { img: t5, value: "+2.0%" },
    { img: t6, value: "+1.8%" },
  ];

  return (
    <section className="bg-[#151515] relative text-white py-16 px-6 md:px-[13rem] ">
      {/* Top Heading */}
      <div className="flex-col justify-center items-center mb-10">
        <h6 className="text-center gradient-text">PLATFORM FEATURES</h6>
        <h2 className="text-[3.5rem] text-center mt-4">
          Discover AI-Powered Crypto Investing
        </h2>
        <p className="text-center text-gray-300 text-2xl mt-4 ">
          Join a secure platform built on Binance Smart Chain, offering AI-driven trading, referral rewards, and investment packages starting at $100.
        </p>
      </div>

      {/* Part 1 */}
      <div
        id="part1"
        className="w-full h-full flex justify-center mt-15 max-sm:flex-col max-sm:gap-8"
      >
        {/* Left */}
        {/* <div className="w-1/2 p-10 max-sm:w-full max-sm:px-4">
          <div className="border border-[#494848] p-10 rounded-3xl">
            <div className="border border-[#464646] p-10 rounded-3xl">
              <h6 className="text-[2rem]">Investment Returns</h6>
              <p className="text-[1.5rem] mt-10">Daily ROI</p>
              <div>
                {advancedFeaturedData.map((item) => (
                  <div className="border border-[#464646] p-8 mt-10 rounded-3xl flex items-center justify-between" key={item.id}>
                    <img src={item.src} alt="" className="w-[3rem]" />
                    <p className="text-xl">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div> */}

        {/* Right */}
        <div className="p-10 flex items-center max-sm:w-full max-sm:p-4">
          <div className="bg-[#1F1F20B2] p-10 max-sm:p-6">
            <h3 className="text-[2.7rem] max-sm:text-[2rem]">
              Unlock Wealth with AI-Driven Tools
            </h3>
            <p className="text-[1.6rem] text-gray-200 mt-10 max-sm:text-sm">
              Leverage AI to maximize your investment returns
            </p>

            <div className="w-full flex items-center justify-center gap-10 mt-10 max-sm:flex-col max-sm:gap-4">
              <div className="w-1/2 max-sm:w-full">
                <img src={tl} alt="" className="w-[7rem] max-sm:w-[5rem]" />
                <h6 className="text-[1.5rem] mt-4 max-sm:text-base">
                  AI Trading
                </h6>
                <p className="text-[1.2rem] text-gray-300 mt-4 max-sm:text-sm">
                  Our AI simulates trading over 22 active days per month to generate consistent profit.
                </p>
              </div>
              <div className="w-1/2 max-sm:w-full">
                <img src={tl} alt="" className="w-[7rem] max-sm:w-[5rem]" />
                <h6 className="text-[1.5rem] mt-4 max-sm:text-base">
                  Referral Rewards
                </h6>
                <p className="text-[1.2rem] text-gray-300 mt-4 max-sm:text-sm">
                  Earn 5% instant bonuses on referrals’ investments and unlock weekly team rewards.
                </p>
              </div>
            </div>

            <button className="black_btn px-6 py-3 text-[1rem] mt-10 max-sm:px-4 max-sm:py-2">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Part 2 */}
      <div
        id="part2"
        className="w-full h-full flex mt-10 max-sm:flex-col max-sm:gap-8"
      >
        {/* Part 2 Left */}
        <div className="w-1/2 p-10 flex items-center max-sm:w-full max-sm:px-4">
          <div>
            <h3 className="text-[2.7rem] max-sm:text-2xl">
              Secure and Scalable <br />
              Platform
            </h3>
            <div className="text-[1.4rem] max-sm:text-xl max-w-2xl mt-5">
              {[
                "Built on Binance Smart Chain for secure USDT (BEP20) transactions.",
                "Seamlessly connect your wallet to deposit and invest starting at $100.",
                "Enjoy a user-friendly dashboard to track investments and referrals.",
                "Withdraw earnings with a minimum of $20 .",
                "Scale your wealth with AI-driven trading and referral bonuses.",
              ].map((item, index) => (
                <p key={index} className="mt-3 leading-snug text-gray-300">
                  {item}
                </p>
              ))}
            </div>
            <button onClick={() => navigate(AuthRoutes.LOGIN)} className="black_btn px-6 py-3 text-[1.2rem] rounded-full mt-10 max-sm:px-4 max-sm:py-2">
              Start Investing Now
            </button>
          </div>
        </div>

        {/* Part 2 Right */}
        <div className="w-1/2 p-10 max-sm:w-full max-sm:px-4">
          <div className="border border-[#494848] p-10 rounded-3xl">
            {tokenData.map((token, index) => (
              <div
                key={index}
                className="bg-[#262626] px-6 py-4 rounded-3xl flex items-center justify-between mt-4"
              >
                <img src={token.img} alt={`token-${index + 1}`} className="w-[3rem]" />
                <p className="text-[1rem] mr-[3rem]">{token.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Part 3 */}
      <div
        id="part3"
        className="w-full h-full flex mt-10 max-sm:flex-col-reverse max-sm:gap-8"
      >
        {/* Part 3 Left */}
        <div className="w-full lg:w-3/5 p-6 sm:p-10 max-sm:px-4">
          <div className="border border-[#494848] p-8 sm:p-10 rounded-3xl">
            <div className="border border-[#464646] p-8 sm:p-10 rounded-3xl">
              <p className="text-2xl sm:text-3xl font-semibold">Investment Packages</p>
              <div className="flex gap-5 items-center mt-6">
                <img src={t1} alt="" className="w-[3rem] sm:w-[4rem]" />
                <p className="text-lg sm:text-xl">Start at $100</p>
              </div>
            </div>

            {/* <div className="border border-[#464646] p-8 sm:p-10 rounded-3xl mt-6">
              <p className="text-2xl sm:text-3xl font-semibold">Elite Upgrade</p>
              <div className="flex gap-5 items-center mt-6">
                <img src={t1} alt="" className="w-[3rem] sm:w-[4rem]" />
                <p className="text-lg sm:text-xl">Earn 2% Daily ROI</p>
              </div>
            </div> */}
          </div>
        </div>

        {/* Part 3 Right */}
        <div className="w-1/2 p-10 flex items-center max-sm:w-full max-sm:px-4 max-sm:flex-col">
          <div>
            <h3 className="text-[2.7rem] max-sm:text-xl">
              Build Your Wealth <br />
              with Referrals
            </h3>
            <div>
              {[
                "Earn 5% instant bonuses on direct referrals’ investments.",
                "Unlock weekly team rewards, including cash and high-value prizes.",
                // "Upgrade to 2% daily ROI by building a team of 15 users.",
              ].map((item, index) => (
                <p key={index} className="mt-3 text-gray-300 text-xl max-sm:text-3xl">
                  {item}
                </p>
              ))}
            </div>
            <button onClick={() => navigate(AuthRoutes.LOGIN)} className="black_btn px-6 py-3 text-[1.2rem] mt-10 max-sm:px-4 max-sm:py-2">
              Start Investing Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvancedFeatures;