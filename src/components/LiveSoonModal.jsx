// import React, { useState, useEffect } from "react";

// const LiveSoonModal = () => {
//   const [isOpen, setIsOpen] = useState(() => {
//     const now = new Date();
//     const popupEndTime = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24 hours from now
//     const alreadySeen = localStorage.getItem("popupSeen");
//     return now < popupEndTime && alreadySeen !== "true";
//   });

//   const [secondsLeft, setSecondsLeft] = useState(() => {
//     const now = new Date();
//     const targetTime = new Date(now.getTime() +24 * 60 * 60 * 1000);
//     const diff = Math.floor((targetTime - now) / 1000);
//     return diff;
//   });

//   useEffect(() => {
//     if (!isOpen) return;

//     if (secondsLeft <= 0) {
//       setIsOpen(false);
//       localStorage.setItem("popupSeen", "true");
//       return;
//     }

//     const interval = setInterval(() => {
//       setSecondsLeft((prev) => {
//         if (prev <= 1) {
//           localStorage.setItem("popupSeen", "true");
//           setIsOpen(false);
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [isOpen, secondsLeft]);

//   const formatTime = (totalSeconds) => {
//     let hours = Math.floor(totalSeconds / 3600);
//     const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
//     const seconds = String(totalSeconds % 60).padStart(2, "0");

//     const period = hours >= 12 ? "PM" : "AM";
//     hours = hours % 12 || 12;
//     const formattedHours = String(hours).padStart(2, "0");

//     return `${formattedHours}:${minutes}:${seconds} ${period}`;
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-[9999] bg-black/10 backdrop-blur-sm flex items-center justify-center px-4">
//       <div className="relative w-full max-w-6xl bg-black/60
//         text-white rounded-3xl shadow-2xl p-10 md:p-16 border-4 border-blue-500 animate-fadeIn">

//         <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-green-400 blur-xl rounded-3xl opacity-40 z-[-1]" />

//         <h2 className="text-4xl md:text-6xl font-extrabold text-center mb-6 tracking-wide text-blue-300">
//           🚀 Zetta Ai Trading PlatForm <br /> Coming Soon
//         </h2>

//         <p className="text-xl md:text-2xl text-center text-gray-300 mb-6 max-w-3xl mx-auto">
//           Our official website will go <span className="text-green-400 font-semibold">live within 24 hours</span>. Get ready for an extraordinary experience!
//         </p>

//         <div className="text-center text-5xl md:text-9xl font-bold text-green-400 tracking-wide mb-10 animate-pulse">
//           {formatTime(secondsLeft)}
//         </div>

//         <p className="text-center text-gray-500 text-xl md:text-2xl">
//           The site will automatically become live when the timer ends.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default LiveSoonModal;

import React, { useState, useEffect } from "react";

const LiveSoonModal = () => {
  // ✅ Set global launch time (IST: 2025-06-30 6:00 PM)
 const LAUNCH_TIME = new Date("2025-06-30T12:00:00+05:30").getTime();


  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    const updateCountdown = () => {
      const now = Date.now();
      const timeLeft = Math.max(Math.floor((LAUNCH_TIME - now) / 1000), 0);
      setSecondsLeft(timeLeft);
    };

    updateCountdown(); // initial call

    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (totalSeconds) => {
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  // ❌ Don't show modal after countdown is done
  if (secondsLeft <= 0) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/10 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="relative w-full max-w-6xl bg-black/60 text-white rounded-3xl shadow-2xl p-10 md:p-16 border-4 border-blue-500 animate-fadeIn">
        {/* Glowing gradient effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-green-400 blur-xl rounded-3xl opacity-40 z-[-1]" />

        <h2 className="text-4xl md:text-6xl font-extrabold text-center mb-6 tracking-wide text-blue-300">
          🚀 Zetta Ai Trading Platform <br /> Coming Soon
        </h2>

        <p className="text-xl md:text-2xl text-center text-gray-300 mb-6 max-w-3xl mx-auto">
          This site will go{" "}
          <span className="text-green-400 font-semibold">live in 24 hours</span>. Get ready!
        </p>

        <div className="text-center text-5xl md:text-9xl font-bold text-green-400 tracking-wide mb-10 animate-pulse">
          {formatTime(secondsLeft)}
        </div>
      </div>
    </div>
  );
};

export default LiveSoonModal;
