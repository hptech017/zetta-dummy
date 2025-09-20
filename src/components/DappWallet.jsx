import img1 from "../assets/website/11111.png";
import img2 from "../assets/website/22222.png";
import img3 from "../assets/website/333 1.png";
import img4 from "../assets/website/4444.png";
import img5 from "../assets/website/Group 1321317493.png";
import img6 from "../assets/website/Group 1321317522.png";
// import bcard1 from "../assets/aaa.png";
// import bcard2 from "../assets/iconn.png";
// import bcard3 from "../assets/iconnn.png";
// import bcard4 from "../assets/66.png";
// import bcard5 from "../assets/555.png";
// import Swal from "sweetalert2";
import { useState, useEffect } from "react";
import { GlowButton } from "./ui/Buttons";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const DappWallet = () => {
    // const [selectedWallet, setSelectedWallet] = useState(null);
    // const [isConnecting, setIsConnecting] = useState(false);
    const userInfo = useSelector(store => store?.userInfo?.userInfo?.user);
    console.log(userInfo)
    const navigate = useNavigate();

    const data = [
        { title: "Total Investment", amount: userInfo?.totalInvestment?.toFixed(2) || "0", icon: img1 },
        { title: "Main Wallet", amount: userInfo?.mainWallet?.toFixed(2) || "0", icon: img1 },
        { title: "Affiliate Income", amount: userInfo?.directReferalAmount?.toFixed(2) || "0", icon: img3 },
        { title: "Ai Credit Balance", amount: userInfo?.additionalWallet?.toFixed(2) || "0", icon: img1 },
        { title: "Total Earning", amount: userInfo?.totalEarnings?.toFixed(2) || "0", icon: img2 },
        { title: "Revenu Share Income", amount: userInfo?.levelIncome?.toFixed(2) || "0", icon: img2 },
        { title: " Today Trade Income", amount: userInfo?.dailyRoi?.toFixed(2) || "0", icon: img2 },
        { title: " Total Trade Income", amount: userInfo?.totalRoi?.toFixed(2) || "0", icon: img2 },
        // { title: "Ai credits", amount: userInfo?.aiCredits || "0", icon: img2 },
        { title: "Total Withdrawal", amount: userInfo?.totalPayouts?.toFixed(2) || "0", icon: img3 },
    ];


    useEffect(() => {
        const handleEthereum = () => {
            if (window.ethereum && window.ethereum.isMetaMask) {
                console.log("MetaMask initialized");
            }
        };
        window.addEventListener("ethereum#initialized", handleEthereum, { once: true });
        return () => window.removeEventListener("ethereum#initialized", handleEthereum);
    }, []);


    return (
        <div className="h-full w-full">
            <div className="w-full px-4">
                <div className="p-4 sm:p-8">
                    <div className="mb-4">
                        <GlowButton text="Main Wallet Balance" onClick={() => { }} />
                    </div>
                    <div className="flex flex-wrap gap-6 justify-center">
                        {data.map((item, index) => (
                            <div key={index} className="card2 w-[15rem] h-[15rem] flex flex-col items-center justify-center">
                                <img src={item.icon} alt={item.title} className="w-[6rem] h-[6rem] mb-2" />
                                <p className="text-lg font-semibold text-white/80 mb-1 text-center">{item.title}</p>
                                <p className="text-2xl font-bold text-white">${item.amount}</p>
                            </div>
                        ))}
                    </div>
                </div>


            </div>

        </div>
    );
};

export default DappWallet;
