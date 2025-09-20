// Optimized Activity.jsx
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  MdKeyboardDoubleArrowRight,
  MdOutlineQrCodeScanner,
} from "react-icons/md";
import { CardSection } from "./income-pages/CardSection";
import dollar from "../../assets/Dashboard/dollar.png";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Swal from "sweetalert2";
import PageLoader from "../../components/ui/PageLoader";
import {
  dateWiseTeamActivity,
  getRebateHistory,
  sentInvitation,
} from "../../api/user-api";
import { QRCodeSVG } from "qrcode.react";
import { RWebShare } from "react-web-share";
import { data } from "autoprefixer";

const Activity = () => {
  const userInfo = useSelector((state) => state.userInfo.userInfo?.user);
  console.log(userInfo);
  const name = userInfo?.username || "Guest";
  const baseUrl = window.location.origin;
  const referralUrl = userInfo?.referralCode
    ? `${baseUrl}/register?referral=${userInfo.referralCode}`
    : "";

  const [filter, setFilter] = useState("ALL");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [dateData, setDateData] = useState(null);
  const [rebateCards, setRebateCards] = useState([]);
  const [rebateHistory, setRebateHistory] = useState({});
  const [teamData, setTeamData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [inviteEmail, setInviteEmail] = useState("");
  const [referralEmail, setReferralEmail] = useState("");
  const [showQRCode, setShowQRCode] = useState(false);

  const formatDate = (date) => date.toISOString().split("T")[0];
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  useEffect(() => {
    fetchRebateHistory();
  }, []);

  useEffect(() => {
    handleFilterClick("ALL");
  }, []);

  useEffect(() => {
    if (rebateHistory) {
      setRebateCards(generateRebateCards(rebateHistory));
      setTeamData(generateTeamData(rebateHistory));
    }
  }, [rebateHistory]);

  useEffect(() => {
    setReferralEmail(referralUrl);
  }, [referralUrl]);

  const fetchRebateHistory = async () => {
    try {
      setLoading(true);
      const res = await getRebateHistory();
      if (res.success) setRebateHistory(res.data);
    } catch (err) {
      console.error("Error fetching rebate history:", err);
    } finally {
      setLoading(false);
    }
  };

  
  const generateRebateCards = (rebate) => {
    const t = rebate?.teamCommission || {};
    return [
      {
        title: "Total Rebates",
        amount: Number(t.teamA + t.teamB + t.teamC + t.teamD) || 0,
        icon: "💵",
      },
      { title: "Rebates A", amount: t.teamA || 0, icon: "💵" },
      { title: "Rebates B", amount: t.teamB || 0, icon: "💵" },
      { title: "Rebates C", amount: t.teamC || 0, icon: "💵" },
      { title: "Rebates D", amount: t.teamD || 0, icon: "💵" },
      { title: "Rebates E", amount: t.teamD || 0, icon: "💵" },
    ];
  };


    
    

  const generateTeamData = (rebate) => {
    const m = rebate?.teamMembers || {};
    const parse = (team) =>
      team?.map((user) => ({
        name: user.name || "N/A",
        amount: user.amount || 0,
      })) || [];
    return [
      { teamName: "Income | Affiliate", rebates: parse(m.teamA) },
      // { teamName: 'Team A', rebates: parse(m.teamA) },
      // { teamName: 'Team B', rebates: parse(m.teamB) },
      // { teamName: 'Team C', rebates: parse(m.teamC) },
      // { teamName: 'Team D', rebates: parse(m.teamD) },
      // { teamName: 'Team E', rebates: parse(m.teamE) },
    ];
  };

  const handleFilterClick = async (type) => {
    setFilter(type);
    setStartDate(null);
    setEndDate(null);
    setDateData(null);
    setError(null);
    setLoading(true);

    let payload = {};
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    if (type === "TODAY") {
      const d = formatDate(today);
      payload = { startDate: d, endDate: d };
    } else if (type === "YESTERDAY") {
      const d = formatDate(yesterday);
      payload = { startDate: d, endDate: d };
    }

    try {
      const res = await dateWiseTeamActivity(payload);
      setDateData(res.data || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = async ([start, end]) => {
    setStartDate(start);
    setEndDate(end);
    setFilter("DATE_RANGE");
    setError(null);

    if (start && end) {
      setLoading(true);
      const payload = {
        startDate: formatDate(start),
        endDate: formatDate(end),
      };
      try {
        const res = await dateWiseTeamActivity(payload);
        setDateData(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
  };

  const sendReferralEmail = async (email, clearFn) => {
    if (!validateEmail(email)) {
      return Swal.fire({
        icon: "error",
        title: "Error",
        text: "Enter a valid email address",
      });
    }
    try {
      setLoading(true);
      const res = await sentInvitation({ email, name });
      if (res.success || res.status === 200 || res.status === 201) {
        Swal.fire({
          icon: "success",
          title: "Success",
          text: res.data?.message || "Invitation sent!",
        });
        clearFn && clearFn();
      } else {
        throw new Error(res.data?.error || "Failed to send");
      }
    } catch (err) {
      Swal.fire({ icon: "error", title: "Error", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <PageLoader />;

  console.log(rebateHistory,"rebe")
  return (
    <div className="p-6 min-h-screen text-white bg-black/30 rounded-2xl">
      <button className="bg-[#40d3cc] rounded-md mb-4 text-[1.5rem] px-4 py-3">
        Team Activity
      </button>

      <div className="flex flex-col lg:flex-row gap-5 mt-4">
        {/* Left Section */}
        <div className="w-full lg:w-[60%] flex flex-col">
          <div className="flex justify-between items-center flex-wrap">
            <h1 className="text-[2rem]">My Community</h1>
            <div className="flex gap-3 text-[#01EBE0]">
              {["ALL", "TODAY", "YESTERDAY"].map((item) => (
                <button
                  key={item}
                  onClick={() => handleFilterClick(item)}
                  className={`px-4 py-2 border-2 rounded-lg text-xl ${
                    filter === item
                      ? "bg-[#01EBE0] text-black"
                      : "border-[#01EBE0]"
                  }`}
                >
                  {item}
                </button>
              ))}
              <DatePicker
                selectsRange
                startDate={startDate}
                endDate={endDate}
                onChange={handleDateChange}
                className="px-4 py-2 border-2 rounded-lg text-[#01EBE0] bg-transparent"
                placeholderText="SELECT DATE RANGE"
                dateFormat="yyyy-MM-dd"
              />
            </div>
          </div>

          <div className="border-2 border-[#01EBE0] rounded-lg p-4 my-4">
            {error ? (
              <p className="text-center text-red-500">{error}</p>
            ) : (
              <CardSection filter={filter} dateData={dateData} />
            )}
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full lg:w-[40%] border-2 border-[#01EBE0] rounded-lg p-4 h-fit">
          <h1 className="text-[2rem]">Invite your friends</h1>
          <p className="text-lg">
            Add your friends' email and invite them to join!
          </p>

          <div className="py-3 flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              className="w-full bg-transparent border-2 px-4 py-2 rounded-lg text-xl text-white placeholder:text-gray-300 border-[#01EBE0]"
              placeholder="Enter Email"
            />
            <div
              onClick={() =>
                sendReferralEmail(inviteEmail, () => setInviteEmail(""))
              }
              className="bg-[#01EBE0] p-2 flex justify-center items-center rounded-lg cursor-pointer"
            >
              <MdKeyboardDoubleArrowRight className="text-[3rem] text-black" />
            </div>
          </div>

          <div className="h-1 w-full bg-[#01EBE0] my-10"></div>

          <h1 className="text-[2rem]">Share the affiliate link</h1>
          <p className="text-lg">
            Share your affiliate link with friends or on social media.
          </p>
          <div className="py-3 flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={referralEmail}
              onChange={(e) => setReferralEmail(e.target.value)}
              className="w-full bg-transparent border-2 px-4 py-2 rounded-lg text-xl text-white placeholder:text-gray-300 border-[#01EBE0]"
              placeholder="Your referral link"
            />
            <div
              onClick={() => setShowQRCode(true)}
              className="bg-[#01EBE0] p-2 flex justify-center items-center rounded-lg cursor-pointer"
            >
              <MdOutlineQrCodeScanner className="text-[3rem] text-black" />
            </div>
          </div>
        </div>
      </div>

      {showQRCode && referralUrl && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-black border-2 border-[#01EBE0] rounded-lg p-6">
            <h2 className="text-2xl text-[#01EBE0] mb-4 text-center">
              Share Referral QR
            </h2>
            <div className="flex justify-center mb-4 bg-white p-4 rounded-md">
              <QRCodeSVG value={referralUrl} size={150} />
            </div>
            <RWebShare
              data={{
                text: "Join me using my referral link!",
                url: referralUrl,
                title: `${name}'s Referral Link`,
              }}
              onClick={() => setShowQRCode(false)}
            >
              <button className="w-full bg-[#01EBE0] px-4 py-2 rounded-lg text-black text-xl">
                Share QR 🔗
              </button>
            </RWebShare>
            <button
              className="w-full mt-2 bg-gray-500 px-4 py-2 rounded-lg text-white text-xl"
              onClick={() => setShowQRCode(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-6 w-full p-4 mt-5">
        {rebateCards.map((card, i) => (
          <div key={i} className="bg-black text-white border border-[#01EBE0] rounded-xl px-6 py-6 flex items-center">
            <div className="w-16 h-16 mr-4 flex items-center justify-center bg-white rounded-full">
              <img src={dollar} alt="dollar icon" className="w-14 h-14 object-contain" />
            </div>
            <div>
              <p className="text-xl text-[#01EBE0] mb-1 uppercase tracking-wide">{card.title}</p>
              <h1 className="text-3xl font-bold">${card.amount}</h1>
            </div>
          </div>
        ))}
      </div> */}

      <div className="grid grid-cols-1  sm:grid-cols-3 lg:grid-cols-4 gap-4 w-full p-4 mt-5 ">
        <section className="mt-10 px-4">
          <h1 className="text-[2rem] mb-6">Total revenue share</h1>
          <div className="relative border-2 border-[#01EBE0] rounded-lg p-4 text-white bg-black max-h-[400px] overflow-y-auto">
            <div className="max-h-52 overflow-auto text-center">
          <h3 className="text-xl font-semibold">{rebateHistory?.levelIncome?.total}</h3>

            </div>
          </div>
        </section>
        <section className="mt-10 px-4">
          <h1 className="text-[2rem] mb-6">Today revenue share</h1>
          <div className="relative border-2 border-[#01EBE0] rounded-lg p-4 text-white bg-black max-h-[400px] overflow-y-auto">
            <div className="max-h-52 overflow-auto text-center">
              <h3 className="text-xl font-semibold">{rebateHistory?.levelIncome?.today}</h3>

            </div>
          </div>
        </section>

        <section className="mt-10 px-4">
          <h1 className="text-[2rem] mb-6">Team Rebates</h1>
          <div className="">
            {teamData.map((team, index) => (
              <div
                key={index}
                className="relative border-2 border-[#01EBE0] rounded-lg p-4 text-white bg-black max-h-[400px] overflow-y-auto"
              >
                <button className="absolute top-0 left-0 bg-[#01EBE0] text-black px-4 py-2 rounded-tl-lg rounded-br-lg font-semibold text-xl">
                  {team.teamName}
                </button>
                <h2 className="text-2xl font-semibold mt-12 mb-2 text-center">
                  {team.teamName.toUpperCase()} | REBATES
                </h2>
                <div className="max-h-52 overflow-auto">
                  {team.rebates.length > 0 ? (
                    team.rebates.map((member, i) => (
                      <div
                        key={i}
                        className="mb-1 border-b border-[#01EBE0] pb-1 flex justify-between text-xl"
                      >
                        <span>{member.name}</span>
                        <span>${member.amount.toFixed(3)}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-xl text-gray-400">
                      No members in {team.teamName}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Activity;
