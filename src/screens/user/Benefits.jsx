import { Link } from 'react-router-dom';
import img1 from "../../assets/website/img6.png";
import img2 from "../../assets/website/img7.png";
import img3 from "../../assets/website/img8.png";

const Benefits = () => {
  const cardData = [
    {
      img: img1,
      title: "AI-Driven Trading",
      desc: "Maximize your returns with our advanced AI that simulates trading over 22 active days per month, generating consistent daily ROI.",
      link: "/invest",
      imgWidth: "w-[16rem]",
    },
    {
      img: img2,
      title: "Referral Rewards",
      desc: "Earn 5% instant bonuses on direct referrals’ investments and unlock weekly team rewards, including cash and high-value prizes.",
      link: "/referrals",
      imgWidth: "w-[16rem]",
    },
    {
      img: img3,
      title: "Secure Transactions",
      desc: "Invest with confidence on our Binance Smart Chain platform, supporting secure USDT (BEP20) transactions and seamless wallet integration.",
      link: "/security",
      imgWidth: "w-[14rem]",
    },
  ];

  return (
    <section className="bg-[#151515] relative text-white py-16 px-6 md:px-[13rem] ">
      {/* Top Heading */}
      <div className="flex-col justify-center items-center mb-10">
        <h6 className="text-center gradient-text">BENEFITS</h6>
        <h2 className="text-[3.5rem] text-center mt-4">
          Build Wealth with Our Crypto Platform
        </h2>
        <p className="text-center text-gray-300 text-xl mt-4">
          Discover the power of AI-driven investing, lucrative referral rewards, and secure transactions, starting with just a $5 subscription.
        </p>
      </div>

      <div className="w-full gap-[5rem] flex justify-between items-center max-sm:flex-col max-sm:gap-8 max-sm:px-4">
        {cardData.map((card, index) => (
          <div key={index} className="w-1/3 p-4 border rounded-2xl max-sm:w-full">
            <img
              src={card.img}
              alt={`card-${index + 1}`}
              className={`${card.imgWidth} max-sm:w-full max-sm:h-auto`}
            />
            <h3 className="text-[1.8rem] mt-4">{card.title}</h3>
            <p className="text-[1.3rem] text-gray-300 my-4">{card.desc}</p>
            <Link to={card.link} className="text-[1.2rem] text-blue-400 hover:underline">
              Learn More <span>{">"}</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Benefits;